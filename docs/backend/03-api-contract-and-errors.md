# 03 — REST API Contract (`/v1/*`), Errors & OpenAPI Sync

**Document Status:** `PROPOSED` (`TECHNICAL REQUIREMENT` for contract stability & idempotency)  
**Base URL:** `/v1` (e.g., `https://api.shalomtreks.com/v1`)  
**Content Type:** `application/json` (except raw-body webhooks and `application/pdf` downloads)  
**Schema Source of Truth:** Rust `utoipa` -> `openapi/openapi.json` -> generated TypeScript client (`openapi-typescript`) in the separate frontend repo.

---

## 1. Global Conventions

- **Request Correlation:** Every request accepts or generates `X-Request-Id` (UUID v4) and echoes it in the response header and error envelope.
- **Locale Negotiation:** Localized endpoints accept `?locale=en|he` (or `Accept-Language`). Missing/unsupported values safely fall back to `en` (pending default-locale `OPEN DECISION`).
- **Money Format:** All monetary values in API JSON are **integer minor units** (`*_cents: number`) paired with explicit ISO 4217 currency (`"USD" | "ILS" | "NPR"`). Never serialize authoritative prices as floats.
- **Timestamps:** Strict RFC 3339 / ISO 8601 UTC (`2027-03-18T00:00:00Z`). Dates without time use `YYYY-MM-DD`.
- **Idempotency:** Clients sending mutation requests that create financial/reservation side effects (`POST /v1/quotes`, `POST /v1/bookings`, `POST /v1/bookings/{ref}/checkout-session`, `POST /v1/admin/bookings/{ref}/refunds`) should send `Idempotency-Key: <uuid>`. Duplicate keys within `24h` return the original response safely without double-execution.
- **Pagination:** List endpoints return `{ items: T[], page: { next_cursor: string | null, total: number | null } }` with bounded `limit` (default `20`, max `100`).

---

## 2. Standard Error Envelope (RFC 9457-Compatible)

```json
{
  "type": "https://api.shalomtreks.com/errors/departure-full",
  "title": "Departure Capacity Exceeded",
  "status": 409,
  "code": "DEPARTURE_FULL",
  "detail": "Only 1 seat remains on departure dep-ebc-2027-04.",
  "request_id": "9d8a6f72-64c0-4a12-90f3-f8e1a36b2c01",
  "errors": []
}
```

### Canonical Error Codes

| HTTP Status | `code` | Meaning |
|---|---|---|
| `400` | `VALIDATION_ERROR` | Payload failed schema/business validation (`errors[]` contains field paths) |
| `400` | `ADDON_INCOMPATIBLE` | Two mutually exclusive add-ons selected together |
| `401` | `UNAUTHENTICATED` | Missing, expired, or invalid token / webhook signature |
| `403` | `FORBIDDEN` | Authenticated actor lacks required RBAC permission |
| `404` | `NOT_FOUND` | Resource does not exist or is unpublished |
| `409` | `DEPARTURE_FULL` | Insufficient remaining capacity (after active holds) |
| `409` | `INVALID_STATE_TRANSITION` | Illegal lifecycle move (e.g., accepting an `EXPIRED` quote) |
| `409` | `IDEMPOTENCY_CONFLICT` | Same `Idempotency-Key` reused with different payload |
| `422` | `QUOTE_EXPIRED` | Quote passed `valid_until` and cannot be accepted or booked |
| `429` | `RATE_LIMITED` | Sliding-window limit exceeded (`Retry-After` header included) |
| `503` | `PROVIDER_UNAVAILABLE` | Upstream payment/AI gateway unreachable (core DB unaffected) |

---

## 3. Complete Endpoint Catalog

### 3.1 Health & Meta
| Method | Path | Auth | Cache | Purpose |
|---|---|---|---|---|
| `GET` | `/healthz` | Public | `no-store` | Process liveness check |
| `GET` | `/readyz` | Public | `no-store` | PostgreSQL + Redis readiness check |

