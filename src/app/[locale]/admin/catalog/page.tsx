import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { requireAdminRole } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import {
  getAllTrips,
  getAllAddons,
  getAllCategories,
} from "@/server/db/repositories/trip-repository";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { getAllDeparturesAdmin } from "@/server/db/repositories/departure-repository";
import { getAllPricingRules } from "@/server/db/repositories/pricing-rule-repository";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminShell } from "@/components/layout/admin-shell";
import { CatalogManagerClient } from "@/features/admin-catalog/components/catalog-manager-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).catalog.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminCatalogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:read",
  );
  const canWriteCatalog = hasAdminPermission(admin.role, "catalog:write");
  const canWritePricing = hasAdminPermission(admin.role, "pricing:write");

  const [trips, destinations, categories, departures, addons, pricingRules] =
    await Promise.all([
      getAllTrips({ includeUnpublished: true }),
      getAllDestinations(),
      getAllCategories(),
      getAllDeparturesAdmin(),
      getAllAddons(true),
      getAllPricingRules(),
    ]);

  return (
    <AdminShell
      locale={locale}
      activeTab="catalog"
      role={admin.role}
      userEmail={admin.email}
    >
      <div>
        <CatalogManagerClient
          locale={locale}
          canWriteCatalog={canWriteCatalog}
          canWritePricing={canWritePricing}
          trips={trips.map((t) => ({
            id: t.id,
            slug: t.slug,
            titleEn: t.titleEn,
            titleHe: t.titleHe,
            durationDays: t.durationDays,
            difficulty: t.difficulty,
            basePriceCents: t.basePriceCents,
            bookingMode: t.bookingMode,
            depositPercent: t.depositPercent,
            isPublished: t.isPublished,
            destination: {
              nameEn: t.destination.nameEn,
              nameHe: t.destination.nameHe,
            },
          }))}
          destinations={destinations.map((d) => ({
            id: d.id,
            nameEn: d.nameEn,
            nameHe: d.nameHe,
          }))}
          categories={categories.map((c) => ({
            id: c.id,
            nameEn: c.nameEn,
            nameHe: c.nameHe,
          }))}
          departures={departures.map((d) => ({
            id: d.id,
            startDate: d.startDate.toISOString(),
            endDate: d.endDate.toISOString(),
            maxCapacity: d.maxCapacity,
            bookedSeats: d.bookedSeats,
            priceOverrideCents: d.priceOverrideCents,
            status: d.status,
            trip: {
              titleEn: d.trip.titleEn,
              titleHe: d.trip.titleHe,
              basePriceCents: d.trip.basePriceCents,
            },
          }))}
          addons={addons.map((a) => ({
            id: a.id,
            slug: a.slug,
            nameEn: a.nameEn,
            nameHe: a.nameHe,
            priceCents: a.priceCents,
            pricingType: a.pricingType,
            category: a.category,
            isActive: a.isActive,
          }))}
          pricingRules={pricingRules.map((r) => ({
            id: r.id,
            name: r.name,
            ruleType: r.ruleType,
            calcMethod: r.calcMethod,
            value: r.value,
            code: r.code,
            minTravelers: r.minTravelers,
            maxTravelers: r.maxTravelers,
            startDate: r.startDate ? r.startDate.toISOString() : null,
            endDate: r.endDate ? r.endDate.toISOString() : null,
            stackable: r.stackable,
            isActive: r.isActive,
            version: r.version,
          }))}
        />
      </div>
    </AdminShell>
  );
}
