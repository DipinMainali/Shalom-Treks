# 05 — Security, Authentication, RBAC & Compliance

**Document Status:** `TECHNICAL REQUIREMENT` (Role permissions matrix `PROPOSED`, awaiting final client approval)

---

## 1. Admin Authentication & Session Lifecycle

1. **Password Hashing:** `argon2` crate using **Argon2id** (`m=19456, t=2, p=1` minimum OWASP baseline, or stronger tuned for container RAM). Plaintext passwords never logged or stored.
2. **Access Token (JWT, HS256 / EdDSA):**
   - Claims: `sub` (`user_id`), `sid` (`session_id`), `role` (`AdminRole`), `iss`, `aud`, `iat`, `exp`.
   - Short TTL: `10 minutes` (`ACCESS_TOKEN_TTL_SECONDS=600`).
3. **Refresh Token Rotation:**
   - Cryptographically random 32-byte base64url token; only its **SHA-256 hash** is stored in `admin_sessions.refresh_token_hash`.
   - TTL: `7 days` (`REFRESH_TOKEN_TTL_SECONDS=604800`).
   - Every `/v1/admin/auth/refresh` call atomically revokes the old row, inserts a new session row sharing `family_id`, and links `replaced_by_session_id`.
   - **Reuse Detection:** Presenting an already-revoked refresh token immediately revokes **every session in that `family_id`** and writes a high-severity `admin_audit_logs` alert.
4. **Brute-Force Lockout:**
   - Redis counter + `admin_login_attempts` DB table lock out an email/IP pair for `15 minutes` after `5` consecutive failed logins.

---

## 2. Role-Based Access Control (6-Role Matrix)

Enforced on **every** `/v1/admin/*` route via Axum `RequirePermission` extractor (ported directly from `src/server/auth/rbac.ts`). Hiding UI buttons is never treated as authorization.

| Permission | `ADMIN` | `CONTENT_MANAGER` | `PRICING_MANAGER` | `OPERATIONS` | `FINANCE` | `VIEWER` |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| `enquiries:read` | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| `enquiries:write` | ✓ | — | — | ✓ | — | — |
| `quotes:read` | ✓ | — | ✓ | ✓ | ✓ | ✓ |
| `quotes:write` | ✓ | — | ✓ | ✓ | — | — |
| `bookings:read` | ✓ | — | — | ✓ | ✓ | ✓ |
| `bookings:write` | ✓ | — | — | ✓ | — | — |
| `payments:write` | ✓ | — | — | — | ✓ | — |
| `refunds:write` | ✓ | — | — | — | ✓ | — |
| `catalog:read` | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| `catalog:write` | ✓ | ✓ | — | — | — | — |
| `pricing:write` | ✓ | — | ✓ | — | — | — |
| `customers:read` | ✓ | — | — | ✓ | ✓ | ✓ |
| `messages:read` | ✓ | — | — | ✓ | — | ✓ |
| `reports:read` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| `audit:read` | ✓ | — | — | — | ✓ | — |

*(Note: Multi-role assignment & financial override approval thresholds remain `OPEN DECISION`.)*

---

## 3. Guest / Customer Self-Service Access Security

Without forcing customers to register passwords (`OPEN DECISION`), protect private resources safely:
- **Quote & Booking Links:** Return an opaque signed access token (`quote_token` / `booking_token`, HMAC-SHA256 using `PORTAL_TOKEN_SECRET` scoped to `{reference, purpose, exp}`). Guessing a sequential reference (`ST-...` / `BK-...`) alone **never** exposes PII.
- **Guest Portal (`POST /v1/portal/lookup` + `POST /v1/portal/verify`):**
  1. Traveler supplies `reference` (trimmed uppercase `^[A-Z0-9-]+$`) and `email` (trimmed lowercase), protected by dual-key Redis rate limits (`portal-lookup:email:{sha256}` and `portal-lookup:ref:{norm_ref}`, `10 req / 15 min` each).
  2. **Direct Verification Mode (Current MVP, `OPEN DECISION #12`):** Verifies normalized `reference + email` against PostgreSQL. When mismatched or unknown, returns an identical non-enumerating error (`404 NOT_FOUND` / `401 UNAUTHENTICATED` with identical `code` and `detail`). On match, returns `200 OK` sanitized summary strictly omitting `passport_details`, `emergency_contact`, `rejection_reason`, `special_requests`, and internal `notes`.
  3. **OTP Mode (When email/OTP provider enabled per `OPEN DECISION #12`):** Always returns generic `202 Accepted` (prevents enumeration!). If match exists, generates a 6-digit CSPRNG OTP, stores its **hash** in Redis (`10 min` TTL, max 5 attempts), and enqueues email via `outbox_events`; `/v1/portal/verify` then exchanges the OTP for a short-lived `30 min` portal JWT scoped exclusively to that `customer_id` / `reference`.