### 3.2 Public Catalog (Read-Through Cached in Redis)
| Method | Path | Auth | Cache | Purpose |
|---|---|---|---|---|
| `GET` | `/v1/destinations` | Public | `public, max-age=300` + ETag | List destinations with published trek counts |
| `GET` | `/v1/destinations/{slug}` | Public | `public, max-age=300` + ETag | Region detail + linked published trips |
| `GET` | `/v1/trips` | Public | `public, max-age=180` + ETag | Filterable catalog (`destination`, `category`, `difficulty`, `duration`, `season`, `booking_mode`, `featured`, `q`) |
| `GET` | `/v1/trips/{slug}` | Public | `no-store` (live `departures[]`) | Full trip detail, itinerary days, compatible add-ons (static metadata cached in Redis) + live uncached upcoming departures (`remaining_seats`) |
| `GET` | `/v1/departures` | Public | `no-store` | Live uncached upcoming departures (`trip_slug`, `from`, `to`, `status`, `limit`) with live `seats_remaining` |
| `GET` | `/v1/addons` | Public | `public, max-age=300` | Active add-ons (`category`, `trip_slug`, `incompatible_with_slug`) |
| `GET` | `/v1/public/guides` | Public | `public, max-age=300` + ETag | Localized EN/HE travel guides & FAQ (`?locale=en\|he`: `regions`, `permits`, `altitude`, `packing`, `kosher`, `faq`) |

#### Example: `GET /v1/public/guides?locale=en` (`PROPOSED`)
**Response (`200 OK`):**
```json
{
  "locale": "en",
  "toc": [
    { "id": "regions", "label": "Himalayan Regions" },
    { "id": "permits", "label": "Permits & Paperwork" },
    { "id": "altitude", "label": "Altitude & Safety" },
    { "id": "packing", "label": "Packing & Gear" },
    { "id": "kosher", "label": "Kosher & Israeli Logistics" },
    { "id": "faq", "label": "Expanded FAQ" }
  ],
  "regions": {
    "eyebrow": "Regions",
    "title": "Choosing Your Himalayan Region",
    "subtitle": "Compare Nepal's primary trekking corridors by trail style, elevation profile, and seasonal windows.",
    "items": [
      {
        "name": "Annapurna Region",
        "slug": "annapurna",
        "seasons": "Spring (Mar–May) & Autumn (Oct–Nov)",
        "elevation": "Moderate to 5,416m (Thorong La Pass)",
        "character": "...",
        "best_for": "..."
      }
    ]
  },
  "permits": { "eyebrow": "...", "title": "...", "subtitle": "...", "items": [], "note": "..." },
  "altitude": { "eyebrow": "...", "title": "...", "subtitle": "...", "pillars": [], "warning_title": "...", "warning_text": "..." },
  "packing": { "eyebrow": "...", "title": "...", "subtitle": "...", "categories": [], "builder_note": "..." },
  "kosher": { "eyebrow": "...", "title": "...", "subtitle": "...", "points": [] },
  "faq": {
    "eyebrow": "Expanded FAQ",
    "title": "Questions Before You Book",
    "subtitle": "...",
    "items": [{ "q": "...", "a": "..." }]
  }
}
```

### 3.3 Authoritative Pricing & Quotations
| Method | Path | Auth | Cache | Purpose |
|---|---|---|---|---|
| `POST` | `/v1/pricing/estimate` | Public (RL) | `no-store` | Stateless server-authoritative itemized calculation |
| `POST` | `/v1/quotes` | Public (RL) + `Idempotency-Key` | `no-store` | Recomputes server-side, persists locked quote v1 + `outbox_events` |
| `GET` | `/v1/quotes/{reference}` | Quote access token or staff | `private, no-store` | Retrieve immutable quote snapshot & version history |
| `POST` | `/v1/quotes/{reference}/accept` | Quote access token | `no-store` | Mark `ISSUED` quote `ACCEPTED` |
| `POST` | `/v1/quotes/{reference}/request-changes` | Quote access token | `no-store` | Mark `CHANGES_REQUESTED` with structured note |
| `POST` | `/v1/quotes/{reference}/reject` | Quote access token | `no-store` | Mark `REJECTED` with optional reason |
| `GET` | `/v1/quotes/{reference}/pdf` | Quote access token or staff | `private, no-store` | Download official Typst-rendered localized PDF |

#### Example: `POST /v1/pricing/estimate` & `POST /v1/quotes` (Aligned with 4-Step Trip Builder)

