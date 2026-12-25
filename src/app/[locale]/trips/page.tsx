import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getAllTrips,
  getTripSearchOptions,
} from "@/server/db/repositories/trip-repository";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { TripCard } from "@/features/trips/components/trip-card";
import { PageIntro } from "@/components/ui/page-intro";
import { z } from "zod";

const tripSearchSchema = z.object({
  destination: z.string().max(80).optional(),
  category: z.string().max(80).optional(),
  duration: z.coerce.number().int().positive().optional(),
  difficulty: z.string().max(40).optional(),
});

export const metadata = {
  title: "All Treks & Tours — Shalom Treks",
  description:
    "Browse all curated lodge-to-lodge alpine journeys and custom treks across Nepal.",
};

function buildFilterHref(
  locale: Locale,
  current: {
    destination?: string;
    category?: string;
    duration?: number;
    difficulty?: string;
  },
  patch: Partial<{
    destination: string | undefined;
    category: string | undefined;
    duration: number | undefined;
    difficulty: string | undefined;
  }>,
) {
  const merged = { ...current, ...patch };
  const params = new URLSearchParams();
  if (merged.destination) params.set("destination", merged.destination);
  if (merged.category) params.set("category", merged.category);
  if (merged.duration) params.set("duration", String(merged.duration));
  if (merged.difficulty) params.set("difficulty", merged.difficulty);
  const qs = params.toString();
  return qs ? `/${locale}/trips?${qs}` : `/${locale}/trips`;
}

export default async function TripsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const parsedSearch = tripSearchSchema.safeParse(await searchParams);
  if (!parsedSearch.success) {
    notFound();
  }

  const {
    destination: destinationSlug,
    category: categorySlug,
    duration: durationDays,
    difficulty,
  } = parsedSearch.data;
  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const isHe = validLocale === "he";

  const [trips, destinations, searchOptions] = await Promise.all([
    getAllTrips({
      destinationSlug: destinationSlug || undefined,
      categorySlug: categorySlug || undefined,
      durationDays,
      difficulty: difficulty || undefined,
    }),
    getAllDestinations(),
    getTripSearchOptions(),
  ]);

  const currentFilters = {
    destination: destinationSlug,
    category: categorySlug,
    duration: durationDays,
    difficulty,
  };
  const hasActiveFilter = Boolean(
    destinationSlug || categorySlug || durationDays || difficulty,
  );

  return (
    <main className="w-full pb-16">
      <PageIntro
        eyebrow={messages.navTrips}
        title={messages.tripsHeading}
        description={messages.tripsSubheading}
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="surface-card trip-filters mb-10 flex-col items-start gap-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-foreground/60 me-1 px-2 text-xs font-semibold">
              {messages.navDestinations}:
            </span>
            <Link
              href={buildFilterHref(validLocale, currentFilters, {
                destination: undefined,
              })}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                !destinationSlug
                  ? "bg-[var(--navy)] text-white shadow-sm"
                  : "bg-[var(--ice-blue)]/65 text-[var(--navy)]/80 hover:bg-[var(--ice-blue)] hover:text-[var(--navy)]"
              }`}
            >
              {messages.allTrips}
            </Link>
            {destinations.map((dest) => {
              const isActive = destinationSlug === dest.slug;
              const label = isHe ? dest.nameHe : dest.nameEn;
              return (
                <Link
                  key={dest.slug}
                  href={buildFilterHref(validLocale, currentFilters, {
                    destination: isActive ? undefined : dest.slug,
                  })}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[var(--navy)] text-white shadow-sm"
                      : "bg-[var(--ice-blue)]/65 text-[var(--navy)]/80 hover:bg-[var(--ice-blue)] hover:text-[var(--navy)]"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="border-border/50 flex w-full flex-wrap items-center gap-2 border-t pt-3">
            <span className="text-foreground/60 me-1 px-2 text-xs font-semibold">
              {messages.searchTripType}:
            </span>
            {searchOptions.categories.map((cat) => {
              const isActive = categorySlug === cat.slug;
              return (
                <Link
                  key={cat.slug}
                  href={buildFilterHref(validLocale, currentFilters, {
                    category: isActive ? undefined : cat.slug,
                  })}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[var(--mountain-blue)] text-white shadow-sm"
                      : "bg-[var(--ice-blue)]/55 text-[var(--navy)]/75 hover:text-[var(--navy)]"
                  }`}
                >
                  {isHe ? cat.nameHe : cat.nameEn}
                </Link>
              );
            })}

            <span className="text-foreground/60 ms-2 me-1 px-2 text-xs font-semibold">
              {messages.difficulty}:
            </span>
            {searchOptions.difficulties.map((level) => {
              const isActive = difficulty === level;
              return (
                <Link
                  key={level}
                  href={buildFilterHref(validLocale, currentFilters, {
                    difficulty: isActive ? undefined : level,
                  })}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[var(--mountain-blue)] text-white shadow-sm"
                      : "bg-[var(--ice-blue)]/55 text-[var(--navy)]/75 hover:text-[var(--navy)]"
                  }`}
                >
                  {level}
                </Link>
              );
            })}

            <span className="text-foreground/60 ms-2 me-1 px-2 text-xs font-semibold">
              {messages.searchDuration}:
            </span>
            {searchOptions.durations.map((dur) => {
              const isActive = durationDays === dur;
              return (
                <Link
                  key={dur}
                  href={buildFilterHref(validLocale, currentFilters, {
                    duration: isActive ? undefined : dur,
                  })}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[var(--mountain-blue)] text-white shadow-sm"
                      : "bg-[var(--ice-blue)]/55 text-[var(--navy)]/75 hover:text-[var(--navy)]"
                  }`}
                >
                  {dur} {dur === 1 ? messages.day : messages.days}
                </Link>
              );
            })}

            {hasActiveFilter && (
              <Link
                href={`/${validLocale}/trips`}
                className="text-mountain-blue ms-auto px-2 text-xs font-bold underline"
              >
                {isHe ? "נקה סינונים" : "Clear all filters"}
              </Link>
            )}
          </div>
        </div>

        <div className="trip-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              locale={validLocale}
              messages={messages}
            />
          ))}
        </div>

        {trips.length === 0 && (
          <div className="surface-card mx-auto mt-6 max-w-lg p-12 text-center">
            <p className="text-foreground/70 text-base font-medium">
              {isHe
                ? "לא נמצאו מסלולים התואמים לסינון שנבחר."
                : "No treks found matching the selected filter."}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href={`/${validLocale}/trips`}
                className="rounded-full bg-[var(--navy)] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--mountain-blue)]"
              >
                {isHe ? "נקה את כל הסינונים" : "Clear all filters"}
              </Link>
              <Link
                href={`/${validLocale}/trip-builder`}
                className="rounded-full border border-[var(--border-color)] bg-white px-5 py-2.5 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
              >
                {messages.ctaCustomize}
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
