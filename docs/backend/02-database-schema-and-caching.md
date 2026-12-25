# 02 — Database Schema (PostgreSQL 16 + `pgvector`) & Redis 7 Caching

**Document Status:** `PROPOSED` (`TECHNICAL REQUIREMENT` for data integrity & caching boundaries)  
**Primary Database:** PostgreSQL 16 with `pgcrypto`, `citext`, and `vector` (`pgvector`) extensions  
**Cache & Coordination:** Redis 7 (connection-pooled via `deadpool-redis`)

---

## 1. Migration Map: Current SQLite (`prisma/schema.prisma`) -> PostgreSQL 16

| Current Prisma/SQLite Model | Target PostgreSQL Table(s) | Key Production Upgrades |
|---|---|---|
| `SystemSetting` | `system_settings` | `value JSONB` for typed runtime settings |
| `Destination` | `destinations` | Preserves `name_en`/`name_he` + localized description |
| `TripCategory` | `trip_categories` | Preserves bilingual category taxonomy |
| `Trip` | `trips` | Native `trip_difficulty` & `booking_mode` ENUMs, `CHECK (deposit_percent BETWEEN 0 AND 100)` |
| `ItineraryDay` | `itinerary_days` | `UNIQUE (trip_id, day_number)`, `CHECK (day_number >= 1)` |
| `TripAddon` | `trip_addons` | Native `addon_pricing_type` & `addon_category` ENUMs, self-conflict check |
| `Departure` | `departures` | `CHECK (booked_seats >= 0 AND booked_seats <= max_capacity)` + row lock `FOR UPDATE` |
| *(new)* | `departure_holds` | Soft 15-min checkout seat reservations preventing double-booking |
| `PricingRule` | `pricing_rules` | Native ENUMs, `CHECK (end_date IS NULL OR end_date >= start_date)` |
| *(new)* | `fx_rate_snapshots` | Immutable FX snapshots (placeholder until FX provider `OPEN DECISION` resolved) |
| `Customer` | `customers` | Case-insensitive `CITEXT` email lookup + optional `preferred_locale` |
| `Enquiry` | `enquiries` | `selected_addon_slugs JSONB`, `enquiry_status` ENUM, attribution fields |
| `Quote` | `quotes` | `parent_quote_id`, `fx_snapshot_id`, `pricing_snapshot JSONB`, `CHECK (net_total_cents >= 0)` |
| `QuoteLineItem` | `quote_line_items` | Preserves `unit_price_cents`, `total_price_cents`, `quantity`, `type` |
| `Booking` | `bookings` | `passport_details_enc BYTEA` (AES-256-GCM), `CHECK (refunded_amount_cents <= paid_amount_cents)` |
| `PaymentRecord` | `payment_records` | `idempotency_key UNIQUE`, `payment_status` ENUM, `CHECK (amount_cents > 0)` |
| *(new)* | `payment_webhook_events` | Composite PK `(provider, provider_event_id)` for strict replay protection |
| `Refund` | `refunds` | `CHECK (amount_cents > 0)`, foreign key to `payment_records` & `bookings` |
| *(new)* | `outbox_events` | ACID transactional outbox with `SKIP LOCKED` polling |
| `WhatsAppMessageLog` | `whatsapp_message_logs` | `provider_message_id`, delivery timestamps, consent linkage |
| *(new)* | `traveler_consents` | Auditable WhatsApp/Email/Analytics opt-in & opt-out records |
| *(new)* | `guides_articles` | Bilingual (`en`/`he`) structured guide sections (`regions`, `permits`, `altitude`, `packing`, `kosher`) & FAQ items |
| *(new)* | `knowledge_chunks` | `pgvector` `vector(1536)` + generated `tsvector` for hybrid EN/HE RAG (includes `GUIDE` & `FAQ` chunks) |
| `AnalyticsEvent` | `analytics_events` | Partition-ready by `created_at` month, `metadata JSONB`, zero PII |
| `AdminUser` / `AdminSession` / `AdminLoginAttempt` | `admin_users` / `admin_sessions` / `admin_login_attempts` | `admin_role` ENUM, `family_id` on sessions for reuse revocation |
| `AdminAuditLog` | `admin_audit_logs` | Append-only audit table (`metadata JSONB`, actor IP/request ID) |
| `NewsletterSubscription` | `newsletter_subscriptions` | `CITEXT` email, explicit consent timestamp |

