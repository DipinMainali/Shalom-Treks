export type SeoEntityType = "STATIC_PAGE" | "TRIP" | "DESTINATION";

export type SeoHealthStatus = "OPTIMAL" | "NEEDS_ATTENTION" | "CRITICAL";

export type SeoIssueCode =
  | "TITLE_EN_SHORT"
  | "TITLE_EN_LONG"
  | "TITLE_HE_SHORT"
  | "TITLE_HE_LONG"
  | "DESC_EN_SHORT"
  | "DESC_EN_LONG"
  | "DESC_HE_SHORT"
  | "DESC_HE_LONG"
  | "OG_IMAGE_MISSING"
  | "OG_IMAGE_INVALID"
  | "CANONICAL_INVALID"
  | "JSON_LD_INVALID"
  | "NOINDEX_ENABLED";

export interface SeoIssue {
  code: SeoIssueCode;
  severity: "warning" | "error" | "info";
  penalty: number;
}

export interface SeoRecordCandidate {
  routeKey: string;
  entityType: string;
  metaTitleEn: string;
  metaTitleHe: string;
  metaDescriptionEn: string;
  metaDescriptionHe: string;
  ogImageUrl?: string | null;
  canonicalUrl?: string | null;
  robotsIndex: boolean;
  structuredDataJson?: string | null;
}

export interface SeoHealthResult {
  score: number;
  status: SeoHealthStatus;
  issues: SeoIssue[];
}

export function getSiteBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return "https://shalomtreks.com";
  }
  return raw.replace(/\/+$/, "");
}

export function isValidImageOrPath(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidCanonicalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateStructuredDataJson(raw: string | null | undefined): {
  valid: boolean;
  parsed: Record<string, unknown> | unknown[] | null;
  error?: string;
} {
  if (!raw || !raw.trim()) {
    return { valid: true, parsed: null };
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object") {
      return {
        valid: true,
        parsed: parsed as Record<string, unknown> | unknown[],
      };
    }
    return {
      valid: false,
      parsed: null,
      error: "JSON-LD root must be an object or array.",
    };
  } catch (err) {
    return {
      valid: false,
      parsed: null,
      error: err instanceof Error ? err.message : "Invalid JSON syntax.",
    };
  }
}

export function evaluateSeoHealth(record: SeoRecordCandidate): SeoHealthResult {
  const issues: SeoIssue[] = [];
  let score = 100;

  const titleEnLen = record.metaTitleEn.trim().length;
  if (titleEnLen < 30) {
    issues.push({ code: "TITLE_EN_SHORT", severity: "warning", penalty: 10 });
    score -= 10;
  } else if (titleEnLen > 65) {
    issues.push({ code: "TITLE_EN_LONG", severity: "warning", penalty: 6 });
    score -= 6;
  }

  const titleHeLen = record.metaTitleHe.trim().length;
  if (titleHeLen < 20) {
    issues.push({ code: "TITLE_HE_SHORT", severity: "warning", penalty: 10 });
    score -= 10;
  } else if (titleHeLen > 65) {
    issues.push({ code: "TITLE_HE_LONG", severity: "warning", penalty: 6 });
    score -= 6;
  }

  const descEnLen = record.metaDescriptionEn.trim().length;
  if (descEnLen < 80) {
    issues.push({ code: "DESC_EN_SHORT", severity: "warning", penalty: 12 });
    score -= 12;
  } else if (descEnLen > 165) {
    issues.push({ code: "DESC_EN_LONG", severity: "warning", penalty: 6 });
    score -= 6;
  }

  const descHeLen = record.metaDescriptionHe.trim().length;
  if (descHeLen < 60) {
    issues.push({ code: "DESC_HE_SHORT", severity: "warning", penalty: 12 });
    score -= 12;
  } else if (descHeLen > 165) {
    issues.push({ code: "DESC_HE_LONG", severity: "warning", penalty: 6 });
    score -= 6;
  }

  const ogImg = record.ogImageUrl?.trim() ?? "";
  if (!ogImg) {
    issues.push({ code: "OG_IMAGE_MISSING", severity: "warning", penalty: 10 });
    score -= 10;
  } else if (!isValidImageOrPath(ogImg)) {
    issues.push({ code: "OG_IMAGE_INVALID", severity: "error", penalty: 15 });
    score -= 15;
  }

  const canonical = record.canonicalUrl?.trim() ?? "";
  if (canonical && !isValidCanonicalUrl(canonical)) {
    issues.push({ code: "CANONICAL_INVALID", severity: "error", penalty: 12 });
    score -= 12;
  }

  if (record.structuredDataJson?.trim()) {
    const jsonCheck = validateStructuredDataJson(record.structuredDataJson);
    if (!jsonCheck.valid) {
      issues.push({ code: "JSON_LD_INVALID", severity: "error", penalty: 20 });
      score -= 20;
    }
  }

  if (!record.robotsIndex) {
    issues.push({ code: "NOINDEX_ENABLED", severity: "info", penalty: 0 });
  }

  const clamped = Math.max(0, Math.min(100, score));
  const hasError = issues.some((issue) => issue.severity === "error");
  const status: SeoHealthStatus =
    hasError || clamped < 60
      ? "CRITICAL"
      : clamped < 85
        ? "NEEDS_ATTENTION"
        : "OPTIMAL";

  return { score: clamped, status, issues };
}

export function routeKeyToPublicPath(
  routeKey: string,
  locale: "en" | "he",
): string {
  if (routeKey === "home") return `/${locale}`;
  if (routeKey.startsWith("trip:")) {
    return `/${locale}/trips/${routeKey.slice("trip:".length)}`;
  }
  if (routeKey.startsWith("destination:")) {
    return `/${locale}/destinations/${routeKey.slice("destination:".length)}`;
  }
  const clean = routeKey.replace(/^\/+/, "");
  return `/${locale}/${clean}`;
}
