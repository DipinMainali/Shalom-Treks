# Shalom Treks — Standalone Rust Backend Documentation

**Status:** Architecture & Phased Implementation Blueprint (`PROPOSED`)  
**Target Architecture:** Separate Rust Modular Monolith (`shalom-api` + `shalom-worker`) backed by **PostgreSQL 16 + `pgvector`**, **Redis 7**, and **S3/R2 Object Storage**  
**API Style:** Versioned HTTP/REST (`/v1/*`) + Signed Webhooks + OpenAPI 3.1 Contract (`utoipa`)  
**Motto:** *"Choice of yours"* — follow a recommended trek, join a fixed departure, book privately, or customize an itinerary with authoritative server-side pricing.

> [!IMPORTANT]
> This documentation suite is strictly **backend-only** and designed to live either inside `docs/backend/` during transition or directly inside a standalone Rust backend repository (`shalom-treks-backend`). All frontend marketing layouts, editorial storytelling pages, animations, and UI chrome belong exclusively to the separate frontend application.

---

## 1. Boundary Manifesto: What the Rust Backend Owns vs. Excludes

| Responsibility | Rust Backend (`shalom-api` / `shalom-worker`) | Separate Frontend (e.g., Next.js `apps/web`) |
|---|---|---|
| Core business logic, domain invariants & state machines | **OWNS** | Never duplicates authoritatively |
| PostgreSQL 16 schema, migrations, transactions, seat holds | **OWNS** | Zero direct DB access |
| Redis 7 catalog caching, rate limiting, lock coordination | **OWNS** | Consumes HTTP responses / ETag / revalidation hooks |
| Authoritative pricing engine, discounts, surcharges, FX snapshots | **OWNS** | Displays provisional UI / backend calculation results |
| Immutable versioned quotes & PDF generation (Typst) | **OWNS** | Renders quote room & triggers PDF download |
| Bookings, payment checkout sessions, webhook verification, refunds | **OWNS** | Redirects to hosted gateway & polls verified status |
| Admin authentication, 6-role RBAC, session rotation, audit logs | **OWNS** | Stores HttpOnly cookies via BFF / renders admin UI |
| WhatsApp Cloud API, transactional email, transactional outbox | **OWNS** | Never holds provider API secrets |
| Hybrid EN/HE RAG search (`pgvector` + `tsvector`) & handover | **OWNS** | Renders chat widget & citation links |
| Consent-aware analytics ingestion & financial/ops reports | **OWNS** | Sends events after consent check |
| Editorial guides UI, marketing sections, UI layout, RTL CSS, animations | **EXCLUDED** | **OWNS** |
| Traveler lookup portal (`POST /v1/portal/lookup` + OTP roadmap, PII redaction) | **OWNS** | Renders portal lookup form & sanitized summary |
| Travel guides & FAQ knowledge base (`GET /v1/public/guides`, RAG `knowledge_chunks`) | **OWNS** | Renders EN/HE guides layout & anchor navigation |
| Unified admin overview aggregation (`GET /v1/admin/overview` per-permission slices) | **OWNS** | Renders role-gated admin overview widgets |

---

## 2. System Architecture Overview

```mermaid
flowchart LR
    subgraph Client["Separate Frontend / Edge"]
        FE["Web App (EN / HE RTL)\nPublic Flows + Trip Builder + Admin UI"]
        BFF["Next.js BFF / Cookie Proxy\n(Optional for HttpOnly Admin Cookies)"]
    end

    subgraph Rust["Shalom Treks Rust Backend Cluster"]
        API["shalom-api (Axum HTTP/REST)\n/v1/public • /v1/portal • /v1/quotes\n/v1/bookings • /v1/chat • /v1/admin/overview"]
        WRK["shalom-worker (Async Daemon)\nOutbox Poller • Hold Reaper\nQuote Expirer • RAG Indexer • Reminders"]
    end

    subgraph Infra["Backend-Owned Data & Storage"]
        PG[("PostgreSQL 16 + pgvector\nPrimary + Optional Read Replica")]
        RD[("Redis 7\nCatalog Cache • Rate Limits\nVersion Counters")]
        OBJ[("S3 / Cloudflare R2\nQuote PDFs • Receipts • Uploads")]
    end

    subgraph Providers["External Integrations (Adapter Traits)"]
        PAY["Payment Gateway\n(Stripe / PayPlus / Tranzila / Sandbox)"]
        WA["Meta WhatsApp Cloud API"]
        MAIL["Resend / AWS SES"]
        AI["LLM & Embeddings Provider"]
    end

    FE --> BFF --> API
    FE -. "Public Catalog (CORS)" .-> API
    PAY -. "Signed HMAC Webhooks" .-> API
    WA -. "Signed HMAC Webhooks" .-> API

    API --> PG
    API --> RD
    API --> OBJ
    API --> PAY
    API --> AI

    WRK --> PG
    WRK --> RD
    WRK --> OBJ
    WRK --> WA
    WRK --> MAIL
    WRK --> AI
```