---

## 2. Core PostgreSQL 16 DDL Blueprint

### 2.1 Extensions & Domain ENUMs

```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";
CREATE EXTENSION IF NOT EXISTS "vector";

CREATE TYPE locale_code AS ENUM ('en', 'he');
CREATE TYPE currency_code AS ENUM ('USD', 'ILS', 'NPR');
CREATE TYPE trip_difficulty AS ENUM ('EASY', 'MODERATE', 'CHALLENGING', 'DEMANDING');
CREATE TYPE booking_mode AS ENUM ('HYBRID', 'INSTANT', 'ENQUIRY_ONLY');
CREATE TYPE addon_pricing_type AS ENUM ('PER_PERSON', 'PER_GROUP', 'PER_DAY');
CREATE TYPE addon_category AS ENUM ('TRANSPORT', 'GEAR', 'LODGING', 'SERVICE');
CREATE TYPE departure_status AS ENUM ('OPEN', 'LIMITED', 'FULL', 'CANCELLED');
CREATE TYPE pricing_rule_type AS ENUM ('GROUP_DISCOUNT', 'SEASONAL_SURCHARGE', 'LOCAL_DISCOUNT', 'PROMO_CODE');
CREATE TYPE pricing_calc_method AS ENUM ('PERCENTAGE', 'FIXED_CENTS', 'PER_PERSON_CENTS');
CREATE TYPE enquiry_status AS ENUM ('PENDING', 'REVIEWING', 'QUOTED', 'CLOSED');
CREATE TYPE quote_status AS ENUM ('ISSUED', 'ACCEPTED', 'EXPIRED', 'REJECTED', 'CHANGES_REQUESTED', 'SUPERSEDED');
CREATE TYPE booking_status AS ENUM ('PENDING_PAYMENT', 'CONFIRMED', 'COMPLETED', 'CANCELLED');
CREATE TYPE payment_option AS ENUM ('DEPOSIT_ONLY', 'FULL_PAYMENT');
CREATE TYPE payment_status AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED');
CREATE TYPE refund_status AS ENUM ('RECORDED', 'PROCESSED', 'FAILED');
CREATE TYPE admin_role AS ENUM ('ADMIN', 'CONTENT_MANAGER', 'PRICING_MANAGER', 'OPERATIONS', 'FINANCE', 'VIEWER');
```

> [!NOTE]
> `locale_code` can later be changed to a reference table (`locales(code TEXT PK, direction TEXT, is_active BOOL)`) if launching more than 3–4 languages so adding a language requires zero ENUM migration.

### 2.2 Departures, Holds & Concurrency Control

```sql
CREATE TABLE departures (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id             UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    start_date          DATE NOT NULL,
    end_date            DATE NOT NULL,
    max_capacity        INT  NOT NULL DEFAULT 12 CHECK (max_capacity >= 1),
    booked_seats        INT  NOT NULL DEFAULT 0 CHECK (booked_seats >= 0),
    price_override_cents BIGINT CHECK (price_override_cents IS NULL OR price_override_cents >= 0),
    status              departure_status NOT NULL DEFAULT 'OPEN',
    notes               TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    CHECK (end_date >= start_date),
    CHECK (booked_seats <= max_capacity)
);

CREATE INDEX idx_departures_trip_start ON departures (trip_id, start_date);
CREATE INDEX idx_departures_status ON departures (status);

CREATE TABLE departure_holds (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    departure_id    UUID NOT NULL REFERENCES departures(id) ON DELETE CASCADE,
    booking_id      UUID, -- linked once booking row created in same txn
    seats           INT  NOT NULL CHECK (seats >= 1),
    expires_at      TIMESTAMPTZ NOT NULL,
    released_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_departure_holds_active
    ON departure_holds (departure_id, expires_at)
    WHERE released_at IS NULL;
```

