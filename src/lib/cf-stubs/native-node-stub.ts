/**
 * Cloudflare Workers runtime guard for legacy Node-only native C++ addons
 * (`@node-rs/argon2`, `@prisma/adapter-better-sqlite3`, `better-sqlite3`).
 *
 * Production database access and admin authentication belong in the separate
 * Rust + PostgreSQL backend (`BACKEND_API_URL`). See `docs/frontend-rust-architecture.md`.
 */

function nativeUnavailable(feature: string): never {
  throw new Error(
    `${feature} is unavailable on Cloudflare Workers because native Node addons cannot run in V8 isolates. Configure BACKEND_API_URL to use the separate Rust + PostgreSQL backend.`,
  );
}

export async function hash(): Promise<string> {
  nativeUnavailable("Local Argon2 password hashing");
}

export async function verify(): Promise<boolean> {
  nativeUnavailable("Local Argon2 password verification");
}

export class PrismaBetterSqlite3 {
  constructor() {
    nativeUnavailable("Local SQLite (better-sqlite3)");
  }
}

export default { hash, verify, PrismaBetterSqlite3 };
