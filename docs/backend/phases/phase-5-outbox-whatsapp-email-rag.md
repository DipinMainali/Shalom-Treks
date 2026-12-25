# Phase 5 — Outbox Worker, WhatsApp, Email, Typst PDFs & Hybrid EN/HE RAG

**Parent Index:** [../README.md](../README.md)  
**Refs:** [../06-integrations-workers-and-rag.md](../06-integrations-workers-and-rag.md), [../02-database-schema-and-caching.md](../02-database-schema-and-caching.md)  
**Goal:** Bring `shalom-worker` online with ACID transactional outbox dispatch, Meta WhatsApp Cloud API, localized EN/HE email, Typst RTL PDF generation, and hybrid `pgvector` + FTS RAG chat.

---

## 1. Objective

Decouple all slow or failure-prone external integrations from synchronous checkout latency using `outbox_events` (`SKIP LOCKED`), while guaranteeing real consent checks, idempotency, honest audit-mode fallbacks when keys are unset, and strictly grounded EN/HE AI answers.

## 2. Scope

### In-Scope
- Migration `20260101000007_outbox_messaging_consents.sql` (`outbox_events`, `whatsapp_message_logs`, `traveler_consents`).
- Migration `20260101000008_rag_and_analytics.sql` (`knowledge_chunks` with `vector(1536)` HNSW + `tsv` GIN index; `analytics_events` table prepared for Phase 6).
- `shalom-worker` supervised async loops:
  - `outbox_poller` (`FOR UPDATE SKIP LOCKED`, exponential backoff + jitter, max 8 attempts, dead-letter metrics)
  - `quote_expirer` (every `5m`: marks overdue `ISSUED` quotes `EXPIRED`)
  - `rag_indexer` (event-driven on `rag.reindex_trip` / `rag.reindex_policy` / `rag.reindex_guides`, indexing published `trips`, `itinerary_days`, `trip_addons`, and bilingual EN/HE `guides_articles` sections — `regions`, `permits`, `altitude`, `packing`, `kosher`, `faq` — into `knowledge_chunks` with anchored canonical paths `/guides#regions`, `/guides#permits`, `/guides#altitude`, `/guides#packing`, `/guides#kosher`, `/guides#faq`)
  - `reminders` (hourly idempotent departure/quote reminders — gated behind config flags until copy/timing confirmed)
- Adapters in `shalom-infra`:
  - `WhatsAppProvider`: Meta Cloud API adapter + `AuditModeWhatsAppAdapter` (never fakes external delivery!)
  - `GET/POST /v1/webhooks/whatsapp`: `hub.verify_token` challenge, HMAC `X-Hub-Signature-256`, delivery status updates, `STOP`/opt-out handling into `traveler_consents`
  - `EmailProvider`: Resend/SES adapter + RTL Hebrew & LTR English transactional HTML templates + `AuditModeEmailAdapter`
  - `PdfRenderer`: Typst renderer generating official Quotation PDFs & Payment Receipts, archived in S3/R2 (`quotes/{ref}/v{v}.pdf`)
- Hybrid EN/HE RAG (`POST /v1/chat/messages`):
  - Parallel `pgvector` cosine search + PostgreSQL `'simple'` `tsvector` match fused via RRF
  - Live published DB overlay (exact USD base price + real upcoming open seats)
  - Low-confidence handover gate (`suggest_handover: true`)
  - Untrusted-data prompt-injection isolation + deterministic grounded fallback when `LLM_API_KEY` is unset
- Admin endpoint `GET /v1/admin/messages/whatsapp` (`messages:read`).

### Out-of-Scope
- Full two-way live-agent WhatsApp inbox inside admin (**OPEN DECISION #14**).
- Letting AI chat mutate bookings or issue refunds (**OPEN DECISION #13**).

## 3. Prerequisites & Open Decisions
- Phase 4 complete.
- **OPEN DECISION #13:** Choose LLM & embedding provider, region, retention window.
- **OPEN DECISION #14:** Confirm Meta WhatsApp templates, triggers, quiet hours, and opt-out copy.
- Optional live API keys for staging integration testing (`WHATSAPP_*`, `RESEND_API_KEY`, `LLM_API_KEY`, `STORAGE_*`).

## 4. Verification & Tests
- **Outbox Concurrency Test:** Run 2 worker pollers simultaneously against 20 pending `outbox_events` -> each event processed **strictly once** (`SKIP LOCKED`).
- **Retry & Backoff Test:** Simulated HTTP `503` via `wiremock` increments `attempts`, schedules exponential `next_run_at`, and leaves core booking intact.
- **WhatsApp Consent & Webhook Test:**
  - Opted-out contact (`consented = false`) skips non-critical trigger and records skip reason.
  - Inbound `STOP` webhook records opt-out row in `traveler_consents`.
  - Invalid `X-Hub-Signature-256` returns `401`.
  - Missing credentials invoke `AuditModeWhatsAppAdapter` with `status = 'SENT_MOCK'`.
- **PDF Test:** Render both English (`LTR`) and Hebrew (`RTL`) quotations via Typst -> verify valid `%PDF-` bytes, non-empty size, cached in MinIO/R2.
- **Hybrid RAG Golden Eval (`tests/rag_eval.json`):**
  - Verifies Annapurna/EBC/Poon Hill citations and `/guides#permits` / `/guides#altitude` / `/guides#packing` / `/guides#faq` citations in EN & HE.
  - Verifies `20% deposit` policy and Hebrew kosher/`חב״ד` (`/guides#kosher`) response.
  - Verifies adversarial prompt-injection inside a mock chunk does NOT alter output or invent prices.
  - Verifies out-of-scope query triggers `suggest_handover: true`.

## 5. Definition of Done
- [ ] Zero external provider calls execute inside open DB transactions.
- [ ] Missing provider keys gracefully run in honest `AUDIT_MODE` / deterministic fallback.
- [ ] Dead-letter metric fires when `attempts >= max_attempts`.
- [ ] Both EN and HE PDFs & RAG golden eval pass 100%.
