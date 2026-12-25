# 01 — Architecture & Cargo Workspace Layout

**Document Status:** `PROPOSED` (Production Target Architecture)  
**Architectural Style:** Modular Monolith in a single **Cargo Workspace** compiling into two independent runtime binaries (`shalom-api` and `shalom-worker`).

> [!TIP]
> Starting as a modular monolith avoids premature network hops, distributed transaction pain, and operational sprawl while enforcing crisp crate boundaries so high-load subsystems (such as `ai-rag` or `messaging`) can be extracted into separate microservices later without rewriting business logic.

---

## 1. Cargo Workspace Directory Layout

```text
shalom-treks-backend/
├── Cargo.toml                         # Workspace root (shared versions & lints)
├── Cargo.lock                         # Committed for reproducible builds
├── rust-toolchain.toml                # Pinned stable Rust toolchain
├── docker-compose.yml                 # Local Postgres 16 (pgvector) + Redis 7 + MinIO
├── Dockerfile                         # Multi-stage build (cargo-chef) -> distroless/alpine
├── .env.example                       # Placeholder env vars (never commit real secrets)
├── openapi/
│   └── openapi.json                   # Auto-exported OpenAPI 3.1 contract for frontend
├── migrations/                        # Ordered sqlx PostgreSQL migrations
│   ├── 20260101000001_extensions_and_enums.sql
│   ├── 20260101000002_catalog_and_departures.sql
│   ├── 20260101000003_pricing_and_fx.sql
│   ├── 20260101000004_customers_enquiries_quotes.sql
│   ├── 20260101000005_bookings_payments_refunds.sql
│   ├── 20260101000006_auth_rbac_audit.sql
│   ├── 20260101000007_outbox_messaging_consents.sql
│   └── 20260101000008_rag_and_analytics.sql
├── crates/
│   ├── shalom-domain/                 # Pure business rules (NO HTTP, NO SQL, NO Redis)
│   │   ├── Cargo.toml
│   │   └── src/
│   │       ├── lib.rs
│   │       ├── money.rs               # i64 minor units, CurrencyCode, rounding helpers
│   │       ├── pricing/
│   │       │   ├── mod.rs
│   │       │   ├── engine.rs          # Authoritative calculation pipeline
│   │       │   ├── rules.rs           # Typed PricingRule kinds & precedence
│   │       │   └── validation.rs      # Add-on conflict, dedupe, duration guards
│   │       ├── state/
│   │       │   ├── mod.rs
│   │       │   ├── enquiry.rs         # EnquiryStatus transitions
│   │       │   ├── quote.rs           # QuoteStatus transitions & revision invariants
│   │       │   ├── booking.rs         # BookingStatus transitions
│   │       │   ├── payment.rs         # PaymentStatus transitions
│   │       │   └── departure.rs       # DepartureStatus & seat math
│   │       ├── rbac.rs                # 6 AdminRole variants & Permission enum
│   │       └── error.rs               # DomainError enum (pure business errors)
│   │
│   ├── shalom-app/                    # Use-case services & port traits
│   │   ├── Cargo.toml
│   │   └── src/
│   │       ├── lib.rs
│   │       ├── ports/
│   │       │   ├── mod.rs
│   │       │   ├── repositories.rs    # Async trait interfaces for Postgres stores
│   │       │   ├── cache.rs           # CacheStore + RateLimiter traits
│   │       │   ├── payments.rs        # PaymentProvider trait
│   │       │   ├── whatsapp.rs        # WhatsAppProvider trait
│   │       │   ├── email.rs           # EmailProvider trait
│   │       │   ├── ai.rs              # LlmProvider + EmbeddingProvider traits
│   │       │   ├── storage.rs         # ObjectStorage trait (R2 / S3)
│   │       │   └── pdf.rs             # PdfRenderer trait
│   │       ├── catalog_svc.rs
│   │       ├── pricing_svc.rs
│   │       ├── enquiry_svc.rs
│   │       ├── quote_svc.rs
│   │       ├── booking_svc.rs
│   │       ├── payment_svc.rs
│   │       ├── auth_svc.rs
│   │       ├── messaging_svc.rs
│   │       ├── rag_svc.rs
│   │       ├── analytics_svc.rs
│   │       └── admin_svc.rs
│   │
│   ├── shalom-infra/                  # Concrete external adapters & DB implementations
│   │   ├── Cargo.toml
│   │   └── src/
│   │       ├── lib.rs
│   │       ├── config.rs              # Typed env configuration (fails closed on startup)
│   │       ├── postgres/
│   │       │   ├── pool.rs            # Primary + optional read-replica pools
│   │       │   ├── catalog_repo.rs
│   │       │   ├── departure_repo.rs
│   │       │   ├── pricing_repo.rs
│   │       │   ├── customer_repo.rs
│   │       │   ├── enquiry_repo.rs
│   │       │   ├── quote_repo.rs
│   │       │   ├── booking_repo.rs
│   │       │   ├── auth_repo.rs
│   │       │   ├── audit_repo.rs
│   │       │   ├── outbox_repo.rs
│   │       │   ├── message_repo.rs
│   │       │   ├── rag_repo.rs
│   │       │   └── analytics_repo.rs
│   │       ├── redis/
│   │       │   ├── cache.rs           # Versioned cache helper
│   │       │   └── rate_limit.rs      # Distributed Lua sliding-window limiter
│   │       ├── crypto/
│   │       │   ├── password.rs        # Argon2id hash & verify
│   │       │   ├── tokens.rs          # Access JWT + SHA-256 refresh token hashing
│   │       │   ├── hmac.rs            # Constant-time webhook signature verification
│   │       │   └── pii.rs             # AES-256-GCM field-level encryption (passport)
│   │       ├── payments/              # Stripe / PayPlus / Tranzila / Sandbox adapters
│   │       ├── whatsapp/              # Meta Cloud API adapter + AuditMode adapter
│   │       ├── email/                 # Resend / SES adapter + EN/HE templates
│   │       ├── ai/                    # OpenAI/Anthropic + embedding + deterministic fallback
│   │       ├── storage/               # S3 / Cloudflare R2 client
│   │       └── pdf/                   # Typst RTL-capable quote & receipt PDF renderer
│   │
│   ├── shalom-api/                    # HTTP server binary (Axum)
│   │   ├── Cargo.toml
│   │   └── src/
│   │       ├── main.rs                # Bootstrap, tracing, graceful shutdown
│   │       ├── state.rs               # Shared AppState (Arc services & config)
│   │       ├── error.rs               # DomainError / AppError -> RFC 9457 JSON
│   │       ├── openapi.rs             # utoipa OpenAPI 3.1 spec builder + CLI dump
│   │       ├── middleware/
│   │       │   ├── request_id.rs
│   │       │   ├── auth.rs            # AdminAccessClaims + GuestPortalClaims extractors
│   │       │   ├── rbac.rs            # RequirePermission extractor
│   │       │   ├── rate_limit.rs
│   │       │   └── cors.rs
│   │       └── routes/
│   │           ├── mod.rs
│   │           ├── health.rs          # /healthz (liveness) & /readyz (DB + Redis)
│   │           ├── catalog.rs         # /v1/destinations, /v1/trips, /v1/departures, /v1/addons
│   │           ├── guides.rs          # /v1/public/guides (EN/HE travel guides & FAQ)
│   │           ├── pricing.rs         # /v1/pricing/estimate
│   │           ├── enquiries.rs       # /v1/enquiries, /v1/newsletter/subscribe
│   │           ├── quotes.rs          # /v1/quotes/*
│   │           ├── bookings.rs        # /v1/bookings/*
│   │           ├── portal.rs          # /v1/portal/*
│   │           ├── chat.rs            # /v1/chat/messages
│   │           ├── analytics.rs       # /v1/analytics/events
│   │           ├── webhooks.rs        # /v1/webhooks/payments/{provider}, /v1/webhooks/whatsapp
│   │           └── admin/
│   │               ├── auth.rs
│   │               ├── overview.rs    # /v1/admin/overview (per-permission partial payload)
│   │               ├── enquiries.rs
│   │               ├── quotes.rs
│   │               ├── bookings.rs
│   │               ├── catalog.rs
│   │               ├── pricing_rules.rs
│   │               ├── customers.rs
│   │               ├── messages.rs
│   │               ├── reports.rs
│   │               └── audit_logs.rs
│   │
│   └── shalom-worker/                 # Background async worker binary
│       ├── Cargo.toml
│       └── src/
│           ├── main.rs                # Signal handling + supervised task loop
│           ├── outbox_poller.rs       # Dispatches outbox_events via SKIP LOCKED
│           ├── hold_reaper.rs         # Releases expired checkout seat holds
│           ├── quote_expirer.rs       # Marks overdue ISSUED quotes as EXPIRED
│           ├── rag_indexer.rs         # Chunks & embeds published trips/FAQs/policies
│           ├── reminders.rs           # Scheduled quote/balance/departure reminders
│           └── fx_refresher.rs        # Optional FX refresh (only when FX provider enabled)
└── scripts/
    ├── export-openapi.sh              # Runs `shalom-api --export-openapi`
    └── seed.sh                        # Runs synthetic dev seed CLI
```

