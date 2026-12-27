# Redefined Architecture — Decoupled Next.js Frontend ↔ Rust & PostgreSQL Backend

**Decision Status:** `CONFIRMED` (all databases and backend business logic run in a separate Rust + PostgreSQL service; the Next.js app acts purely as the presentation & BFF shell deployable on both **Vercel** and **Cloudflare Workers/Pages**).

---

## 1. Why the Old Architecture Broke on Vercel & Cloudflare Workers

Previously, Next.js Server Components called `prisma.*` backed by local SQLite (`file:./prisma/dev.db`) and native C++ addons (`better-sqlite3`, `@node-rs/argon2`).

| Failure | Vercel Serverless | Cloudflare Workers / Pages |
|---|---|---|
| `DATABASE_URL` required (`/^file:/`) | Throws `ZodError` when unset | Throws `ZodError` when unset |
| Local `prisma/dev.db` file | Missing / ephemeral read-only filesystem | No local filesystem exists |
| `better-sqlite3` & `@node-rs/argon2` | Bundled native addon overhead | Cannot run native C++ `.node` binaries on V8 isolates |
| Result on `/en` | Caught by `src/app/[locale]/error.tsx` (**"Temporary Trail Obstacle"**) | Same crash |

---

## 2. Target Architecture

```mermaid
flowchart LR
  User["Traveler / Admin Browser"] --> Edge["Next.js Frontend\n(Vercel or Cloudflare Workers)"]
  Edge -->|"Web fetch JSON + X-Request-Id\n(BACKEND_API_URL)"| API["shalom-api (Rust / Axum)\n/v1/* REST + OpenAPI 3.1"]
  API --> PG[("PostgreSQL 16\n(pgvector, primary + replica)")]
  API --> Redis[("Redis 7\n(Cache + Rate Limits)")]
  API --> Outbox["Outbox Table"]
  Worker["shalom-worker (Rust)"] --> Outbox
  Worker --> Providers["Payments / WhatsApp / Email / AI-RAG / R2 PDF"]
```

### Runtime Mode Selection (`src/lib/api/rust-backend-client.ts`)

| Mode | Condition | Behavior |
|---|---|---|
| **`api`** *(Production Target)* | `BACKEND_API_URL` is set | Fetches live catalog, departures, trips, destinations, and add-ons directly from Rust `/v1/*` via standard Web `fetch` (`src/server/data/rust-catalog-adapter.ts`). |
| **`prisma`** *(Local Dev / Tests Only)* | `DATABASE_URL=file:...` is set (and no `BACKEND_API_URL`) | Uses existing local SQLite repositories so local dev & Vitest integration suites stay intact. |
| **`unconfigured`** *(Cloud Preview Fallback)* | Neither is set | Fails open cleanly with honest localized empty states instead of crashing the landing page into `error.tsx`. **Never fabricates inventory, pricing, or payments.** |

---

## 3. Environment Variables (Frontend Deployment)

Set these on **Vercel** or **Cloudflare Workers** — **do NOT set `DATABASE_URL` in frontend production**:

| Variable | Required in Prod | Scope | Purpose |
|---|---|---|---|
| `BACKEND_API_URL` | **Yes** (once Rust API is live) | Server | Base URL of `shalom-api` (e.g., `https://api.shalomtreks.com`) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public | Canonical site URL for SEO, sitemap, OpenGraph |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | Public | Direct WhatsApp link target |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Optional | Public | Public support email display |
| `NEXT_PUBLIC_BOOKINGS_EMAIL` | Optional | Public | Public bookings email display |

*(All PostgreSQL credentials, Redis URL, Argon2id secrets, JWT signing keys, Stripe/PayPlus secrets, Meta WhatsApp secrets, Resend keys, and OpenAI keys live exclusively inside `shalom-api` / `shalom-worker`.)*

---

## 4. Repository Migration Matrix (15 Server Repos → Rust `/v1/*`)

See full request/response contracts in [docs/backend/03-api-contract-and-errors.md](file:///c:/Users/Asus/Desktop/Shalom_Treks/docs/backend/03-api-contract-and-errors.md).

| Frontend Repository | Status Today | Target Rust `/v1/*` Endpoint |
|---|---|---|
| `trip-repository.ts` | **Wired (`api` + `unconfigured` + `prisma`)** | `GET /v1/trips`, `GET /v1/trips/{slug}`, `GET /v1/addons` |
| `destination-repository.ts` | **Wired (`api` + `unconfigured` + `prisma`)** | `GET /v1/destinations`, `GET /v1/destinations/{slug}` |
| `departure-repository.ts` | **Wired (`api` + `unconfigured` + `prisma`)** | `GET /v1/departures` (`no-store`) |
| `pricing-rule-repository.ts` | **Safe (`[]` outside `prisma`)** | Server-authoritative inside `POST /v1/pricing/estimate` |
| `seo-repository.ts` | **Safe fail-open outside `prisma`** | `GET /v1/seo/{route_key}`, `PUT /v1/admin/seo/{route_key}` *(next phase)* |
| `enquiry-repository.ts` | Local SQLite only | `POST /v1/enquiries` |
| `quote-repository.ts` | Local SQLite only | `POST /v1/quotes`, `GET /v1/quotes/{ref}`, `POST /v1/quotes/{ref}/*` |
| `booking-repository.ts` | Local SQLite only | `POST /v1/bookings`, `GET /v1/bookings/{ref}`, `POST /v1/bookings/{ref}/checkout-session` |
| `portal-repository.ts` | Local SQLite only | `POST /v1/portal/lookup` |
| `newsletter-repository.ts` | Local SQLite only | `POST /v1/newsletter/subscriptions` |
| `analytics-repository.ts` | Local SQLite only | `POST /v1/analytics/events`, `GET /v1/admin/reports` |
| `admin-auth-repository.ts` | Local SQLite + `@node-rs/argon2` | `POST /v1/admin/auth/login`, `/refresh`, `/logout`, `/me` |
| `admin-overview-repository.ts` | Local SQLite only | `GET /v1/admin/overview` |
| `customer-repository.ts` | Local SQLite only | `GET /v1/admin/customers` |
| `audit-repository.ts` | Local SQLite only | `GET /v1/admin/audit-logs` |

---

## 5. Final Native-Addon Removal Checklist (Before Cloudflare Workers Production Deploy)

Once the Rust backend (`shalom-api`) implements Phases 0–4 from `docs/backend/phases/`:

1. Replace the remaining 10 local-SQLite repositories with typed calls through `src/lib/api/rust-backend-client.ts` (generated from `openapi/openapi.json` via `openapi-typescript`).
2. Remove local DB & native dependencies from `package.json`:
   - `@prisma/adapter-better-sqlite3`
   - `@prisma/client`
   - `prisma`
   - `better-sqlite3`
   - `@node-rs/argon2`
3. Delete `prisma/`, `src/generated/prisma/`, and `src/server/db/client.ts`.
4. Deploy `shalom-api` + `shalom-worker` (e.g., Fly.io / Railway / Cloud Run / VPS Docker) alongside managed PostgreSQL 16 + Redis 7.
5. Set `BACKEND_API_URL` in **Vercel** and **Cloudflare Workers** and verify `/en`, `/he`, `/en/trips`, `/en/trip-builder`, and `/en/admin/login`.