---

## 3. Requirements Traceability Matrix

Grounded in `SHALOM_TREKS_BRD.md` and the current domain model (`prisma/schema.prisma`, `src/server/*`).

| ID | Capability | BRD Status | Primary Doc | Implementation Phase |
|---|---|---|---|---|
| `I18N-001` | English + Hebrew localized entity fields (`en`/`he`), extensible locale model | **CONFIRMED** | [02-database-schema-and-caching.md](./02-database-schema-and-caching.md) | Phase 1 |
| `CURR-001` | USD, ILS, NPR support; integer minor-unit / decimal authoritative math | **CONFIRMED** | [04-domain-pricing-and-state-machines.md](./04-domain-pricing-and-state-machines.md) | Phase 0, 2 |
| `TRIP-001` | Fixed departures, private flexible trips, custom enquiries, tours/transport, live uncached seat availability | **CONFIRMED** | [02-database-schema-and-caching.md](./02-database-schema-and-caching.md) | Phase 1 |
| `PRICE-001` | Itemized live pricing, add-ons, seasonal, group & local discounts, conflicts (`incompatible_with_slug`), promo diagnostics | **CONFIRMED** | [04-domain-pricing-and-state-machines.md](./04-domain-pricing-and-state-machines.md) | Phase 2 |
| `QUOTE-001` | Immutable versioned quotations, revisions (`SUPERSEDED`), 14-day validity, PDF | **CONFIRMED** | [04-domain-pricing-and-state-machines.md](./04-domain-pricing-and-state-machines.md) | Phase 2, 5 |
| `BOOK-001` | Hybrid booking model (`booking_mode`), live seat capacity checks, temporary holds, cancellation | **CONFIRMED** | [04-domain-pricing-and-state-machines.md](./04-domain-pricing-and-state-machines.md) | Phase 3 |
| `PORTAL-001` | Traveler lookup portal (`POST /v1/portal/lookup` normalized ref + email, strict PII redaction; OTP verification roadmap) | **PROPOSED** | [03-api-contract-and-errors.md](./03-api-contract-and-errors.md) | Phase 4 |
| `GUIDE-001` | Bilingual EN/HE travel guides & FAQ API (`GET /v1/public/guides`) + RAG `knowledge_chunks` indexing | **PROPOSED** | [02-database-schema-and-caching.md](./02-database-schema-and-caching.md) | Phase 1, 5 |
| `ADMIN-001` | Unified RBAC-gated admin overview (`GET /v1/admin/overview`), bounded CRM queries, `401` refresh cleanup | **PROPOSED** | [03-api-contract-and-errors.md](./03-api-contract-and-errors.md) | Phase 4 |
| `PAY-001` | Deposit vs. full payment, signed webhook confirmation, idempotency, refunds | **CONFIRMED** | [03-api-contract-and-errors.md](./03-api-contract-and-errors.md) | Phase 3 |
| `RBAC-001` | 6 staff roles, Argon2id, rotating refresh sessions, server-side audit log | **PROPOSED** | [05-security-auth-and-rbac.md](./05-security-auth-and-rbac.md) | Phase 4 |
| `WA-001` | Official WhatsApp Business API automation, consent, opt-out, retry safety | **CONFIRMED** | [06-integrations-workers-and-rag.md](./06-integrations-workers-and-rag.md) | Phase 5 |
| `MAIL-001` | Transactional EN/HE emails via transactional outbox | **PROPOSED** | [06-integrations-workers-and-rag.md](./06-integrations-workers-and-rag.md) | Phase 5 |
| `AI-001` | Multilingual EN/HE grounded RAG assistant (`pgvector` + FTS) + handover | **CONFIRMED** | [06-integrations-workers-and-rag.md](./06-integrations-workers-and-rag.md) | Phase 5 |
| `ANLY-001` | Consent-aware analytics events, funnel metrics, financial & ops reports | **CONFIRMED** | [03-api-contract-and-errors.md](./03-api-contract-and-errors.md) | Phase 6 |
| `SEC-001` | AES-256-GCM passport encryption, HMAC webhooks, distributed rate limits | **TECHNICAL REQUIREMENT** | [05-security-auth-and-rbac.md](./05-security-auth-and-rbac.md) | Phase 0–6 |