**Validation & Conflict Rules:**
- `travelers_count`: integer `1..=50`; `extra_days`: integer `-5..=10` (and `duration_days + extra_days >= 1`).
- `travel_mode`: `"FIXED" | "PRIVATE"` (`departure_id` required/validated when `FIXED`; `departure_start_date` optional when `PRIVATE`).
- **Add-on conflict check:** Backend checks symmetric `incompatible_with_slug` across all `selected_addon_slugs`; conflicts return `400 ADDON_INCOMPATIBLE`.
- **Group discount tiers & rules:** Derived dynamically from active `pricing_rules` rows (`GROUP_DISCOUNT` with `min_travelers` / `max_travelers`, `SEASONAL_SURCHARGE`, `LOCAL_DISCOUNT`, `PROMO_CODE`). Non-stackable discounts pick the single highest savings.
- **Authoritative money lock:** Backend ignores any client-submitted totals/currency rates and computes strictly in `USD` integer minor units. `POST /v1/quotes` requires `customer_name`, `customer_email`, `customer_phone`, optional `notes`, creates a linked `enquiries` row (`source='TRIP_BUILDER'`), persists an immutable v1 `quotes` snapshot, and enqueues `outbox_events` (`quote.issued`).

**Request (`POST /v1/pricing/estimate`):**
```json
{
  "trip_slug": "annapurna-circuit",
  "travel_mode": "PRIVATE",
  "departure_id": null,
  "departure_start_date": "2027-10-15",
  "travelers_count": 4,
  "extra_days": 1,
  "selected_addon_slugs": ["private-porter"],
  "promo_code": "SHALOM5",
  "is_local_traveler": false,
  "display_currency": "USD"
}
```
**Response (`200 OK`):**
```json
{
  "authoritative_currency": "USD",
  "display_currency": "USD",
  "booking_mode": "HYBRID",
  "fx_snapshot": null,
  "travelers_count": 4,
  "duration_days": 15,
  "line_items": [
    {
      "id": "base-trip",
      "label": "Annapurna Circuit & Thorong La Pass (14 days)",
      "type": "BASE_TRIP",
      "quantity": 4,
      "unit_price_cents": 115000,
      "total_price_cents": 460000
    }
  ],
  "base_subtotal_cents": 492856,
  "seasonal_surcharge_cents": 49286,
  "addons_subtotal_cents": 150000,
  "gross_subtotal_cents": 692142,
  "discount_percent": 10,
  "group_discount_cents": 54214,
  "local_discount_cents": 0,
  "promo_discount_cents": 0,
  "total_discount_cents": 54214,
  "tax_amount_cents": 0,
  "net_total_cents": 637928,
  "per_person_cents": 159482,
  "deposit_percent": 20,
  "estimated_deposit_cents": 127586,
  "rule_version": 2,
  "promo_validation": {
    "status": "OUTBID",
    "matched_rule_name": "Welcome 5%",
    "calc_method": "PERCENTAGE",
    "value": 5
  },
  "group_tiers": [
    { "id": "rule-1", "name": "Small Group 10%", "min_travelers": 4, "max_travelers": 7, "calc_method": "PERCENTAGE", "value": 10 }
  ],
  "applied_rules": [
    { "name": "Autumn Peak Season Surcharge", "rule_type": "SEASONAL_SURCHARGE", "effect_cents": 49286 },
    { "name": "Small Group 10%", "rule_type": "GROUP_DISCOUNT", "effect_cents": -54214 }
  ]
}
```
> `promo_validation.status` is one of `"EMPTY" | "APPLIED" | "OUTBID" | "NOT_FOUND"`, allowing the Trip Builder UI to explain honestly when an active promo code is valid but superseded by a larger non-stackable group or local discount (`OUTBID`).

**`POST /v1/quotes` Additional Request Fields & `201 Created` Response:**
Extends `/v1/pricing/estimate` input with `{ "customer_name": string, "customer_email": string, "customer_phone": string, "notes"?: string }` (`Idempotency-Key` recommended). Returns `{ "quote_reference": "ST-...", "enquiry_reference": "ENQ-...", "trip_slug": string, "trip_title": string, "booking_mode": "HYBRID"|"INSTANT"|"ENQUIRY_ONLY", "calculation": <EstimateResponse>, "created_at": string, "valid_until": string, "quote_token": string }`.

### 3.4 Enquiries & Newsletter
| Method | Path | Auth | Purpose |
|---|---|---|---|
| `POST` | `/v1/enquiries` | Public (RL) | Capture custom enquiry + customer consent + enqueue WhatsApp/email ack |
| `POST` | `/v1/newsletter/subscribe` | Public (RL) | Idempotent newsletter opt-in (`email`, `locale`) |