---

## 2. Dependency Direction Rules (Clean / Hexagonal Architecture)

```mermaid
flowchart TB
    API["shalom-api (HTTP)"] --> APP["shalom-app (Use Cases & Ports)"]
    WRK["shalom-worker (Jobs)"] --> APP
    API --> INFRA["shalom-infra (Adapters)"]
    WRK --> INFRA
    INFRA --> APP
    INFRA --> DOM["shalom-domain (Pure Logic)"]
    APP --> DOM
```

**Strict Enforcement Rules:**
1. **`shalom-domain`** must have **zero** dependencies on `axum`, `sqlx`, `redis`, `reqwest`, or `tokio`. Every pricing rule and state transition must compile and run deterministically in unit tests without any network or database.
2. **`shalom-app`** depends only on `shalom-domain` and trait abstractions (`ports/`). It never imports concrete Postgres or provider types.
3. **`shalom-infra`** implements the traits declared in `shalom-app`. Swapping Stripe for PayPlus, or OpenAI for Anthropic, changes only one adapter module and startup wiring.
4. **`shalom-api` & `shalom-worker`** are thin delivery shells (routing, HTTP serialization, cron loops, DI wiring). Business logic is forbidden inside route handlers.

---

## 3. Recommended Rust Crate Stack (`PROPOSED`)

