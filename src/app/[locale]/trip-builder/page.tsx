import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import {
  getAllTrips,
  getAllAddons,
} from "@/server/db/repositories/trip-repository";
import { getUpcomingDepartures } from "@/server/db/repositories/departure-repository";
import { getActivePricingRules } from "@/server/db/repositories/pricing-rule-repository";
import { tripImage } from "@/features/home/home-images";
import {
  TripBuilderClient,
  TripOption,
  AddonOption,
  DepartureOption,
} from "@/features/trip-builder/components/trip-builder-client";
import { AnalyticsTracker } from "@/features/analytics/components/analytics-tracker";

export const metadata = {
  title: "Custom Trip Builder & Live Pricing — Shalom Treks",
  description:
    "Customize your Nepal trekking itinerary, group size, and comfort add-ons with authoritative live price calculation.",
};

export default async function TripBuilderPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ trip?: string; departure?: string }>;
}) {
  const { locale } = await params;
  const { trip: initialTripSlug, departure: initialDepartureId } =
    await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;

  const [rawTrips, rawAddons, rawDepartures, activeRules] = await Promise.all([
    getAllTrips(),
    getAllAddons(),
    getUpcomingDepartures(30),
    getActivePricingRules(),
  ]);

  const trips: TripOption[] = rawTrips.map((t) => ({
    id: t.id,
    slug: t.slug,
    titleEn: t.titleEn,
    titleHe: t.titleHe,
    summaryEn: t.summaryEn,
    summaryHe: t.summaryHe,
    durationDays: t.durationDays,
    basePriceCents: t.basePriceCents,
    difficulty: t.difficulty,
    maxAltitudeMeters: t.maxAltitudeMeters,
    bestSeasons: t.bestSeasons,
    bookingMode: t.bookingMode,
    depositPercent: t.depositPercent,
    imageUrl: tripImage(t.slug, t.featuredImage, 900),
    destination: {
      slug: t.destination.slug,
      nameEn: t.destination.nameEn,
      nameHe: t.destination.nameHe,
    },
  }));

  const addons: AddonOption[] = rawAddons.map((a) => ({
    slug: a.slug,
    nameEn: a.nameEn,
    nameHe: a.nameHe,
    descriptionEn: a.descriptionEn,
    descriptionHe: a.descriptionHe,
    priceCents: a.priceCents,
    pricingType: a.pricingType,
    category: a.category,
    incompatibleWithSlug: a.incompatibleWithSlug,
  }));

  const departures: DepartureOption[] = rawDepartures.map((d) => ({
    id: d.id,
    tripSlug: d.trip.slug,
    startDate: d.startDate.toISOString(),
    endDate: d.endDate.toISOString(),
    seatsRemaining: Math.max(0, d.maxCapacity - d.bookedSeats),
    priceOverrideCents: d.priceOverrideCents,
    status: d.status,
  }));

  return (
    <main className="w-full pb-32 lg:pb-16">
      <AnalyticsTracker
        eventName="BUILDER_STEP"
        tripSlug={initialTripSlug || trips[0]?.slug}
        locale={validLocale}
      />
      <TripBuilderClient
        trips={trips}
        addons={addons}
        departures={departures}
        pricingRules={activeRules}
        initialTripSlug={initialTripSlug}
        initialDepartureId={initialDepartureId}
        locale={validLocale}
      />
    </main>
  );
}
