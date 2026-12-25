# Phase 2 — Authoritative Pricing Engine, Enquiries & Versioned Quotations

**Parent Index:** [../README.md](../README.md)  
**Refs:** [../04-domain-pricing-and-state-machines.md](../04-domain-pricing-and-state-machines.md), [../03-api-contract-and-errors.md](../03-api-contract-and-errors.md)  
**Goal:** Port Shalom Treks' authoritative minor-unit pricing engine into pure Rust (`shalom-domain`), persist pricing rules, capture enquiries/newsletter opt-ins, and issue immutable versioned quotations.

---

## 1. Objective

Deliver the exact financial calculation core of Shalom Treks with property-based test guarantees (`proptest`), server-side price recalculation, `Enquiry` intake, and immutable `Quote` snapshots (`pricing_snapshot JSONB` + `rule_version`) with customer accept / request-changes / reject transitions.

## 2. Scope

### In-Scope
- Migrations:
  - `20260101000003_pricing_and_fx.sql` (`pricing_rules`, `fx_rate_snapshots`)
  - `20260101000004_customers_enquiries_quotes.sql` (`customers`, `enquiries`, `quotes`, `quote_line_items`, `newsletter_subscriptions`)
- Pure Rust `shalom-domain/src/pricing/` module:
  - Integer `i64` minor-unit math + `rust_decimal` percentage/rounding (`MidpointAwayFromZero`).
  - `GROUP_DISCOUNT`, `SEASONAL_SURCHARGE`, `LOCAL_DISCOUNT`, `PROMO_CODE`.
  - Non-stacking highest-discount precedence + `stackable = true` support.
  - Add-on deduplication & `incompatible_with_slug` rejection.
  - Departure `price_override_cents` handling & effective duration guards.
- Pure Rust state machines: `EnquiryStatus`, `QuoteStatus`.
- Signed guest `quote_token` (HMAC-SHA256 via `PORTAL_TOKEN_SECRET`) so quote references cannot be enumerated.
- Redis cache for active `pricing_rules` (`pricing:rules:active`, TTL `3600s`, explicitly deleted via `DEL pricing:rules:active` on any `/v1/admin/pricing-rules/*` create/update/toggle/delete mutation).
- REST endpoints:
  - `POST /v1/pricing/estimate`
  - `POST /v1/enquiries`, `POST /v1/newsletter/subscribe`
  - `POST /v1/quotes` (`Idempotency-Key` supported; recomputes price server-side!)
  - `GET /v1/quotes/{reference}` (requires `quote_token` or staff auth)
  - `POST /v1/quotes/{reference}/accept`, `/request-changes`, `/reject`
- Outbox event writes inside transactions (`enquiry.submitted`, `quote.issued`) — dispatched once Phase 5 worker is running.

### Out-of-Scope
- FX live API polling (placeholder table `fx_rate_snapshots` created, unused until **OPEN DECISION #3/#4** resolved).
- Typst PDF rendering (Phase 5).
- Booking conversion / payment collection (Phase 3).

## 3. Prerequisites & Open Decisions
- Phase 1 complete.
- Configurable defaults used until client confirms:
  - **OPEN DECISION #3/#4:** USD authoritative minor units; no fabricated ILS/NPR FX rates.
  - **OPEN DECISION #6:** Quote validity default `14 days` (`DEFAULT_QUOTE_VALIDITY_DAYS`).
  - **OPEN DECISION #9/#10:** Non-stacking highest-discount precedence; `PER_DAY` add-ons multiply by `effective_duration * travelers_count`.

## 4. Verification & Tests
- **Unit & Property-Based Tests (`proptest` in `shalom-domain`):**
  - `net_total_cents >= 0` for any valid input combination.
  - Seasonal surcharge inclusive date boundaries (day before, start day, end day, day after).
  - Non-stacking discount picks exact highest monetary discount (never stacks promos with group/local).
  - Duplicate add-on slugs billed once; incompatible pair returns `ADDON_INCOMPATIBLE`.
  - Parity test vectors matching existing Vitest suites (`pricing.test.ts` & `pricing-rules.test.ts`).
- **Integration Tests (`sqlx::test`):**
  - Client sends tampered price in `POST /v1/quotes` -> backend ignores client price and persists server-calculated total.
  - Duplicate `Idempotency-Key` returns same quote reference without duplicate row.
  - Accessing `GET /v1/quotes/{ref}` without valid `quote_token` returns `401`.
  - Accepting an `EXPIRED` or `SUPERSEDED` quote returns `422`/`409`.

## 5. Definition of Done
- [ ] Zero floating-point arithmetic anywhere in `shalom-domain`.
- [ ] All parity test vectors and `proptest` invariants pass.
- [ ] `pricing_snapshot JSONB` captures full input, output, applied rules, and `rule_version`.
- [ ] OpenAPI spec updated with quote/enquiry/estimate endpoints.
