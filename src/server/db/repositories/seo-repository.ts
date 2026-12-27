import "server-only";
import type { Metadata } from "next";
import { prisma } from "@/server/db/client";
import type { Locale } from "@/lib/i18n/config";
import {
  evaluateSeoHealth,
  getSiteBaseUrl,
  routeKeyToPublicPath,
  validateStructuredDataJson,
} from "@/features/admin-seo/seo-scoring";

export interface SeoMetadataRecord {
  id: string;
  routeKey: string;
  entityType: string;
  entitySlug: string | null;
  metaTitleEn: string;
  metaTitleHe: string;
  metaDescriptionEn: string;
  metaDescriptionHe: string;
  ogTitleEn: string | null;
  ogTitleHe: string | null;
  ogDescriptionEn: string | null;
  ogDescriptionHe: string | null;
  ogImageUrl: string | null;
  canonicalUrl: string | null;
  keywords: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
  structuredDataJson: string | null;
  updatedById: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface UpsertSeoInput {
  routeKey: string;
  entityType: "STATIC_PAGE" | "TRIP" | "DESTINATION";
  entitySlug?: string | null;
  metaTitleEn: string;
  metaTitleHe: string;
  metaDescriptionEn: string;
  metaDescriptionHe: string;
  ogTitleEn?: string | null;
  ogTitleHe?: string | null;
  ogDescriptionEn?: string | null;
  ogDescriptionHe?: string | null;
  ogImageUrl?: string | null;
  canonicalUrl?: string | null;
  keywords?: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
  structuredDataJson?: string | null;
  updatedById?: string | null;
}

export interface SeoHealthSummary {
  totalRecords: number;
  indexedCount: number;
  noIndexCount: number;
  averageScore: number;
  needsAttentionCount: number;
}

export async function listSeoRecords(): Promise<SeoMetadataRecord[]> {
  return prisma.seoMetadata.findMany({
    orderBy: [{ entityType: "asc" }, { routeKey: "asc" }],
  });
}

export async function getSeoByRouteKey(
  routeKey: string,
): Promise<SeoMetadataRecord | null> {
  return prisma.seoMetadata.findUnique({
    where: { routeKey },
  });
}

export async function upsertSeoRecord(
  input: UpsertSeoInput,
): Promise<SeoMetadataRecord> {
  return prisma.seoMetadata.upsert({
    where: { routeKey: input.routeKey },
    update: {
      entityType: input.entityType,
      entitySlug: input.entitySlug ?? null,
      metaTitleEn: input.metaTitleEn,
      metaTitleHe: input.metaTitleHe,
      metaDescriptionEn: input.metaDescriptionEn,
      metaDescriptionHe: input.metaDescriptionHe,
      ogTitleEn: input.ogTitleEn ?? null,
      ogTitleHe: input.ogTitleHe ?? null,
      ogDescriptionEn: input.ogDescriptionEn ?? null,
      ogDescriptionHe: input.ogDescriptionHe ?? null,
      ogImageUrl: input.ogImageUrl ?? null,
      canonicalUrl: input.canonicalUrl ?? null,
      keywords: input.keywords ?? null,
      robotsIndex: input.robotsIndex,
      robotsFollow: input.robotsFollow,
      structuredDataJson: input.structuredDataJson ?? null,
      updatedById: input.updatedById ?? null,
    },
    create: {
      routeKey: input.routeKey,
      entityType: input.entityType,
      entitySlug: input.entitySlug ?? null,
      metaTitleEn: input.metaTitleEn,
      metaTitleHe: input.metaTitleHe,
      metaDescriptionEn: input.metaDescriptionEn,
      metaDescriptionHe: input.metaDescriptionHe,
      ogTitleEn: input.ogTitleEn ?? null,
      ogTitleHe: input.ogTitleHe ?? null,
      ogDescriptionEn: input.ogDescriptionEn ?? null,
      ogDescriptionHe: input.ogDescriptionHe ?? null,
      ogImageUrl: input.ogImageUrl ?? null,
      canonicalUrl: input.canonicalUrl ?? null,
      keywords: input.keywords ?? null,
      robotsIndex: input.robotsIndex,
      robotsFollow: input.robotsFollow,
      structuredDataJson: input.structuredDataJson ?? null,
      updatedById: input.updatedById ?? null,
    },
  });
}

export async function deleteSeoRecord(
  routeKey: string,
): Promise<SeoMetadataRecord> {
  return prisma.seoMetadata.delete({
    where: { routeKey },
  });
}

export async function getSeoHealthSummary(): Promise<SeoHealthSummary> {
  const records = await listSeoRecords();
  if (records.length === 0) {
    return {
      totalRecords: 0,
      indexedCount: 0,
      noIndexCount: 0,
      averageScore: 0,
      needsAttentionCount: 0,
    };
  }

  let indexedCount = 0;
  let scoreSum = 0;
  let needsAttentionCount = 0;

  for (const record of records) {
    if (record.robotsIndex) {
      indexedCount += 1;
    }
    const health = evaluateSeoHealth(record);
    scoreSum += health.score;
    if (health.status !== "OPTIMAL") {
      needsAttentionCount += 1;
    }
  }

  return {
    totalRecords: records.length,
    indexedCount,
    noIndexCount: records.length - indexedCount,
    averageScore: Math.round(scoreSum / records.length),
    needsAttentionCount,
  };
}

export interface ResolvePageSeoOptions {
  routeKey: string;
  locale: Locale;
  fallback: {
    title: string;
    description: string;
    ogImageUrl?: string;
    keywords?: string[];
  };
}

export interface ResolvedPageSeo {
  metadata: Metadata;
  jsonLd: Record<string, unknown> | unknown[] | null;
}

function toAbsoluteUrl(urlOrPath: string, baseUrl: string): string {
  const trimmed = urlOrPath.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `${baseUrl}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
}

/**
 * Resolves persisted bilingual SEO metadata with safe fail-open fallback so
 * DB-less cloud builds (`DATABASE_URL=""`) always succeed cleanly.
 */
export async function resolvePageSeoMetadata({
  routeKey,
  locale,
  fallback,
}: ResolvePageSeoOptions): Promise<ResolvedPageSeo> {
  const baseUrl = getSiteBaseUrl();
  const enPath = routeKeyToPublicPath(routeKey, "en");
  const hePath = routeKeyToPublicPath(routeKey, "he");
  const defaultCanonical = toAbsoluteUrl(
    locale === "he" ? hePath : enPath,
    baseUrl,
  );
  const fallbackImage = fallback.ogImageUrl
    ? toAbsoluteUrl(fallback.ogImageUrl, baseUrl)
    : undefined;

  let record: SeoMetadataRecord | null = null;
  if (process.env.DATABASE_URL?.trim().startsWith("file:")) {
    try {
      record = await getSeoByRouteKey(routeKey);
    } catch {
      record = null;
    }
  }

  if (!record) {
    return {
      metadata: {
        title: fallback.title,
        description: fallback.description,
        keywords: fallback.keywords,
        alternates: {
          canonical: defaultCanonical,
          languages: {
            en: toAbsoluteUrl(enPath, baseUrl),
            he: toAbsoluteUrl(hePath, baseUrl),
          },
        },
        openGraph: {
          title: fallback.title,
          description: fallback.description,
          url: defaultCanonical,
          siteName: "Shalom Treks",
          locale: locale === "he" ? "he_IL" : "en_US",
          type: "website",
          ...(fallbackImage ? { images: [{ url: fallbackImage }] } : {}),
        },
        twitter: {
          card: fallbackImage ? "summary_large_image" : "summary",
          title: fallback.title,
          description: fallback.description,
          ...(fallbackImage ? { images: [fallbackImage] } : {}),
        },
      },
      jsonLd: null,
    };
  }

  const isHe = locale === "he";
  const title = (isHe ? record.metaTitleHe : record.metaTitleEn) || fallback.title;
  const description =
    (isHe ? record.metaDescriptionHe : record.metaDescriptionEn) ||
    fallback.description;
  const ogTitle =
    (isHe ? record.ogTitleHe : record.ogTitleEn)?.trim() || title;
  const ogDescription =
    (isHe ? record.ogDescriptionHe : record.ogDescriptionEn)?.trim() ||
    description;
  const rawImage = record.ogImageUrl?.trim() || fallback.ogImageUrl;
  const ogImage = rawImage ? toAbsoluteUrl(rawImage, baseUrl) : undefined;
  const canonical = record.canonicalUrl?.trim()
    ? toAbsoluteUrl(record.canonicalUrl, baseUrl)
    : defaultCanonical;
  const keywords = record.keywords
    ? record.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : fallback.keywords;

  const jsonCheck = validateStructuredDataJson(record.structuredDataJson);

  return {
    metadata: {
      title,
      description,
      ...(keywords && keywords.length > 0 ? { keywords } : {}),
      alternates: {
        canonical,
        languages: {
          en: toAbsoluteUrl(enPath, baseUrl),
          he: toAbsoluteUrl(hePath, baseUrl),
        },
      },
      openGraph: {
        title: ogTitle,
        description: ogDescription,
        url: canonical,
        siteName: "Shalom Treks",
        locale: isHe ? "he_IL" : "en_US",
        type: "website",
        ...(ogImage ? { images: [{ url: ogImage }] } : {}),
      },
      twitter: {
        card: ogImage ? "summary_large_image" : "summary",
        title: ogTitle,
        description: ogDescription,
        ...(ogImage ? { images: [ogImage] } : {}),
      },
      robots: {
        index: record.robotsIndex,
        follow: record.robotsFollow,
      },
    },
    jsonLd: jsonCheck.valid ? jsonCheck.parsed : null,
  };
}