Pin exact compatible versions in root `Cargo.toml` during Phase 0 (`[workspace.dependencies]`).

| Concern | Recommended Crates | Rationale |
|---|---|---|
| Runtime | `tokio` (`macros`, `rt-multi-thread`, `signal`, `time`) | Standard async runtime with graceful shutdown |
| HTTP Framework | `axum` (0.8), `tower`, `tower-http` (`trace`, `cors`, `timeout`, `limit`, `compression-gzip`, `request-id`) | Strong type-safe extractors, first-class middleware, low overhead |
| OpenAPI 3.1 | `utoipa`, `utoipa-axum`, `utoipa-swagger-ui` (dev/staging only) | Generates `openapi.json` directly from Rust types -> zero drift with frontend TS client |
| Database | `sqlx` (`runtime-tokio`, `tls-rustls`, `postgres`, `uuid`, `chrono`, `json`, `migrate`, `rust_decimal`) | Compile-time query checking, full access to PostgreSQL `FOR UPDATE`, `SKIP LOCKED`, `CHECK`, CTEs |
| Vector Search | `pgvector` (`sqlx` feature) | Native `vector(1536)` column bindings for hybrid RAG |
| Money & Math | `i64` minor units + `rust_decimal` | Exact decimal arithmetic for percentages, deposits, taxes, and future FX conversions |
| Validation | `serde`, `serde_json`, `validator` (or `garde`) | Strict schema parsing & field-level error reporting |
| Redis | `deadpool-redis` (or `fred`) + `redis` | Connection-pooled async Redis for caching, version keys, and Lua rate limiting |
| Auth & Crypto | `argon2`, `jsonwebtoken` (or `pasetors`), `hmac`, `sha2`, `subtle`, `aes-gcm`, `rand` | OWASP Argon2id, short-lived JWTs, constant-time HMAC, AES-256-GCM field encryption |
| Outbound HTTP | `reqwest` (`rustls-tls`, `json`) | TLS without OpenSSL build issues; explicit connect/request timeouts |
| PDF Generation | `typst` (or external Typst CLI subprocess) | Deterministic, high-quality, native RTL/Hebrew quotation & receipt PDFs |
| Config & Errors | `dotenvy`, `config`, `thiserror`, `anyhow` (binaries only) | Typed startup validation; structured error mapping |
| Observability | `tracing`, `tracing-subscriber` (`json`), `opentelemetry`, `opentelemetry-otlp`, `metrics-exporter-prometheus` | Structured JSON logs, trace correlation, Prometheus scraping |
| Testing | `cargo test`, `sqlx::test`, `proptest`, `wiremock`, `axum-test` | Property-based pricing fuzzing, isolated DB tests, mocked webhooks |

---

## 4. Environment Variable Specification (`.env.example`)

All secrets are loaded once at startup into `AppConfig`. In `APP_ENV=production`, missing security-critical keys cause an immediate non-zero exit (fail closed).