**Seat Allocation Protocol (Zero Double-Booking, Never-Cached Live Availability):**
Live departure seat availability (`remaining_seats = GREATEST(0, max_capacity - booked_seats - active_holds)`) is **never cached in Redis** or CDN edge caches; public catalog reads (`GET /v1/departures`, `GET /v1/trips/{slug}` departure array) always query PostgreSQL primary directly so bookings, cancellations, holds, and payment webhooks reflect exact capacity immediately.

Inside a single PostgreSQL transaction for holds/bookings:
1. `SELECT max_capacity, booked_seats, status FROM departures WHERE id = $1 FOR UPDATE;`
2. Reject if `status = 'CANCELLED'`.
3. `SELECT COALESCE(SUM(seats), 0) FROM departure_holds WHERE departure_id = $1 AND released_at IS NULL AND expires_at > now();`
4. Compute `available = max_capacity - booked_seats - active_holds`.
5. Reject with `409 Conflict` (`DEPARTURE_FULL`) if `requested_seats > available`.
6. Create booking + hold (`expires_at = now() + interval '15 minutes'`) — OR decrement immediately if booking confirms via instant payment/admin override.
7. Upon verified `COMPLETED` payment webhook: atomically convert hold (`released_at = now()`) and increment `departures.booked_seats += seats`, updating `status` (`OPEN` / `LIMITED` if `remaining <= 3` / `FULL` if `remaining == 0`).

### 2.3 Immutable Quotations, FX Snapshots & Payments

```sql
CREATE TABLE fx_rate_snapshots (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    base_currency   currency_code NOT NULL,
    quote_currency  currency_code NOT NULL,
    rate_decimal    NUMERIC(18, 8) NOT NULL CHECK (rate_decimal > 0),
    provider        TEXT NOT NULL,
    fetched_at      TIMESTAMPTZ NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE quotes (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference               TEXT NOT NULL UNIQUE,
    version                 INT  NOT NULL DEFAULT 1 CHECK (version >= 1),
    parent_quote_id         UUID REFERENCES quotes(id) ON DELETE SET NULL,
    customer_id             UUID NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
    enquiry_id              UUID REFERENCES enquiries(id) ON DELETE SET NULL,
    trip_id                 UUID REFERENCES trips(id) ON DELETE SET NULL,
    departure_id            UUID REFERENCES departures(id) ON DELETE SET NULL,
    fx_snapshot_id          UUID REFERENCES fx_rate_snapshots(id) ON DELETE RESTRICT,
    trip_title              TEXT NOT NULL,
    currency                currency_code NOT NULL DEFAULT 'USD',
    travelers_count         INT NOT NULL CHECK (travelers_count >= 1),
    duration_days           INT NOT NULL CHECK (duration_days >= 1),
    base_subtotal_cents     BIGINT NOT NULL CHECK (base_subtotal_cents >= 0),
    addons_subtotal_cents   BIGINT NOT NULL CHECK (addons_subtotal_cents >= 0),
    seasonal_surcharge_cents BIGINT NOT NULL DEFAULT 0 CHECK (seasonal_surcharge_cents >= 0),
    gross_subtotal_cents    BIGINT NOT NULL CHECK (gross_subtotal_cents >= 0),
    discount_percent        INT NOT NULL DEFAULT 0 CHECK (discount_percent BETWEEN 0 AND 100),
    discount_amount_cents   BIGINT NOT NULL DEFAULT 0 CHECK (discount_amount_cents >= 0),
    custom_adjustment_cents BIGINT NOT NULL DEFAULT 0,
    tax_amount_cents        BIGINT NOT NULL DEFAULT 0 CHECK (tax_amount_cents >= 0),
    net_total_cents         BIGINT NOT NULL CHECK (net_total_cents >= 0),
    per_person_cents        BIGINT NOT NULL CHECK (per_person_cents >= 0),
    rule_version            INT NOT NULL DEFAULT 1,
    pricing_snapshot        JSONB NOT NULL,
    status                  quote_status NOT NULL DEFAULT 'ISSUED',
    terms                   TEXT,
    notes                   TEXT,
    rejection_reason        TEXT,
    change_request_note     TEXT,
    valid_until             TIMESTAMPTZ NOT NULL,
    accepted_at             TIMESTAMPTZ,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payment_webhook_events (
    provider            TEXT NOT NULL,
    provider_event_id   TEXT NOT NULL,
    payload_hash        TEXT NOT NULL,
    received_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
    processed_at        TIMESTAMPTZ,
    PRIMARY KEY (provider, provider_event_id)
);
```