---

## 4. Documentation Index

### Core Architecture & Specifications
| Document | Description |
|---|---|
| [01-architecture-and-workspace.md](./01-architecture-and-workspace.md) | Cargo workspace layout, crate dependency rules, recommended Rust stack, `.env.example`, and runtime lifecycle |
| [02-database-schema-and-caching.md](./02-database-schema-and-caching.md) | SQLite-to-PostgreSQL 16 + `pgvector` schema DDL, constraints, locks, PII encryption, and Redis 7 caching/rate-limiting |
| [03-api-contract-and-errors.md](./03-api-contract-and-errors.md) | Versioned `/v1/*` REST API contract, JSON payloads, RFC 9457 error envelope, idempotency, and OpenAPI sync |
| [04-domain-pricing-and-state-machines.md](./04-domain-pricing-and-state-machines.md) | Authoritative money math, pricing engine algorithm & precedence, and all 5 domain lifecycle state machines |
| [05-security-auth-and-rbac.md](./05-security-auth-and-rbac.md) | Admin auth, rotating refresh tokens, 6-role RBAC matrix, guest portal tokens, HMAC webhooks, CORS/CSRF, OWASP checklist |
| [06-integrations-workers-and-rag.md](./06-integrations-workers-and-rag.md) | Transactional outbox worker, Payment/WhatsApp/Email/PDF traits, and hybrid EN/HE `pgvector` RAG architecture |

### Phase-by-Phase Implementation Guides
| Phase | Document | Primary Deliverable |
|---|---|---|
| Phase 0 | [phases/phase-0-foundation-and-workspace.md](./phases/phase-0-foundation-and-workspace.md) | Cargo workspace, config, PostgreSQL/Redis Docker Compose, `tracing`, health checks, CI pipeline |
| Phase 1 | [phases/phase-1-catalog-and-caching.md](./phases/phase-1-catalog-and-caching.md) | Catalog schema migration, seed CLI, read-only public REST endpoints, versioned Redis caching, ETag |
| Phase 2 | [phases/phase-2-pricing-and-quotations.md](./phases/phase-2-pricing-and-quotations.md) | `shalom-domain` pricing engine + `proptest`, enquiries, immutable versioned quotes, quote actions |
| Phase 3 | [phases/phase-3-bookings-payments-and-holds.md](./phases/phase-3-bookings-payments-and-holds.md) | Departure holds, booking creation, payment gateway trait, HMAC webhooks, idempotency, refunds, hold reaper |
| Phase 4 | [phases/phase-4-auth-rbac-and-admin-ops.md](./phases/phase-4-auth-rbac-and-admin-ops.md) | Argon2id + JWT/refresh auth, 6-role RBAC extractors, full `/v1/admin/*` CRUD, audit log, guest portal OTP |
| Phase 5 | [phases/phase-5-outbox-whatsapp-email-rag.md](./phases/phase-5-outbox-whatsapp-email-rag.md) | `shalom-worker` outbox daemon, Meta WhatsApp + Resend adapters, Typst PDF generator, hybrid EN/HE RAG |
| Phase 6 | [phases/phase-6-analytics-hardening-launch.md](./phases/phase-6-analytics-hardening-launch.md) | Analytics ingest, financial/ops reporting, load/security testing, backups/PITR, cutover & runbook |

---

## 5. Master Open Decision Register (`OPEN DECISION`)

Do **not** hardcode unapproved business rules in the Rust codebase. Make each item configurable or fail-closed behind an adapter trait until confirmed by the client.