```env
# --- Runtime ---
APP_ENV=development                   # development | staging | production
API_BIND_ADDR=0.0.0.0:8080
PUBLIC_API_BASE_URL=http://localhost:8080
ALLOWED_CORS_ORIGINS=http://localhost:3000
LOG_LEVEL=info
LOG_FORMAT=pretty                     # pretty | json

# --- PostgreSQL 16 + pgvector ---
DATABASE_URL=postgres://shalom:shalom@localhost:5432/shalom_treks
DATABASE_READ_URL=                    # Optional read replica for /v1/admin/reports
DATABASE_MAX_CONNECTIONS=20
DATABASE_ACQUIRE_TIMEOUT_MS=5000

# --- Redis 7 ---
REDIS_URL=redis://localhost:6379/0
CATALOG_CACHE_TTL_SECONDS=3600
PRICING_RULES_CACHE_TTL_SECONDS=3600
GUIDES_CACHE_TTL_SECONDS=3600
# Live departure seat availability is never cached in Redis (always queried live from PostgreSQL primary)

# --- Auth & Cryptography (REQUIRED in production) ---
JWT_ACCESS_SECRET=replace-with-random-secret-min-32-bytes
JWT_ISSUER=shalom-treks-api
JWT_AUDIENCE=shalom-treks-admin
ACCESS_TOKEN_TTL_SECONDS=600          # 10 min
REFRESH_TOKEN_TTL_SECONDS=604800      # 7 days
PORTAL_TOKEN_SECRET=replace-with-separate-32-byte-secret
PII_ENCRYPTION_KEY_BASE64=replace-with-32-byte-base64-key
PII_ENCRYPTION_KEY_VERSION=1

# --- Business Defaults (OPEN DECISION placeholders) ---
DEFAULT_QUOTE_VALIDITY_DAYS=14
SEAT_HOLD_TTL_SECONDS=900             # 15 min checkout hold
ALLOW_SANDBOX_PAYMENTS=false          # MUST be false in production

# --- Object Storage (S3 / Cloudflare R2) ---
STORAGE_ENDPOINT=
STORAGE_REGION=auto
STORAGE_BUCKET=shalom-treks-docs
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=

# --- Payment Provider (OPEN DECISION) ---
PAYMENT_PROVIDER=sandbox              # sandbox | stripe | payplus | tranzila
PAYMENT_SECRET_KEY=
PAYMENT_WEBHOOK_SECRET=

# --- WhatsApp Cloud API (empty = DB-persisted AUDIT_MODE) ---
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=
WHATSAPP_APP_SECRET=

# --- Email Provider (empty = DB/log AUDIT_MODE) ---
RESEND_API_KEY=
EMAIL_FROM="Shalom Treks <bookings@shalomtreks.com>"

# --- AI & RAG (empty = deterministic grounded synthesis) ---
LLM_API_KEY=
LLM_MODEL=gpt-4o-mini
EMBEDDING_API_KEY=
EMBEDDING_MODEL=text-embedding-3-small
RAG_SIMILARITY_THRESHOLD=0.72

# --- Worker Tuning ---
WORKER_OUTBOX_POLL_INTERVAL_MS=2000
WORKER_OUTBOX_BATCH_SIZE=25
WORKER_OUTBOX_MAX_ATTEMPTS=8
WORKER_HOLD_REAPER_INTERVAL_SECONDS=30

# --- Observability ---
OTEL_EXPORTER_OTLP_ENDPOINT=
METRICS_BIND_ADDR=0.0.0.0:9090
```

---

## 5. Graceful Shutdown & Operational Health

1. **Liveness (`GET /healthz`):** Returns `200 OK` immediately if the Tokio runtime is healthy (never queries Postgres/Redis).
2. **Readiness (`GET /readyz`):** Verifies `SELECT 1` on PostgreSQL primary and `PING` on Redis within `1s`; returns `503 Service Unavailable` during failover or startup so load balancers drain traffic safely.
3. **Graceful Shutdown:** Both `shalom-api` and `shalom-worker` trap `SIGTERM`/`SIGINT`.
   - `shalom-api` stops accepting new connections and waits up to `15s` for in-flight checkouts/webhooks to finish before closing DB pools.
   - `shalom-worker` completes its currently claimed outbox batch and releases locks cleanly so jobs aren't prematurely retried.

---

## 6. Future Microservice Extraction Seams

Because `shalom-app` uses port traits and `shalom-worker` is already event-driven via `outbox_events`, any domain can be extracted later with zero frontend changes:
- **`ai-rag` service:** Move `rag_svc` + `rag_repo` + `rag_indexer` behind gRPC/internal HTTP if embedding volume or Python/GPU tooling warrants it.
- **`messaging` service:** Move `whatsapp/` + `email/` + `outbox_poller` if omnichannel inbox / two-way live staff WhatsApp chat is added later.
- **`reporting` service:** Point a dedicated analytics binary at `DATABASE_READ_URL` (or ClickHouse / Basin Iceberg sink) if event volume grows into millions of rows.