### 2.4 Transactional Outbox, Consents & Hybrid RAG Store

```sql
CREATE TABLE outbox_events (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type      TEXT NOT NULL,         -- e.g. 'quote.issued', 'booking.confirmed', 'rag.reindex_trip'
    aggregate_type  TEXT NOT NULL,         -- 'quote' | 'booking' | 'enquiry' | 'trip'
    aggregate_id    UUID NOT NULL,
    idempotency_key TEXT NOT NULL UNIQUE,
    payload         JSONB NOT NULL,
    attempts        INT NOT NULL DEFAULT 0,
    max_attempts    INT NOT NULL DEFAULT 8,
    next_run_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    locked_at       TIMESTAMPTZ,
    processed_at    TIMESTAMPTZ,
    last_error      TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_outbox_pending
    ON outbox_events (next_run_at)
    WHERE processed_at IS NULL;

CREATE TABLE traveler_consents (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id     UUID REFERENCES customers(id) ON DELETE CASCADE,
    channel         TEXT NOT NULL CHECK (channel IN ('WHATSAPP', 'EMAIL', 'ANALYTICS')),
    contact_value   TEXT NOT NULL,
    consented       BOOLEAN NOT NULL,
    source          TEXT NOT NULL,         -- 'enquiry_form' | 'checkout' | 'whatsapp_optout' | 'cookie_banner'
    recorded_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE guides_articles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    section_key     TEXT NOT NULL UNIQUE,  -- 'regions' | 'permits' | 'altitude' | 'packing' | 'kosher' | 'faq'
    canonical_anchor TEXT NOT NULL,        -- '#regions' | '#permits' | '#altitude' | '#packing' | '#kosher' | '#faq'
    sort_order      INT  NOT NULL DEFAULT 0,
    title_en        TEXT NOT NULL,
    title_he        TEXT NOT NULL,
    subtitle_en     TEXT NOT NULL,
    subtitle_he     TEXT NOT NULL,
    payload_en      JSONB NOT NULL,        -- structured section blocks / FAQ Q&A pairs
    payload_he      JSONB NOT NULL,
    is_published    BOOLEAN NOT NULL DEFAULT true,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE knowledge_chunks (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_type     TEXT NOT NULL,         -- 'TRIP' | 'ITINERARY' | 'ADDON' | 'POLICY' | 'GUIDE' | 'FAQ'
    source_id       TEXT NOT NULL,
    locale          locale_code NOT NULL,
    title           TEXT NOT NULL,
    canonical_path  TEXT NOT NULL,         -- e.g. '/trips/annapurna-circuit', '/guides#permits', '/guides#faq'
    content         TEXT NOT NULL,
    metadata        JSONB NOT NULL DEFAULT '{}'::jsonb,
    embedding       vector(1536),
    tsv             tsvector GENERATED ALWAYS AS (
                        to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(content, ''))
                    ) STORED,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_knowledge_chunks_tsv ON knowledge_chunks USING GIN (tsv);
CREATE INDEX idx_knowledge_chunks_hnsw ON knowledge_chunks USING hnsw (embedding vector_cosine_ops);
CREATE INDEX idx_knowledge_chunks_locale_active ON knowledge_chunks (locale, is_active);
```

