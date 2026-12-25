# Phase 0 — Foundation, Cargo Workspace & Local Infrastructure

**Parent Index:** [../README.md](../README.md)  
**Architecture Ref:** [../01-architecture-and-workspace.md](../01-architecture-and-workspace.md)  
**Estimated Focus:** Repository bootstrap, infrastructure dependencies, configuration, observability, and CI baseline.

---

## 1. Objective

Stand up a clean, compiling, containerized Rust workspace (`shalom-api` + `shalom-worker`) connected to local **PostgreSQL 16 + `pgvector`** and **Redis 7**, with strict typed config, structured `tracing`, RFC 9457 error handling, OpenAPI export scaffold, and automated CI checks.

## 2. Scope

### In-Scope
- Cargo workspace root (`Cargo.toml`, `rust-toolchain.toml`, `.env.example`, `docker-compose.yml`, multi-stage `Dockerfile`).
- All 5 workspace crates: `shalom-domain`, `shalom-app`, `shalom-infra`, `shalom-api`, `shalom-worker`.
- PostgreSQL 16 (`pgvector/pgvector:pg16`), Redis 7 (`redis:7-alpine`), and optional MinIO (local S3-compatible object store) in `docker-compose.yml`.
- Initial migration `20260101000001_extensions_and_enums.sql` enabling `pgcrypto`, `citext`, `vector`, and core ENUM types.
- `tracing` structured logger + `X-Request-Id` middleware + CORS allowlist + graceful shutdown (`SIGTERM`/`SIGINT`).
- `GET /healthz` (liveness) and `GET /readyz` (Postgres + Redis readiness check).
- `shalom-api --export-openapi` CLI flag generating `openapi/openapi.json`.
- CI workflow (`cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test`, `sqlx migrate run`).

### Out-of-Scope
- Catalog tables, pricing math, auth, webhooks, workers, or external provider calls (Phases 1–5).

## 3. Prerequisites & Open Decisions
- Confirm repo placement (**monorepo** vs. standalone `shalom-treks-backend` repository — **OPEN DECISION #1**).
- Docker Desktop / Compose installed locally; Rust stable toolchain pinned via `rust-toolchain.toml`.

## 4. Deliverables

| Artifact | Details |
|---|---|
| `Cargo.toml` | `[workspace]` dependencies + strict Clippy lints (`unwrap_used = "warn"`, `float_arithmetic` banned in `shalom-domain`) |
| `crates/shalom-domain/src/money.rs` | `CurrencyCode` (`USD`, `ILS`, `NPR`), `Money { amount_cents: i64, currency }` |
| `crates/shalom-domain/src/error.rs` | `DomainError` enum with `thiserror` |
| `crates/shalom-infra/src/config.rs` | Fail-closed `AppConfig::from_env()` rejecting missing prod secrets or `ALLOW_SANDBOX_PAYMENTS=true` in prod |
| `crates/shalom-infra/src/postgres/pool.rs` | Primary pool (`PgPoolOptions`) + optional read-replica pool |
| `crates/shalom-infra/src/redis/cache.rs` | `deadpool-redis` connection helper |
| `crates/shalom-api/src/error.rs` | `AppError` -> RFC 9457 JSON envelope |
| `crates/shalom-api/src/routes/health.rs` | `/healthz` & `/readyz` |
| `migrations/20260101000001_extensions_and_enums.sql` | Extensions + ENUM DDL from [../02-database-schema-and-caching.md](../02-database-schema-and-caching.md) |

## 5. Verification & Tests
- `docker compose up -d` starts Postgres (`pgvector`), Redis, and MinIO cleanly.
- `sqlx migrate run` succeeds on a clean database and rolls back cleanly in test setup.
- Unit tests for `AppConfig` (verifies startup fails when `JWT_ACCESS_SECRET` < 32 bytes or `ALLOW_SANDBOX_PAYMENTS=true` in `production`).
- Integration test: `GET /healthz` -> `200`, `GET /readyz` -> `200` (and `503` when DB/Redis unavailable).
- `cargo run -p shalom-api -- --export-openapi` produces valid OpenAPI 3.1 JSON.

## 6. Definition of Done
- [ ] Clean build with `cargo clippy --workspace --all-targets -- -D warnings`.
- [ ] `docker build` produces a slim runnable container (<35 MB runtime layer).
- [ ] CI passes on PR with formatting, lints, unit tests, and migration verification.
- [ ] Zero real secrets committed; `.env.example` matches `AppConfig` 1:1.