| # | Decision | Impacted Phase | Default Safe Placeholder |
|---|---|---|---|
| 1 | Repository layout: monorepo vs. separate Git repos | Phase 0 | Separate repo compatible; publish `openapi.json` artifact in CI |
| 2 | Default frontend locale & browser auto-detection | Frontend / Phase 1 | Backend supports explicit `locale` param (`en`, `he`) |
| 3 | Independent prices per currency vs. base currency + live FX | Phase 2 | Authoritative pricing locked in **USD** minor units; no fabricated FX |
| 4 | Accounting & settlement currency + FX provider/markup/rounding | Phase 2, 3 | Schema includes `fx_rate_snapshots` table (unused until provider chosen) |
| 5 | Production payment provider(s) (Stripe, PayPlus, Tranzila, PayPal) | Phase 3 | Trait `PaymentProvider` + `SandboxPaymentAdapter` (disabled in prod) |
| 6 | Deposit %, balance deadline, quote expiry, refund/cancellation fees | Phase 2, 3 | Per-trip `deposit_percent` (default `20`), quote TTL `14d` (configurable) |
| 7 | Which trips allow instant booking vs. staff confirmation | Phase 3 | Per-trip `booking_mode` (`HYBRID`, `INSTANT`, `ENQUIRY_ONLY`) |
| 8 | Inventory depth & third-party supplier API integration | Phase 3 | Internal `departures` + `departure_holds` only |
| 9 | Group discount thresholds, promo stacking, local-traveler verification | Phase 2 | DB-driven `pricing_rules` with non-stacking highest-discount default |
| 10 | Pricing precedence, seasonal date basis, extra-day pricing formula | Phase 2 | Documented default precedence in Doc 04; configurable priority integer |
| 11 | Tax treatment, invoice/receipt numbering, payment fees by jurisdiction | Phase 3, 6 | Schema supports explicit tax/fee line items (default 0 until confirmed) |
| 12 | Customer accounts vs. guest checkout + OTP/magic-link portal | Phase 4 | Reference + email verified summary (`POST /v1/portal/lookup`) with optional 6-digit OTP token exchange (`/v1/portal/verify`) |
| 13 | AI provider, model, hosting region, retention & allowed chat actions | Phase 5 | `LlmProvider` trait; deterministic grounded fallback if API key unset |
| 14 | WhatsApp Business provider (Meta Cloud direct vs. BSP), triggers, opt-out | Phase 5 | `WhatsAppProvider` trait + DB-persisted `AUDIT_MODE` fallback |
| 15 | Analytics provider (first-party Postgres vs. GA4/Plausible), cookie consent | Phase 6 | First-party consent-gated `analytics_events` table |
| 16 | Final staff roles, multi-role assignment & override approval thresholds | Phase 4 | 6 roles ported from `src/server/auth/rbac.ts` |
| 17 | Admin UI language coverage (EN-only vs. EN + HE) | Phase 4 | Backend error codes & domain DTOs are locale-neutral (`en`/`he` fields provided where bilingual); frontend localizes admin UI labels |
| 18 | Launch SLA, throughput targets, hosting cloud & budget | Phase 0, 6 | Stateless Docker images runnable on Fly.io / ECS / Cloud Run / VPS |

---

## 6. Non-Negotiable Engineering Rules

1. **Zero Binary Floating-Point for Money:** All authoritative amounts use `i64` minor units (e.g., USD cents) and `rust_decimal` for percentage/FX math.
2. **Never Trust Frontend Prices or Payment Redirects:** Always recompute prices on the server before quote issuance/booking; confirm payments strictly via verified server-side webhooks.
3. **Never Simulate External Success:** Missing WhatsApp, Email, FX, or AI credentials must log explicitly in audit/fallback mode—never report fake external delivery.
4. **Transactional Outbox for Side Effects:** Never call WhatsApp/Email APIs inside an open PostgreSQL transaction. Write an `outbox_events` row atomically inside the transaction and dispatch from `shalom-worker`.
5. **Fail-Closed Authorization & Secrets:** Every `/v1/admin/*` route (including per-slice checks inside `GET /v1/admin/overview`) requires an explicit RBAC permission check; missing secrets in production fail startup immediately.
6. **Never Cache Live Departure Seat Counts:** Static catalog (`trips`, `destinations`, `addons`, `guides`) and `pricing_rules` use versioned/tagged Redis caching with explicit admin mutation invalidation, whereas live `departures` seat availability (`remaining_seats`) is always queried fresh from PostgreSQL primary.