### 3.5 Bookings, Payments & Guest Self-Service Portal
| Method | Path | Auth | Purpose |
|---|---|---|---|
| `POST` | `/v1/bookings` | Quote token + `Idempotency-Key` | Validates quote & holds departure seats, creates `PENDING_PAYMENT` booking |
| `POST` | `/v1/bookings/{reference}/checkout-session` | Booking token + `Idempotency-Key` | Creates hosted payment session (`checkout_url`, `session_id`, `mode`) |
| `GET` | `/v1/bookings/{reference}` | Booking/portal token or staff | Returns authoritative booking, payment & refund status (passport masked!) |
| `POST` | `/v1/portal/lookup` | Public (dual-key RL) | `no-store` — Verifies normalized `reference` + `email` (returns sanitized summary or dispatches OTP per `OPEN DECISION #12`) |
| `POST` | `/v1/portal/verify` | Public (strict RL) | `no-store` — Exchanges 6-digit OTP for short-lived `portal_token` (`30 min`) when OTP mode is active |
| `GET` | `/v1/bookings/{reference}/receipt` | Booking/portal token or staff | Download official payment receipt PDF |

#### Contract: `POST /v1/portal/lookup` (`PROPOSED`)
- **Input Normalization & Validation:**
  - `reference`: trimmed, uppercased (`^[A-Z0-9-]+$`, length `3..=64`). Checks `bookings` first when prefixed `BK-`, otherwise `quotes` then `bookings`.
  - `email`: trimmed, lowercased, valid email format (`max 254` chars).
- **Dual-Key Rate Limit:** Enforces Redis sliding windows on **both** `portal-lookup:email:{sha256}` and `portal-lookup:ref:{norm_ref}` (`10 req / 15 min` each). Exceeding either returns `429 RATE_LIMITED` with `Retry-After`.
- **Non-Enumerating Response Semantics:** If the reference does not exist OR the normalized email does not match `customer.email` (in direct verification mode), return an identical `404 NOT_FOUND` (or `401 UNAUTHENTICATED`, matching the exact same `code` and `detail` message in both cases) so attackers cannot enumerate whether a reference exists. *(When `OPEN DECISION #12` enables mandatory OTP delivery, always return `202 Accepted` regardless of match.)*
- **Strict PII Redaction (`200 OK`):** Never return `passport_details`, `emergency_contact`, `rejection_reason`, `special_requests`, `customer_email`, `customer_phone`, or internal `notes`.

**Request:**
```json
{
  "reference": " st-ann-789 ",
  "email": " Traveler@Example.com "
}
```
**Response (`200 OK` — Direct Verification Mode):**
```json
{
  "kind": "QUOTE",
  "reference": "ST-ANN-789",
  "status": "ISSUED",
  "trip_title_en": "Annapurna Circuit & Thorong La Pass",
  "trip_title_he": "סובב אנאפורנה ומעבר תורונג לה",
  "travelers_count": 2,
  "duration_days": 14,
  "departure_date": "2027-10-15T00:00:00.000Z",
  "currency": "USD",
  "total_amount_cents": 230000,
  "deposit_amount_cents": 46000,
  "paid_amount_cents": null,
  "balance_due_cents": 230000,
  "valid_until": "2027-04-01T00:00:00.000Z",
  "target_path": "/quotes/ST-ANN-789"
}
```

### 3.6 AI Assistant & Analytics Ingestion
| Method | Path | Auth | Purpose |
|---|---|---|---|
| `POST` | `/v1/chat/messages` | Public (RL) | Multilingual (`en`/`he`) grounded RAG reply + citations + `suggest_handover` |
| `POST` | `/v1/analytics/events` | Public (RL) | Privacy-safe funnel event ingest (`TRIP_VIEW`, `BUILDER_STEP`, etc.); rejects PII |

### 3.7 Webhooks (Server-to-Server Only)
| Method | Path | Verification | Purpose |
|---|---|---|---|
| `POST` | `/v1/webhooks/payments/{provider}` | Raw-body HMAC-SHA256 + `payment_webhook_events` dedupe | Updates payment/booking atomically, converts seat hold, enqueues receipts |
| `GET` | `/v1/webhooks/whatsapp` | `hub.verify_token` challenge | Meta webhook subscription handshake |
| `POST` | `/v1/webhooks/whatsapp` | `X-Hub-Signature-256` HMAC-SHA256 | Updates message delivery status (`SENT`, `DELIVERED`, `READ`, `FAILED`) & processes `STOP` opt-outs |