---

## 4. Webhook Cryptographic Verification

- Read the **exact raw request body bytes** (`axum::body::Bytes`) **before** JSON parsing.
- Compute HMAC-SHA256 using provider secret (`PAYMENT_WEBHOOK_SECRET`, `WHATSAPP_APP_SECRET`).
- Compare using **constant-time equality** (`subtle::ConstantTimeEq`) to defeat timing attacks.
- Reject missing/invalid signatures with `401 Unauthorized` and log metadata only (never log secrets or raw card/PII payloads).
- Insert `(provider, provider_event_id)` into `payment_webhook_events` **inside the same DB transaction** as the payment/booking update (`ON CONFLICT DO NOTHING`) for guaranteed idempotent replay safety.

---

## 5. CORS, CSRF & Separate Frontend Cookie Architecture

- **Recommended Admin Pattern:** The Next.js frontend acts as a thin BFF cookie proxy for `/api/admin/*`, forwarding tokens from **HttpOnly, Secure, SameSite=Lax** cookies to `shalom-api` via `Authorization: Bearer <token>`. No admin JWT ever lives in `localStorage`.
- **Direct Browser Calls:** `ALLOWED_CORS_ORIGINS` is a strict explicit allowlist (never `*` with credentials!).
- **CSRF Defense:** Enforce `Origin` / `Referer` validation on cookie-authenticated mutation routes.

---

## 6. Mandatory Audit Logging & PII Redaction

- **Audit Trail (`admin_audit_logs`):** Record every staff mutation (`actor_user_id`, `actor_email`, `actor_role`, `action`, `entity_type`, `entity_id`, `metadata JSONB`, `request_id`, `created_at`). Table is **append-only** (no `UPDATE`/`DELETE` endpoints).
- **Tracing Redaction:** Custom `tracing` field policy prohibits logging `password`, `authorization`, `cookie`, `passport_number`, `emergency_contact`, `card_*`, or `access_token`.
- **Field Encryption:** Passports stored strictly as `AES-256-GCM` ciphertext (`BYTEA`) with key-version header.

---

## 7. OWASP API Security Top 10 Checklist

- [ ] **API1 BOLA:** Every quote/booking/portal endpoint verifies ownership token or RBAC permission.
- [ ] **API2 Broken Auth:** Argon2id, short JWT TTL, refresh rotation + reuse family revocation, login lockout.
- [ ] **API3 BOPLA:** Explicit DTO structs (`serde(deny_unknown_fields)` on mutation inputs); never deserialize directly into DB rows.
- [ ] **API4 Unrestricted Consumption:** Redis distributed rate limiting, request body size cap (`1 MB`, `2 MB` webhooks), pagination cap (`max 100`), outbound HTTP timeouts (`10s`).
- [ ] **API5 BFLA:** Compile-time typed `RequirePermission` extractor on every admin route.
- [ ] **API6 Sensitive Business Flows:** Idempotency keys, server-side price recalculation, seat holds prevent scalping/double-booking.
- [ ] **API7 SSRF:** Outbound HTTP clients only call configured provider base URLs; never fetch user-supplied URLs.
- [ ] **API8 Misconfiguration:** Fail-closed startup config; `ALLOW_SANDBOX_PAYMENTS=true` forbidden when `APP_ENV=production`; Swagger UI disabled in production.
- [ ] **API9 Improper Inventory:** Versioned `/v1/*` routes documented in checked-in `openapi.json`.
- [ ] **API10 Unsafe API Consumption:** Strict response schemas, timeouts, retry limits, and prompt-injection isolation for LLM calls.
