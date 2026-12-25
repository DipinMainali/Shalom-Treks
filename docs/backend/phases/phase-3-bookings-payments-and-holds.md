# Phase 3 — Bookings, Seat Holds, Payment Webhooks & Refunds

**Parent Index:** [../README.md](../README.md)  
**Refs:** [../02-database-schema-and-caching.md](../02-database-schema-and-caching.md), [../04-domain-pricing-and-state-machines.md](../04-domain-pricing-and-state-machines.md), [../05-security-auth-and-rbac.md](../05-security-auth-and-rbac.md)  
**Goal:** Implement concurrency-safe booking creation with departure seat holds, hosted payment checkout sessions, replay-safe HMAC-verified webhooks, cancellation seat release, and bounded refund recording.

---

## 1. Objective

Make the financial and inventory core production-grade on PostgreSQL using `SELECT ... FOR UPDATE` row locks, 15-minute `departure_holds`, AES-256-GCM passport encryption, idempotent `payment_webhook_events`, and a strict `PaymentProvider` adapter trait.

## 2. Scope

### In-Scope
- Migration `20260101000005_bookings_payments_refunds.sql` (`bookings`, `payment_records`, `payment_webhook_events`, `refunds`).
- `shalom-infra/src/crypto/pii.rs` (`AES-256-GCM` encrypt/decrypt with key-version header for `passport_details_enc`).
- `shalom-infra/src/crypto/hmac.rs` (constant-time `subtle` signature verifier).
- `PaymentProvider` trait in `shalom-app/src/ports/payments.rs` + `SandboxPaymentAdapter` (blocked when `APP_ENV=production`) + clean extension seam for Stripe / PayPlus / Tranzila.
- Atomic seat-hold allocation (`SELECT ... FOR UPDATE` on `departures`, active holds subtracted).
- `BookingStatus` & `PaymentStatus` state machines + derived `DepartureStatus` updater.
- Endpoints:
  - `POST /v1/bookings` (`quote_token` + `Idempotency-Key`)
  - `POST /v1/bookings/{reference}/checkout-session` (`booking_token` + `Idempotency-Key`)
  - `GET /v1/bookings/{reference}` (masks passport number; returns verified payment & refund state)
  - `POST /v1/webhooks/payments/{provider}` (raw `Bytes` HMAC check + `payment_webhook_events` dedupe + outbox enqueue)
- Background `hold_reaper` task (runs every `30s` inside `shalom-worker`) releasing expired `departure_holds` so live PostgreSQL primary queries for `remaining_seats` (`Cache-Control: no-store`, never cached in Redis) immediately reflect restored capacity.
- Safe cancellation & bounded refund logic (`CHECK (refunded_amount_cents <= paid_amount_cents)`).

### Out-of-Scope
- Live production payment gateway credentials/UI keys (pending **OPEN DECISION #5**).
- Admin booking/refund UI endpoints (Phase 4).

## 3. Prerequisites & Open Decisions
- Phase 2 complete.
- **OPEN DECISION #5:** Production payment provider (`Stripe` vs `PayPlus` vs `Tranzila`).
- **OPEN DECISION #6/#7/#11:** Deposit % (defaults to trip's `deposit_percent`, default `20%`), instant vs. staff-confirmed `booking_mode`, tax/invoice rules.

## 4. Verification & Tests
- **Concurrency Test (Critical):** Spawn 10 parallel tasks attempting to book `2` seats each on a departure with `max_capacity = 3` -> strictly **1 succeeds**, **9 fail with `409 DEPARTURE_FULL`**, `booked_seats + active_holds <= 3`.
- **Webhook Security & Idempotency Tests (`wiremock` + `sqlx::test`):**
  - Invalid or missing HMAC signature -> `401`, DB unchanged.
  - Valid `COMPLETED` webhook with `amount >= deposit_amount_cents` -> transitions booking to `CONFIRMED`, converts hold into `booked_seats`, writes `outbox_events` (`booking.confirmed`).
  - Replaying the exact same webhook `provider_event_id` 3 times -> `200 OK`, `paid_amount_cents` incremented **strictly once**.
  - Valid `FAILED` webhook -> records `FAILED` row, leaves `paid_amount_cents` unchanged.
- **PII Encryption Test:** Confirm raw database `passport_details_enc` column does not contain plaintext passport number; round-trip decrypt succeeds with matching key version.
- **Refund Bounds Test:** Partial refund succeeds; refund exceeding `paid_amount_cents - refunded_amount_cents` fails cleanly.
- **Hold Reaper Test:** Expired hold (`expires_at < now()`) is released and capacity becomes available again.

## 5. Definition of Done
- [ ] Zero double-booking under parallel load tests.
- [ ] Client redirect never marks a booking `CONFIRMED` or payment `COMPLETED`.
- [ ] Production config refuses to boot if `ALLOW_SANDBOX_PAYMENTS=true`.
- [ ] Live `departures` seat counts (`remaining_seats`) remain strictly uncached in Redis (`Cache-Control: no-store` on `/v1/departures` and live `departures[]` on `/v1/trips/{slug}`), reflecting every seat hold, confirm, cancel, and hold expiry immediately from PostgreSQL primary.
