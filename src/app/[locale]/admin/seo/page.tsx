import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { requireAdminRole } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import { listSeoRecords } from "@/server/db/repositories/seo-repository";
import { getAllTrips } from "@/server/db/repositories/trip-repository";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminShell } from "@/components/layout/admin-shell";
import {
  SeoManagerClient,
  type SerializedSeoRecord,
  type UnconfiguredEntityOption,
} from "@/features/admin-seo/components/seo-manager-client";
import type { SeoEntityType } from "@/features/admin-seo/seo-scoring";

export const dynamic = "force-dynamic";

interface AdminSeoPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AdminSeoPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).seo.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminSeoPage({ params }: AdminSeoPageProps) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/seo`,
    "seo:read",
  );
  const copy = getAdminCopy(locale);
  const canWrite = hasAdminPermission(admin.role, "seo:write");

  const [seoRecords, trips, destinations] = await Promise.all([
    listSeoRecords(),
    getAllTrips({ includeUnpublished: true }),
    getAllDestinations(),
  ]);

  const initialRecords: SerializedSeoRecord[] = seoRecords.map((rec) => ({
    id: rec.id,
    routeKey: rec.routeKey,
    entityType: (rec.entityType === "TRIP" || rec.entityType === "DESTINATION"
      ? rec.entityType
      : "STATIC_PAGE") as SeoEntityType,
    entitySlug: rec.entitySlug,
    metaTitleEn: rec.metaTitleEn,
    metaTitleHe: rec.metaTitleHe,
    metaDescriptionEn: rec.metaDescriptionEn,
    metaDescriptionHe: rec.metaDescriptionHe,
    ogTitleEn: rec.ogTitleEn,
    ogTitleHe: rec.ogTitleHe,
    ogDescriptionEn: rec.ogDescriptionEn,
    ogDescriptionHe: rec.ogDescriptionHe,
    ogImageUrl: rec.ogImageUrl,
    canonicalUrl: rec.canonicalUrl,
    keywords: rec.keywords,
    robotsIndex: rec.robotsIndex,
    robotsFollow: rec.robotsFollow,
    structuredDataJson: rec.structuredDataJson,
    updatedAt: rec.updatedAt.toISOString(),
  }));

  const unconfiguredEntities: UnconfiguredEntityOption[] = [
    ...trips.map((t) => ({
      routeKey: `trip:${t.slug}`,
      entityType: "TRIP" as const,
      entitySlug: t.slug,
      labelEn: t.titleEn,
      labelHe: t.titleHe,
      defaultTitleEn: t.titleEn,
      defaultTitleHe: t.titleHe,
      defaultDescEn: t.summaryEn,
      defaultDescHe: t.summaryHe,
    })),
    ...destinations.map((d) => ({
      routeKey: `destination:${d.slug}`,
      entityType: "DESTINATION" as const,
      entitySlug: d.slug,
      labelEn: d.nameEn,
      labelHe: d.nameHe,
      defaultTitleEn: d.nameEn,
      defaultTitleHe: d.nameHe,
      defaultDescEn: d.descriptionEn,
      defaultDescHe: d.descriptionHe,
    })),
  ];

  return (
    <AdminShell
      locale={locale}
      activeTab="seo"
      role={admin.role}
      userEmail={admin.email}
    >
      <SeoManagerClient
        locale={locale}
        copy={copy}
        canWrite={canWrite}
        initialRecords={initialRecords}
        unconfiguredEntities={unconfiguredEntities}
      />
    </AdminShell>
  );
}
