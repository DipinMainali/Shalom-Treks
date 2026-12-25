# Phase 4 — Admin Auth, 6-Role RBAC, Operations API & Guest Portal

**Parent Index:** [../README.md](../README.md)  
**Refs:** [../05-security-auth-and-rbac.md](../05-security-auth-and-rbac.md), [../03-api-contract-and-errors.md](../03-api-contract-and-errors.md)  
**Goal:** Deliver hardened staff authentication with rotating refresh tokens, compile-time enforced 6-role RBAC across all `/v1/admin/*` endpoints, append-only audit logging, and passwordless OTP lookup for the guest self-service portal.

---

## 1. Objective

Empower operations, content, pricing, and finance staff to run the entire business through authenticated, audited `/v1/admin/*` endpoints while keeping zero admin secrets or business logic inside the separate frontend.

## 2. Scope

### In-Scope
- Migration `20260101000006_auth_rbac_audit.sql` (`admin_users`, `admin_sessions` with `family_id`, `admin_login_attempts`, `admin_audit_logs`).
- CLI command to bootstrap an admin account safely (`cargo run -p shalom-infra --bin create-admin -- --email ... --role ADMIN`) — zero hardcoded default passwords!
- Crypto module (`shalom-infra/src/crypto/`):
  - `password.rs`: Argon2id hashing & verification.
  - `tokens.rs`: HS256/EdDSA short-lived access JWT (`10 min`) + SHA-256 hashed rotating refresh tokens (`7d`).
- Brute-force lockout (`admin:lockout:{email_hash}` in Redis + `admin_login_attempts`).
- Reuse detection: presenting a revoked refresh token revokes the entire `family_id` and records an audit alert.
- `AdminAccessClaims` and `RequirePermission` Axum extractors enforcing the full 6-role matrix (`ADMIN`, `CONTENT_MANAGER`, `PRICING_MANAGER`, `OPERATIONS`, `FINANCE`, `VIEWER`).
- All `/v1/admin/*` routes:
  - Auth: `login`, `refresh` (clears session cookies & `st_admin_session_hint` on `401`), `logout`, `me`
  - Unified Overview: `GET /v1/admin/overview` — per-permission partial payload (`enquiries`, `quotes`, `bookings`, `catalog`, `reports`, `audit` populated **only** when caller holds the corresponding `*:read` permission, otherwise `null` without executing unauthorized queries)
  - Enquiries: list/filter, status update, issue formal quote from enquiry
  - Quotes: list/filter, `POST /quotes/{ref}/revise` (marks prior `SUPERSEDED`, inserts `v+1`!)
  - Bookings: list/filter, manual payment recording (`BANK_TRANSFER`/`CASH_OFFICE`), cancel (releases seats), bounded refunds
  - Catalog: CRUD for destinations, trips (publish/unpublish), itinerary days, departures, add-ons (bumps `catalog:version` + optional Next.js revalidation webhook; live departures remain uncached)
  - Pricing rules: CRUD + active toggle (`DEL pricing:rules:active`)
  - Customers CRM: bounded paginated search (`limit` default `200`, max `500`) & aggregate paid/outstanding totals
  - Audit logs: paginated read (`audit:read`)
- Guest Self-Service Portal auth & lookup:
  - `POST /v1/portal/lookup` (normalizes `reference` trimmed+uppercase & `email` trimmed+lowercase; dual-key Redis rate limit on `portal-lookup:email:{sha256}` and `portal-lookup:ref:{norm_ref}`; returns non-enumerating error on mismatch/missing or `202 Accepted` OTP dispatch per **OPEN DECISION #12**; strictly redacts `passport_details`, `emergency_contact`, `rejection_reason`, `special_requests`, and internal `notes`)
  - `POST /v1/portal/verify` (returns `30 min` scoped `portal_token` when OTP flow is active)

### Out-of-Scope
- Staff SSO/OIDC integration and multi-role assignment (**OPEN DECISION #16**).
- Live frontend cookie-proxy routes (documented for separate frontend BFF integration in Doc 05).

## 3. Prerequisites & Open Decisions
- Phase 3 complete.
- **OPEN DECISION #12:** Confirm guest OTP flow vs. persistent customer accounts.
- **OPEN DECISION #16:** Confirm final 6-role permission assignments & refund/override approval thresholds.

## 4. Verification & Tests
- **RBAC Matrix Test:** Automated test iterating every admin endpoint against every role — e.g.:
  - `FINANCE` can record refunds (`200`), cannot edit trips (`403`).
  - `CONTENT_MANAGER` can update trips (`200`), cannot record refunds (`403`).
  - `VIEWER` can read reports (`200`), cannot mutate anything (`403`).
  - Unauthenticated requests always return `401`.
- **Unified Overview Per-Permission Test:** `GET /v1/admin/overview` for `FINANCE` returns `quotes`, `bookings`, `reports`, `audit` while `enquiries` and `catalog` are `null`; `CONTENT_MANAGER` receives `catalog`, `enquiries`, `reports` while `quotes`, `bookings`, `audit` are `null`.
- **Auth Rotation, Reuse & `401` Cookie Cleanup Test:** Refresh token works once, revokes old row, rotates cleanly; replaying old/invalid token returns `401`, revokes `family_id`, and clears auth cookies + `st_admin_session_hint`.
- **Portal Lookup Redaction & Dual-Key Rate Limit Test:** `POST /v1/portal/lookup` returns identical non-enumerating errors for unknown reference vs. mismatched email, omits `passport_details`/`emergency_contact`/`rejection_reason`/`notes` on match, and enforces both `portal-lookup:email:*` and `portal-lookup:ref:*` `429` limits.
- **Bounded CRM Test:** `GET /v1/admin/customers?limit=9999` clamps `LIMIT` to `<= 500` (default `200`).
- **Lockout Test:** 5 consecutive bad passwords trigger `429 RATE_LIMITED` lockout for 15 minutes.
- **Audit Log Test:** Every admin mutation writes an immutable row in `admin_audit_logs` capturing `actor_email`, `actor_role`, `action`, `entity_type`, `entity_id`, `request_id`.
- **Cache Invalidation Test:** Updating a trip via `PATCH /v1/admin/trips/{id}` bumps `catalog:version` so the next public `GET /v1/trips/{slug}` returns fresh content immediately.
- **Quote Revision Test:** `POST /v1/admin/quotes/{ref}/revise` marks v1 `SUPERSEDED` and creates v2 preserving v1's original totals untouched.

## 5. Definition of Done
- [ ] Zero hardcoded passwords or seeded production admin credentials.
- [ ] Every `/v1/admin/*` mutation requires `RequirePermission` AND emits an `admin_audit_logs` row.
- [ ] Portal lookup prevents email/reference enumeration (constant response status & shape).
- [ ] OpenAPI spec updated with complete admin and portal schemas.