### 3.8 Admin Operations (`/v1/admin/*`)
Every admin endpoint enforces `AdminAccessClaims` + explicit `RequirePermission` extractor + `admin_audit_logs` on mutation.

| Domain | Endpoints | Required Permission |
|---|---|---|
| **Auth** | `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me` | Public (login/refresh; clears cookies + `st_admin_session_hint` on `401`) / Any active staff |
| **Overview** | `GET /overview` | Any active staff — **per-section permission gating** (omits/`null` unauthorized slices) |
| **Enquiries** | `GET /enquiries`, `PATCH /enquiries/{ref}`, `POST /enquiries/{ref}/quote` | `enquiries:read` / `enquiries:write` / `quotes:write` |
| **Quotes** | `GET /quotes`, `POST /quotes/{ref}/revise` | `quotes:read` / `quotes:write` |
| **Bookings** | `GET /bookings`, `POST /bookings/{ref}/payments`, `POST /bookings/{ref}/cancel`, `POST /bookings/{ref}/refunds` | `bookings:read` / `payments:write` / `bookings:write` / `refunds:write` |
| **Catalog** | CRUD `/destinations`, `/trips`, `/trips/{id}/itinerary`, `/departures`, `/addons` | `catalog:read` / `catalog:write` |
| **Pricing Rules** | `GET /pricing-rules`, `POST /pricing-rules`, `PATCH /pricing-rules/{id}`, `DELETE /pricing-rules/{id}` | `catalog:read` / `pricing:write` |
| **Customers** | `GET /customers` (`limit` default `200`, max `500`), `GET /customers/{id}` | `customers:read` |
| **Messages** | `GET /messages/whatsapp` | `messages:read` |
| **Reports** | `GET /reports/funnel`, `GET /reports/financials`, `GET /reports/trips`, `GET /reports/addons` (`?range=7d\|30d\|all`) | `reports:read` |
| **Audit Logs** | `GET /audit-logs` | `audit:read` |

#### Contract: `GET /v1/admin/overview` (`PROPOSED`)
Requires valid `AdminAccessClaims` (`401 UNAUTHENTICATED` otherwise) and returns `Cache-Control: private, no-store`. Queries and populates each slice **strictly** when the caller holds the corresponding RBAC permission; unauthorized slices are returned as `null` (never queried or leaked):

| Response Field | Required Permission | Content When Authorized |
|---|---|---|
| `enquiries` | `enquiries:read` | `{ total_count, pending_count, quoted_count, recent[..5] }` |
| `quotes` | `quotes:read` | `{ total_count, active_count, accepted_count, recent[..5] }` |
| `bookings` | `bookings:read` | `{ total_count, confirmed_count, pending_count, recent[..5] }` |
| `catalog` | `catalog:read` | `{ published_trips_count, total_trips_count, open_departures_count, active_rules_count, upcoming_departures[..5] }` |
| `reports` | `reports:read` | `{ total_revenue_paid_cents, total_outstanding_balance_cents, total_quoted_cents, trip_views_count, builder_steps_count, confirmed_bookings_count }` |
| `audit` | `audit:read` | `{ recent[..8] }` |

#### Contract: `POST /v1/admin/auth/refresh` Cookie & Session-Hint Semantics
- On valid refresh rotation: returns `200 OK` (`Cache-Control: no-store`), rotates `refresh_token`, and sets/refreshes `st_admin_session_hint=1` (non-HttpOnly indicator) alongside HttpOnly access & refresh cookies in the BFF layer.
- On missing, expired, invalid, or revoked refresh token: returns `401 UNAUTHENTICATED` with `Cache-Control: no-store`, and the cookie proxy/BFF **must** issue `Set-Cookie` headers clearing `admin_access`, `admin_refresh`, and `st_admin_session_hint` (`Max-Age=0`) so login screens never loop on stale client state.

---

## 4. OpenAPI Contract Sync Workflow

1. Annotate all Axum handlers and DTOs with `#[utoipa::path(...)]` and `#[derive(ToSchema)]`.
2. Export deterministic spec via `cargo run -p shalom-api -- --export-openapi > openapi/openapi.json` in CI.
3. Fail CI if `openapi/openapi.json` has uncommitted drift or breaking schema changes.
4. Separate frontend runs `npx openapi-typescript openapi.json -o src/lib/api/schema.d.ts` against the committed/published spec.
