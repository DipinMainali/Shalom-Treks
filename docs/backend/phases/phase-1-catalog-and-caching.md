# Phase 1 — Catalog Schema, Seed CLI & Redis-Cached Public API

**Parent Index:** [../README.md](../README.md)  
**Refs:** [../02-database-schema-and-caching.md](../02-database-schema-and-caching.md), [../03-api-contract-and-errors.md](../03-api-contract-and-errors.md)  
**Goal:** Replace read-only public catalog dependencies with high-speed, Redis-cached Rust endpoints serving localized (`en`/`he`) destinations, trips, itineraries, add-ons, and upcoming departures.

---

## 1. Objective

Implement the complete relational catalog schema in PostgreSQL 16, port the synthetic development seed data from `prisma/seed.ts`, and expose fast, filterable, ETag-enabled public `GET /v1/*` endpoints backed by versioned Redis caching.

## 2. Scope

### In-Scope
- Migration `20260101000002_catalog_and_departures.sql` (`destinations`, `trip_categories`, `trips`, `itinerary_days`, `trip_addons`, `departures`, `departure_holds`, `guides_articles`, `system_settings`).
- Synthetic seed CLI (`cargo run -p shalom-infra --bin seed` or `scripts/seed.sh`) loading idempotent regions, categories, 4+ treks, itineraries, add-ons, bilingual EN/HE travel guides + FAQ entries, and upcoming departures.
- Repository implementations in `shalom-infra/src/postgres/catalog_repo.rs`, `guides_repo.rs`, & `departure_repo.rs`.
- Versioned Redis cache layer for static catalog & guides (`catalog:version`, `catalog:v{v}:*`, `guides:version`, `guides:v{g}:{locale}`) — keeping live `departures` seat counts **strictly uncached**.
- Distributed Redis sliding-window rate limiter middleware (`rl:*`).
- Public endpoints:
  - `GET /v1/destinations`, `GET /v1/destinations/{slug}`
  - `GET /v1/trips` (filters: `destination`, `category`, `difficulty`, `duration`, `season`, `booking_mode`, `featured`, `q`)
  - `GET /v1/trips/{slug}` (static itinerary & active add-ons cached in Redis; upcoming `departures` & `seats_remaining` queried live from PostgreSQL primary)
  - `GET /v1/departures` (uncached live departures: filters `trip_slug`, `from`, `to`, `status`, `limit`)
  - `GET /v1/addons` (filters: `category`, `trip_slug`, exposes `incompatible_with_slug`)
  - `GET /v1/public/guides` (`?locale=en|he`, anchored sections `regions`, `permits`, `altitude`, `packing`, `kosher` + `faq` items)
- `ETag` + `If-None-Match` (`304 Not Modified`) and `Cache-Control` response headers (`public, max-age=300` for static catalog/guides; `no-store` for live departures).

### Out-of-Scope
- Admin catalog CRUD mutations (Phase 4 — note: cache-bump helper is implemented now for reuse).
- Pricing calculations or quote persistence (Phase 2).

## 3. Prerequisites & Open Decisions
- Phase 0 complete and verified.
- Default locale fallback behavior remains `en` unless `?locale=he` is passed (**OPEN DECISION #2**).

## 4. Data & Cache Operations
- Public reads filter strictly to `is_published = true` (trips, guides) and `is_active = true` (add-ons).
- `departures` query computes `seats_remaining = GREATEST(0, max_capacity - booked_seats - active_holds)` dynamically via live PostgreSQL primary query (**never cached in Redis** so seat inventory never lags behind bookings/cancellations).
- Cache TTLs: static catalog (`trips`, `destinations`, `addons`, `search-options`) & localized `guides` `3600s` (invalidated immediately via `INCR catalog:version` / `INCR guides:version`). Cache misses gracefully fall back to PostgreSQL primary; transient Redis outage degrades gracefully without failing catalog `GET` requests (circuit-breaker log warning).

## 5. Verification & Tests
- `sqlx::test` repository tests verifying:
  - Unpublished trips are never returned by public endpoints.
  - Inactive add-ons and `CANCELLED` departures are excluded.
  - Multi-facet filtering (`destination` + `difficulty` + `duration`) returns exact matches.
  - `seats_remaining` accurately subtracts unexpired `departure_holds`.
- Redis cache test: first request populates `catalog:v{v}:*`, incrementing `catalog:version` invalidates subsequent reads cleanly.
- Rate-limiter test: exceeding `120 req/min` returns `429 RATE_LIMITED` with `Retry-After`.
- OpenAPI spec regenerated and validated.

## 6. Definition of Done
- [ ] Idempotent seed runs repeatedly without duplicate rows.
- [ ] All 7 public catalog & guides endpoints documented in `openapi/openapi.json` with EN/HE DTOs, and live departures verified uncached.
- [ ] Cache hit/miss & Redis-down fallback tested and passing.
- [ ] Separate frontend can read catalog from `http://localhost:8080/v1/*` with zero DB dependency.