> [!IMPORTANT]
> PostgreSQL's `'simple'` text-search dictionary is used intentionally instead of `'english'` so Hebrew tokens, transliterated Nepali place names (`Thorong La`, `Chabad`, `חב״ד`), and numbers index accurately without mangling stemming.

---

## 3. Sensitive Data Protection (AES-256-GCM PII Encryption)

Passport details (`bookings.passport_details_enc`) and emergency contact snapshots are encrypted at the application layer in `shalom-infra/src/crypto/pii.rs` **before** reaching PostgreSQL:
- Envelope format stored as `BYTEA`: `[key_version: 1 byte][nonce: 12 bytes][ciphertext + GCM tag]`.
- Key rotation supported by reading `key_version` and decrypting with the matching key while encrypting new writes with `PII_ENCRYPTION_KEY_VERSION`.
- Raw credit card data is **never** accepted or stored anywhere in the backend.

---

## 4. Redis 7 Caching, Version Keys & Rate-Limiting Strategy

### 4.1 Key Namespaces, TTLs & Version-Bump Invalidation

| Key Pattern | Content | TTL | Invalidation Strategy |
|---|---|---|---|
| `catalog:version` | Monotonic integer `v` | Persistent | `INCR catalog:version` on any `/v1/admin/catalog/*` mutation (trips, destinations, add-ons, categories) |
| `catalog:v{v}:trips:{hash}` | Published trip list query JSON (static metadata only) | `3600s` | Automatic miss on `catalog:version` bump (zero mass `KEYS`/`DEL` scans!) |
| `catalog:v{v}:trip:{slug}` | Static trip detail + itinerary + add-ons (excludes live departures) | `3600s` | Automatic miss on `catalog:version` bump |
| `catalog:v{v}:destinations` | Destinations + published trek counts | `3600s` | Automatic miss on `catalog:version` bump |
| `catalog:v{v}:search-options` | Distinct categories, durations, difficulties | `3600s` | Automatic miss on `catalog:version` bump |
| `guides:version` | Monotonic integer `g` | Persistent | `INCR guides:version` on guide/FAQ update + `rag.reindex_guides` outbox event |
| `guides:v{g}:{locale}` | Localized EN/HE guides & FAQ payload (`GET /v1/public/guides`) | `3600s` | Automatic miss on `guides:version` bump |
| `pricing:rules:active` | Active `PricingRule` list | `3600s` | Explicit `DEL pricing:rules:active` on any `/v1/admin/pricing-rules/*` create/update/toggle/delete |
| `fx:latest:{base}:{quote}` | Latest verified FX snapshot | `900s`–`3600s` | Updated by `fx_refresher` (stale-if-error with flag; never fabricated) |
| `rl:{scope}:{identifier}` | Sliding-window request counter | Window TTL | Atomic Lua script (`INCR`/`ZREMRANGEBYSCORE` + `PEXPIRE`) |
| `portal-lookup:email:{sha256}` | Dual-key portal lookup counter (normalized lowercase email) | `900s` | Sliding window (`10 req / 15 min` default) |
| `portal-lookup:ref:{norm_ref}` | Dual-key portal lookup counter (normalized uppercase reference) | `900s` | Sliding window (`10 req / 15 min` default) |
| `admin:lockout:{email_hash}` | Failed login counter | `900s` | Cleared on successful login; blocks after 5 failed attempts |
| `otp:portal:{ref_hash}` | Hashed 6-digit guest portal OTP (when OTP mode enabled) | `600s` | Deleted on successful verify or max 5 attempts |

> [!NOTE]
> When the separate Next.js frontend caches static catalog reads via `unstable_cache` (tags `catalog`, `pricing-rules`, `guides`), `/v1/admin/catalog/*` and `/v1/admin/pricing-rules/*` mutations must atomically bump Redis keys **and** optionally emit a signed revalidation webhook so frontend caches stay synchronized without touching live `departures`.

