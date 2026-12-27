/**
 * Edge- and serverless-safe HTTP client for the separate Shalom Treks Rust API
 * (`shalom-api`, documented in `docs/backend/03-api-contract-and-errors.md` and
 * exercised by `shalom-treks-api.postman_collection.json`).
 *
 * Uses standard Web `fetch` only — zero Prisma, zero SQLite, zero native addons.
 */

export type CatalogDataSource = "api" | "prisma" | "unconfigured";

export interface RustApiProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  code?: string;
  detail?: string;
  error?: string;
  request_id?: string;
  errors?: Array<{ field?: string; message?: string }>;
}

export class RustApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly requestId?: string;
  readonly details?: RustApiProblemDetails;

  constructor(
    message: string,
    status: number,
    code = "BACKEND_ERROR",
    details?: RustApiProblemDetails,
  ) {
    super(message);
    this.name = "RustApiError";
    this.status = status;
    this.code = code;
    this.requestId = details?.request_id;
    this.details = details;
  }
}

export function getBackendApiBaseUrl(): string | null {
  const raw = process.env.BACKEND_API_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/+$/, "");
}

export function isBackendApiEnabled(): boolean {
  return Boolean(getBackendApiBaseUrl());
}

/**
 * Explicit runtime data-source selection:
 * 1. `api`          — `BACKEND_API_URL` configured (Vercel / Cloudflare Workers target)
 * 2. `prisma`       — Local SQLite `DATABASE_URL=file:...` (local dev & integration tests only)
 * 3. `unconfigured` — Neither configured (fails open cleanly with honest empty states)
 */
export function getCatalogDataSource(): CatalogDataSource {
  if (isBackendApiEnabled()) {
    return "api";
  }
  const dbUrl = process.env.DATABASE_URL?.trim();
  if (dbUrl && dbUrl.startsWith("file:")) {
    return "prisma";
  }
  return "unconfigured";
}

export interface RustFetchOptions extends Omit<RequestInit, "headers"> {
  headers?: Record<string, string>;
  locale?: "en" | "he";
  timeoutMs?: number;
  revalidate?: number | false;
  tags?: string[];
  serviceToken?: string;
  accessToken?: string;
  idempotencyKey?: string;
  quoteToken?: string;
  bookingToken?: string;
}

export async function rustApiFetchRaw(
  path: string,
  options: RustFetchOptions = {},
): Promise<Response> {
  const baseUrl = getBackendApiBaseUrl();
  if (!baseUrl) {
    throw new RustApiError(
      "BACKEND_API_URL is not configured for this environment.",
      503,
      "BACKEND_UNCONFIGURED",
    );
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;
  const requestId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `req-${Date.now()}`;

  const bearer = options.accessToken ?? options.serviceToken;

  const headers: Record<string, string> = {
    Accept: "application/json",
    "X-Request-Id": requestId,
    ...(options.locale ? { "Accept-Language": options.locale } : {}),
    ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
    ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
    ...(options.idempotencyKey
      ? { "Idempotency-Key": options.idempotencyKey }
      : {}),
    ...(options.quoteToken ? { "X-Quote-Token": options.quoteToken } : {}),
    ...(options.bookingToken ? { "X-Booking-Token": options.bookingToken } : {}),
    ...(options.headers ?? {}),
  };

  const timeoutMs = options.timeoutMs ?? 8000;
  const signal =
    options.signal ??
    (typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
      ? AbortSignal.timeout(timeoutMs)
      : undefined);

  const nextInit =
    options.revalidate !== undefined || options.tags !== undefined
      ? {
          next: {
            ...(options.revalidate !== undefined
              ? { revalidate: options.revalidate }
              : {}),
            ...(options.tags !== undefined ? { tags: options.tags } : {}),
          },
        }
      : {};

  const {
    locale: _locale,
    timeoutMs: _timeoutMs,
    revalidate: _revalidate,
    tags: _tags,
    serviceToken: _serviceToken,
    accessToken: _accessToken,
    idempotencyKey: _idempotencyKey,
    quoteToken: _quoteToken,
    bookingToken: _bookingToken,
    headers: _headers,
    ...fetchRest
  } = options;
  void _locale;
  void _timeoutMs;
  void _revalidate;
  void _tags;
  void _serviceToken;
  void _accessToken;
  void _idempotencyKey;
  void _quoteToken;
  void _bookingToken;
  void _headers;

  const response = await fetch(url, {
    ...fetchRest,
    ...nextInit,
    headers,
    signal,
  });

  if (!response.ok) {
    let problem: RustApiProblemDetails | undefined;
    try {
      problem = (await response.json()) as RustApiProblemDetails;
    } catch {
      problem = undefined;
    }
    throw new RustApiError(
      problem?.detail ||
        problem?.title ||
        problem?.error ||
        `Backend request failed (${response.status})`,
      response.status,
      problem?.code || "BACKEND_ERROR",
      problem,
    );
  }

  return response;
}

export async function rustApiFetch<T>(
  path: string,
  options: RustFetchOptions = {},
): Promise<T> {
  const response = await rustApiFetchRaw(path, options);

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
