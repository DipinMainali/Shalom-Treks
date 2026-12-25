# Phase 6 — Analytics, Reporting, Load/Security Hardening & Launch Cutover

**Parent Index:** [../README.md](../README.md)  
**Refs:** [../02-database-schema-and-caching.md](../02-database-schema-and-caching.md), [../03-api-contract-and-errors.md](../03-api-contract-and-errors.md), [../05-security-auth-and-rbac.md](../05-security-auth-and-rbac.md)  
**Goal:** Complete privacy-safe funnel analytics and operational/financial reporting, run load & security verification, establish backup/DR runbooks, and cut the separate frontend cleanly over to the Rust backend.

---

## 1. Objective

Turn the Rust backend into an observable, load-tested, backup-verified production service ready to replace the legacy SQLite/Next.js server layer cleanly with zero downtime or data loss.

## 2. Scope

### In-Scope
- Analytics ingestion (`POST /v1/analytics/events`):
  - Strict Zod/Serde allowlist of event types (`PAGE_VIEW`, `TRIP_VIEW`, `SEARCH`, `SEARCH_NO_RESULTS`, `BUILDER_STEP`, `ENQUIRY_SUBMITTED`, `QUOTE_REQUESTED`, `QUOTE_ACCEPTED`, `BOOKING_CONFIRMED`, `PAYMENT_FAILED`).
  - Rejects/strips raw email, phone, passport, or card fields.
  - Honors consent flag passed from frontend (**OPEN DECISION #15**).
- Reporting endpoints (routed to `DATABASE_READ_URL` replica when configured, `reports:read`, executing SQL `SUM`/`COUNT` aggregates directly in PostgreSQL rather than loading full tables into memory):
  - `GET /v1/admin/reports/funnel?range=7d|30d|all` (5-stage conversion funnel)
  - `GET /v1/admin/reports/financials?range=...` (minor-unit quoted, booked, collected, outstanding excluding cancelled, refunded totals grouped by currency via SQL `COUNT(*)` / `COALESCE(SUM(...), 0)`)
  - `GET /v1/admin/reports/trips?range=...` (views, quotes, confirmed bookings, revenue per route)
  - `GET /v1/admin/reports/addons?range=...` (demand count & revenue per add-on)
  - Bounded CRM stats (`GET /v1/admin/customers` clamped `LIMIT <= 200..500`) and single-query admin overview (`GET /v1/admin/overview`).
  - Optional CSV export streaming endpoint (server-generated with formula-injection neutralization prefixing `'`).
- Observability stack:
  - OpenTelemetry OTLP traces (`shalom-api` -> `shalom-worker` -> PostgreSQL).
  - Prometheus metrics (`:9090/metrics`): request latency histograms, error rates, Redis hit/miss ratio (for static `catalog`/`guides`/`pricing-rules`), live `departures` query latency, active seat holds, `outbox_pending_count`, `outbox_dead_letter_total`, webhook failure counters.
  - Alerting rules (dead-letter > 0, webhook 401 spike, `/readyz` failing, high `p99` checkout latency, pool saturation).
- One-shot migration script importing existing SQLite (`prisma/dev.db`) data into PostgreSQL 16 (dry-run + row-count + financial-sum reconciliation report).
- Performance & load testing (`k6` or `oha`):
  - Cached catalog `GET /v1/trips` & `GET /v1/public/guides`
  - Uncached live departures `GET /v1/departures` under read + booking concurrency
  - Concurrent `POST /v1/pricing/estimate` & dual-key `POST /v1/portal/lookup`
  - Contended departure checkout bursts verifying zero overbooking
- Security & launch checklist:
  - `cargo audit` & `cargo deny` dependency license/vulnerability scan.
  - Verify `ALLOW_SANDBOX_PAYMENTS=false`, Swagger disabled in prod, strict CORS origins, TLS/HTTPS termination.
  - Automated daily PostgreSQL backup + PITR **restore drill** tested in staging (untested backups do not count!).

### Out-of-Scope
- External BI / warehouse pipelines (ClickHouse / Iceberg) unless event scale warrants it post-launch.
- Automated scheduled email reports until approved (**OPEN DECISION #15**).

## 3. Cutover Runbook (Legacy Next.js SQLite -> Standalone Rust Backend)
1. **Shadow Read Check:** Deploy Rust API + PostgreSQL in staging, import SQLite snapshot, compare catalog, pricing, and report outputs against legacy app.
2. **Contract Verification:** Regenerate frontend TypeScript types from `openapi/openapi.json`; ensure frontend builds with zero direct `prisma` imports.
3. **Freeze & Final Data Sync:** Brief write-maintenance window; run final SQLite -> PostgreSQL import and verify exact row counts + total cents paid/quoted/outstanding.
4. **Switch Frontend Base URL:** Point separate frontend (`PUBLIC_API_BASE_URL` / BFF upstream) to `shalom-api`. Keep read-only backup of SQLite file for 30 days.
5. **Smoke Tests:** Verify `/en`, `/he`, `/v1/trips`, quote creation, sandbox/live payment webhook, WhatsApp audit log, and admin RBAC login/logout.
6. **Rollback Plan:** Preserve previous frontend deployment + database snapshot until 72h clean production telemetry.

## 4. Verification & Tests
- Analytics test: payload containing PII keys (`email`, `passport`) is rejected with `400 VALIDATION_ERROR`.
- Report reconciliation test: sum of `bookings.paid_amount_cents` equals `financials.total_revenue_paid_cents` across `USD` records with zero rounding drift.
- CSV export safety test: customer/trip strings starting with `=`, `+`, `-`, `@` are neutralized against spreadsheet formula injection.
- `k6` load test artifact committed with measured `p50`/`p95`/`p99` and zero failed invariants (never fabricate target numbers without measuring!).
- Backup restore drill executed and timed in staging.

## 5. Definition of Done
- [ ] Zero `cargo audit` high/critical vulnerabilities (or documented waivers).
- [ ] Prometheus metrics + alerts wired and verified in staging.
- [ ] SQLite -> PostgreSQL migration reconciliation passes with 0 cent discrepancy.
- [ ] Backup restore drill completed and documented.
- [ ] OpenAPI 3.1 contract frozen & published to the separate frontend repository.