### 4.2 Explicit NEVER-CACHE Rules (`Cache-Control: private, no-store`)
The following **must never** be stored in Redis shared caches or HTTP CDN caches:
- **Live departure seat availability** (`departures` / `remaining_seats` on `/v1/departures` and the live `departures[]` slice of `/v1/trips/{slug}`) — always read fresh from PostgreSQL primary so holds, bookings, cancellations, and webhooks never race stale capacity.
- Individual issued quotations (`/v1/quotes/{ref}`) and quote line items
- Traveler portal lookup responses (`/v1/portal/lookup`)
- Bookings, passport/emergency contact data, refunds, and payment status
- Customer CRM lists, unified admin overview (`/v1/admin/overview`), and admin audit logs
- Authenticated admin session lookups & token refresh (`/v1/admin/auth/refresh`, always verify revocation state in PostgreSQL primary)

### 4.3 Distributed Rate-Limit Tiers

| Endpoint Group | Scope Key | Limit | Window |
|---|---|---|---|
| Public catalog & guides `GET` | Client IP | 120 req | 1 min |
| `POST /v1/pricing/estimate` | Client IP | 60 req | 1 min |
| `POST /v1/enquiries`, `/v1/quotes` | Client IP / Email hash | 10 req | 10 min |
| `POST /v1/newsletter/subscribe` | Client IP + Email hash | 5 req | 10 min |
| `POST /v1/chat/messages` | Session ID / Client IP | 30 req | 1 min |
| `POST /v1/portal/lookup` | **Dual-key:** `portal-lookup:email:{sha256}` **AND** `portal-lookup:ref:{norm_ref}` | 10 req per key | 15 min |
| `POST /v1/admin/auth/login` | Client IP + Email hash | 5 fails | 15 min |
| `POST /v1/webhooks/*` | Signature verified (higher ceiling) | 300 req | 1 min |

---

## 5. Query Performance, DB-Level Aggregations, Bounded CRM & Backup (`PROPOSED`)

- **SQL `SUM`/`COUNT` Operational Financial Aggregations:** Never load full `quotes` or `bookings` tables into application memory for financial summaries (`GET /v1/admin/reports/financials`, `GET /v1/admin/overview` reports slice). Execute database-level `COUNT(*)` and `COALESCE(SUM(...), 0)::BIGINT` directly in PostgreSQL:
  - Quoted totals: `SELECT COUNT(*), COALESCE(SUM(net_total_cents), 0) FROM quotes WHERE ...`
  - Collected & booked totals: `SELECT COUNT(*), COALESCE(SUM(total_amount_cents), 0), COALESCE(SUM(paid_amount_cents), 0) FROM bookings WHERE ...`
  - Outstanding balance (excluding cancelled): `SELECT COALESCE(SUM(balance_due_cents), 0) FROM bookings WHERE status <> 'CANCELLED' AND ...`
- **Bounded CRM Customer Queries (`GET /v1/admin/customers`):** Enforce explicit server-side pagination bounds (`limit` default `200`, hard clamp `1 <= limit <= 500`, `OFFSET`/keyset cursor) and select only summary columns (`enquiries`, `quotes`, `bookings` counts/totals) rather than unbounded relation graphs.
- **Daily automated PostgreSQL backups + WAL Point-In-Time Recovery (PITR)** retained 30 days minimum.
- **Connection Pooling:** PgBouncer in transaction mode (note: disable SQLx prepared-statement caching if behind transaction-mode pooling).
- **Read Replica (`DATABASE_READ_URL`):** Route `/v1/admin/reports/*` and heavy funnel aggregations to the read replica while keeping quotes, bookings, holds, live departures, and auth strictly on primary.
- **Partitioning Trigger:** Partition `analytics_events` monthly once row count exceeds ~5M rows.
