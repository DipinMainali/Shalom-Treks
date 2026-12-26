"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { TripCard } from "@/features/trips/components/trip-card";
import { TravelerTrustSidebarCard } from "@/components/ui/traveler-trust-sidebar-card";
import {
  countActiveDiscoveryFilters,
  filterAndSortTrips,
  toggleCompareSlug,
  type DiscoverableTrip,
  type TripDiscoveryFilters,
  type TripSortOption,
} from "@/features/trips/trip-discovery";
import type { TripsCopy } from "@/features/trips/trips-copy";
import {
  ArrowUpDown,
  Compass,
  Filter,
  GitCompareArrows,
  Mountain,
  RotateCcw,
  Search,
  Sliders,
  Sparkles,
  X,
} from "lucide-react";

interface DestinationOption {
  slug: string;
  nameEn: string;
  nameHe: string;
}

interface CategoryOption {
  slug: string;
  nameEn: string;
  nameHe: string;
}

interface TripsDiscoveryClientProps {
  locale: Locale;
  trips: DiscoverableTrip[];
  destinations: DestinationOption[];
  categories: CategoryOption[];
  difficulties: string[];
  initialFilters: TripDiscoveryFilters;
  copy: TripsCopy;
  cardMessages: {
    days: string;
    fromPrice: string;
    perPerson: string;
    viewDetails: string;
    ctaCustomize: string;
    maxAltitude: string;
  };
}

function syncUrl(locale: Locale, filters: TripDiscoveryFilters) {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams();
  if (filters.destination) params.set("destination", filters.destination);
  if (filters.category) params.set("category", filters.category);
  if (filters.difficulty) params.set("difficulty", filters.difficulty);
  if (filters.elevation) params.set("elevation", filters.elevation);
  if (filters.season) params.set("season", filters.season);
  if (filters.duration !== undefined) {
    params.set("duration", String(filters.duration));
  }
  if (filters.maxBudget) params.set("maxBudget", filters.maxBudget);
  if (filters.sort && filters.sort !== "featured") {
    params.set("sort", filters.sort);
  }
  const qs = params.toString();
  const nextUrl = qs ? `/${locale}/trips?${qs}` : `/${locale}/trips`;
  window.history.replaceState(null, "", nextUrl);
}

export function TripsDiscoveryClient({
  locale,
  trips,
  destinations,
  categories,
  difficulties,
  initialFilters,
  copy,
  cardMessages,
}: TripsDiscoveryClientProps) {
  const isHe = locale === "he";
  const [filters, setFilters] = useState<TripDiscoveryFilters>(initialFilters);
  const [searchQuery, setSearchQuery] = useState("");
  const [comparedSlugs, setComparedSlugs] = useState<string[]>([]);
  const [matrixOpen, setMatrixOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredTrips = useMemo(() => {
    const base = filterAndSortTrips(trips, filters);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (trip) =>
        trip.titleEn.toLowerCase().includes(q) ||
        trip.titleHe.toLowerCase().includes(q) ||
        trip.summaryEn.toLowerCase().includes(q) ||
        trip.summaryHe.toLowerCase().includes(q) ||
        trip.destination.nameEn.toLowerCase().includes(q) ||
        trip.destination.nameHe.toLowerCase().includes(q),
    );
  }, [trips, filters, searchQuery]);

  const activeFilterCount = useMemo(
    () =>
      countActiveDiscoveryFilters(filters) + (searchQuery.trim() ? 1 : 0),
    [filters, searchQuery],
  );

  const comparedTrips = useMemo(
    () =>
      comparedSlugs
        .map((slug) => trips.find((t) => t.slug === slug))
        .filter((t): t is DiscoverableTrip => Boolean(t)),
    [comparedSlugs, trips],
  );

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    syncUrl(locale, filters);
  }, [locale, filters]);

  const updateFilters = (patch: Partial<TripDiscoveryFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const clearAllFilters = () => {
    setFilters({ sort: filters.sort ?? "featured" });
    setSearchQuery("");
  };

  const handleToggleCompare = (slug: string) => {
    setComparedSlugs((prev) => {
      const next = toggleCompareSlug(prev, slug, 3);
      if (next.length === 0) setMatrixOpen(false);
      return next;
    });
  };

  const matchLabel =
    filteredTrips.length === 1
      ? copy.filters.matchingCountOne
      : copy.filters.matchingCountMany.replace(
          "{count}",
          String(filteredTrips.length),
        );

  const activeCountLabel =
    activeFilterCount === 1
      ? copy.filters.activeCountOne
      : copy.filters.activeCountMany.replace(
          "{count}",
          String(activeFilterCount),
        );

  const pillClass = (active: boolean) =>
    `inline-flex items-center justify-center rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
      active
        ? "bg-[var(--navy)] text-[var(--glacier-highlight)] shadow-sm"
        : "border border-[var(--border-color)] bg-[var(--cloud-white)] text-[var(--navy)]/85 hover:border-[var(--mountain-blue)] hover:bg-[var(--ice-blue)]/70 hover:text-[var(--navy)]"
    }`;

  const renderSidebarFilters = (isDrawer: boolean) => (
    <div className="space-y-5">
      <div className="surface-card space-y-5 p-5">
        <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3.5">
          <div className="flex items-center gap-2">
            <Filter className="size-4 text-[var(--mountain-blue)]" aria-hidden="true" />
            <h2 className="editorial-heading text-base font-bold text-[var(--navy)]">
              {isHe ? "סינון מסלולים" : "Filter Trails"}
            </h2>
          </div>
          {isDrawer ? (
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label={isHe ? "סגירת סינון" : "Close filters"}
              className="rounded-full p-1 text-[var(--secondary-text)] hover:bg-[var(--ice-blue)] hover:text-[var(--navy)]"
            >
              <X className="size-4" />
            </button>
          ) : (
            activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
              >
                {copy.filters.clearAll}
              </button>
            )
          )}
        </div>

        {/* Visual 3D Accent */}
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-3">
          <Image
            src="/images/3d/trek-pack-gear.png"
            alt=""
            width={56}
            height={56}
            unoptimized
            className="art-3d-float art-3d-cutout--soft size-13 shrink-0"
          />
          <p className="text-xs font-medium leading-snug text-[var(--navy)]/80">
            {isHe
              ? "מצאו את המסלול שמתאים לקצב, לגובה ולעונה שלכם."
              : "Match your pace, altitude comfort, and season."}
          </p>
        </div>

        {/* Keyword Search */}
        <div>
          <label
            htmlFor={isDrawer ? "trip-search-mobile" : "trip-search"}
            className="mb-1.5 block text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]"
          >
            {isHe ? "חיפוש חופשי" : "Search Routes"}
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)] px-3 py-2 focus-within:border-[var(--glacier)] focus-within:bg-white">
            <Search className="size-3.5 shrink-0 text-[var(--secondary-text)]" aria-hidden="true" />
            <input
              id={isDrawer ? "trip-search-mobile" : "trip-search"}
              name="q"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isHe ? "אוורסט, אנאפורנה..." : "Everest, Annapurna..."}
              className="w-full bg-transparent text-xs text-[var(--navy)] outline-none placeholder:text-[var(--secondary-text)]"
            />
          </div>
        </div>

        {/* Region */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
            {copy.filters.regionLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => updateFilters({ destination: undefined })}
              className={pillClass(!filters.destination)}
            >
              {copy.filters.allLabel}
            </button>
            {destinations.map((dest) => {
              const active = filters.destination === dest.slug;
              return (
                <button
                  key={dest.slug}
                  type="button"
                  onClick={() =>
                    updateFilters({
                      destination: active ? undefined : dest.slug,
                    })
                  }
                  className={pillClass(active)}
                >
                  {isHe ? dest.nameHe : dest.nameEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
            {copy.filters.categoryLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = filters.category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() =>
                    updateFilters({ category: active ? undefined : cat.slug })
                  }
                  className={pillClass(active)}
                >
                  {isHe ? cat.nameHe : cat.nameEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty */}
        <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
            {copy.filters.difficultyLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {difficulties.map((level) => {
              const active = filters.difficulty === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() =>
                    updateFilters({ difficulty: active ? undefined : level })
                  }
                  className={pillClass(active)}
                >
                  {copy.filters.difficultyLabels[level] ?? level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Duration */}
        <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
            {copy.filters.durationLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {copy.filters.durationOptions.map((opt) => {
              const active = filters.duration === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    updateFilters({ duration: active ? undefined : opt.value })
                  }
                  className={pillClass(active)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Elevation */}
        <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
            {copy.filters.elevationLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {copy.filters.elevationOptions.map((opt) => {
              const active = filters.elevation === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    updateFilters({
                      elevation: active ? undefined : opt.value,
                    })
                  }
                  className={pillClass(active)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Season */}
        <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
            {copy.filters.seasonLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {copy.filters.seasonOptions.map((opt) => {
              const active = filters.season === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    updateFilters({ season: active ? undefined : opt.value })
                  }
                  className={pillClass(active)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* USD Budget */}
        <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
            {copy.filters.budgetLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {copy.filters.budgetOptions.map((opt) => {
              const active = filters.maxBudget === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    updateFilters({
                      maxBudget: active ? undefined : opt.value,
                    })
                  }
                  className={pillClass(active)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {isDrawer && (
          <div className="flex gap-2 border-t border-[var(--border-color)] pt-4">
            <button
              type="button"
              onClick={clearAllFilters}
              className="flex-1 rounded-full border border-[var(--border-color)] px-4 py-2.5 text-xs font-bold text-[var(--navy)]"
            >
              {copy.filters.clearAll}
            </button>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="flex-1 rounded-full bg-[var(--navy)] px-4 py-2.5 text-xs font-bold text-white"
            >
              {matchLabel}
            </button>
          </div>
        )}
      </div>

      <TravelerTrustSidebarCard
        locale={locale}
        artSrc="/images/3d/expedition-compass.png"
      />
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
      <div className="discovery-grid relative z-10 -mt-6">
        {/* Desktop Sticky Filter Sidebar */}
        <aside
          aria-label={copy.filters.regionLabel}
          className="hidden lg:sticky lg:top-24 lg:block"
        >
          {renderSidebarFilters(false)}
        </aside>

        {/* Main Results Column */}
        <div className="min-w-0 space-y-6">
          {/* Compact Results Toolbar */}
          <div className="surface-card flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mountain-blue)]/30 bg-[var(--ice-blue)] px-3.5 py-1.5 text-xs font-bold text-[var(--navy)] lg:hidden"
              >
                <Filter className="size-3.5" aria-hidden="true" />
                <span>{isHe ? "סינון" : "Filters"}</span>
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-[var(--navy)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--glacier-highlight)]">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-3.5 py-1.5 text-xs font-bold text-white">
                <Compass
                  className="size-3.5 text-[var(--glacier)]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{matchLabel}</span>
              </span>

              {activeFilterCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glacier)]/45 bg-[var(--glacier)]/12 px-3 py-1 text-xs font-bold text-[var(--navy)]">
                  <Sparkles
                    className="size-3 text-[var(--mountain-blue)]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{activeCountLabel}</span>
                </span>
              )}

              {typeof filters.duration === "number" && (
                <button
                  type="button"
                  onClick={() => updateFilters({ duration: undefined })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mountain-blue)]/30 bg-[var(--ice-blue)]/70 px-3 py-1 text-xs font-bold text-[var(--navy)] hover:bg-[var(--ice-blue)]"
                >
                  <span>
                    {filters.duration} {copy.filters.exactDaysSuffix}
                  </span>
                  <X className="size-3" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="trip-sort"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--secondary-text)]"
              >
                <ArrowUpDown className="size-3.5" aria-hidden="true" />
                <span>{copy.filters.sortLabel}:</span>
                <select
                  id="trip-sort"
                  name="sort"
                  value={filters.sort ?? "featured"}
                  onChange={(e) =>
                    updateFilters({ sort: e.target.value as TripSortOption })
                  }
                  className="rounded-full border border-[var(--border-color)] bg-[var(--cloud-white)] px-3 py-1.5 text-xs font-bold text-[var(--navy)] focus:border-[var(--mountain-blue)] focus:outline-hidden"
                >
                  {copy.filters.sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mountain-blue)]/30 bg-white px-3.5 py-1.5 text-xs font-bold text-[var(--mountain-blue)] transition hover:bg-[var(--ice-blue)]/50 hover:text-[var(--navy)]"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>{copy.filters.clearAll}</span>
                </button>
              )}
            </div>
          </div>

          {/* Expandable Side-by-Side Comparison Matrix */}
          {matrixOpen && comparedTrips.length > 0 && (
            <section
              aria-label={copy.compare.matrixTitle}
              className="compare-matrix"
            >
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
                <div>
                  <span className="sec-eyebrow">{copy.compare.trayLabel}</span>
                  <h2 className="editorial-heading mt-1 text-2xl font-bold text-[var(--navy)]">
                    {copy.compare.matrixTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--secondary-text)] sm:text-sm">
                    {copy.compare.matrixSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMatrixOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--cloud-white)] px-4 py-2 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
                >
                  <X className="size-3.5" aria-hidden="true" />
                  <span>{copy.compare.hideMatrix}</span>
                </button>
              </div>

              <div className="compare-matrix__grid">
                {comparedTrips.map((trip) => {
                  const title = isHe ? trip.titleHe : trip.titleEn;
                  const destName = isHe
                    ? trip.destination.nameHe
                    : trip.destination.nameEn;
                  const diffLabel =
                    copy.filters.difficultyLabels[trip.difficulty] ??
                    trip.difficulty;
                  const bookingLabel = trip.bookingMode
                    ? (copy.compare.bookingModes[trip.bookingMode] ??
                      trip.bookingMode)
                    : copy.compare.bookingModes.HYBRID;

                  return (
                    <div
                      key={trip.id}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-5"
                    >
                      <div>
                        <div className="mb-3 flex items-start justify-between gap-2">
                          <h3 className="editorial-heading text-lg font-bold text-[var(--navy)]">
                            {title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(trip.slug)}
                            aria-label={`${copy.compare.clear} ${title}`}
                            className="rounded-full p-1 text-[var(--secondary-text)] hover:bg-[var(--ice-blue)] hover:text-[var(--navy)]"
                          >
                            <X className="size-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="divide-y divide-[var(--border-color)]/70">
                          <div className="compare-matrix__row">
                            <span className="text-[var(--secondary-text)]">
                              {copy.compare.rows.region}
                            </span>
                            <strong className="text-end text-[var(--navy)]">
                              {destName}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--secondary-text)]">
                              {copy.compare.rows.duration}
                            </span>
                            <strong className="tabular-nums text-[var(--navy)]">
                              {trip.durationDays} {cardMessages.days}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--secondary-text)]">
                              {copy.compare.rows.elevation}
                            </span>
                            <strong className="font-mono tabular-nums text-[var(--navy)]">
                              {trip.maxAltitudeMeters
                                ? `${trip.maxAltitudeMeters.toLocaleString()}m`
                                : "—"}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--secondary-text)]">
                              {copy.compare.rows.difficulty}
                            </span>
                            <strong className="text-[var(--navy)]">
                              {diffLabel}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--secondary-text)]">
                              {copy.compare.rows.seasons}
                            </span>
                            <strong className="text-end text-xs text-[var(--navy)]">
                              {trip.bestSeasons || "—"}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--secondary-text)]">
                              {copy.compare.rows.bookingMode}
                            </span>
                            <strong className="text-[var(--navy)]">
                              {bookingLabel}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--secondary-text)]">
                              {copy.compare.rows.baseRate}
                            </span>
                            <strong className="font-mono text-base font-extrabold tabular-nums text-[var(--mountain-blue)]">
                              {formatMoney(
                                createMoney(trip.basePriceCents, "USD"),
                                locale,
                              )}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2">
                        <Link
                          href={`/${locale}/trips/${trip.slug}`}
                          className="inline-flex items-center justify-center rounded-full border border-[var(--border-color)] bg-white px-3 py-2 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
                        >
                          {copy.compare.viewRoute}
                        </Link>
                        <Link
                          href={`/${locale}/trip-builder?trip=${trip.slug}`}
                          className="inline-flex items-center justify-center gap-1 rounded-full bg-[var(--navy)] px-3 py-2 text-xs font-bold text-white transition hover:bg-[var(--mountain-blue)]"
                        >
                          <Sliders className="size-3" aria-hidden="true" />
                          <span>{copy.compare.customizeRoute}</span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Results Grid */}
          {filteredTrips.length > 0 ? (
            <div className="trip-grid grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3">
              {filteredTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  locale={locale}
                  messages={cardMessages}
                  isCompared={comparedSlugs.includes(trip.slug)}
                  onToggleCompare={() => handleToggleCompare(trip.slug)}
                  compareLabel={copy.compare.add}
                  comparedLabel={copy.compare.added}
                />
              ))}
            </div>
          ) : (
            <div className="surface-card mx-auto mt-6 max-w-xl p-10 text-center">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                <Mountain className="size-6" aria-hidden="true" />
              </div>
              <h2 className="editorial-heading text-xl font-bold text-[var(--navy)]">
                {copy.filters.emptyTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--secondary-text)]">
                {copy.filters.emptyDesc}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-full bg-[var(--navy)] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--mountain-blue)]"
                >
                  {copy.filters.clearAll}
                </button>
                <Link
                  href={`/${locale}/trip-builder`}
                  className="rounded-full border border-[var(--border-color)] bg-white px-5 py-2.5 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
                >
                  {cardMessages.ctaCustomize}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer (rendered outside .discovery-grid stacking context) */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-[80] flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[var(--navy)]/60 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-[88vw] overflow-y-auto bg-[var(--cloud-white)] p-4 shadow-2xl">
            {renderSidebarFilters(true)}
          </div>
        </div>
      )}

      {/* Floating Comparison Tray */}
      {comparedTrips.length > 0 && (
        <div
          role="region"
          aria-label={copy.compare.trayLabel}
          className="compare-tray"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--glacier-highlight)]">
                <GitCompareArrows className="size-4" aria-hidden="true" />
                <span>
                  {copy.compare.selectedCount.replace(
                    "{count}",
                    String(comparedTrips.length),
                  )}
                </span>
              </span>
              {comparedTrips.map((trip) => (
                <span
                  key={trip.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                >
                  <span className="max-w-[9rem] truncate">
                    {isHe ? trip.titleHe : trip.titleEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleCompare(trip.slug)}
                    aria-label={copy.compare.clear}
                    className="rounded-full p-0.5 text-slate-300 hover:bg-white/15 hover:text-white"
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </span>
              ))}
              {comparedTrips.length < 3 && (
                <span className="text-[11px] text-slate-300">
                  {copy.compare.maxHint}
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setComparedSlugs([]);
                  setMatrixOpen(false);
                }}
                className="rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                {copy.compare.clear}
              </button>
              <button
                type="button"
                onClick={() => setMatrixOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--glacier)] px-4 py-2 text-xs font-extrabold text-[var(--navy)] shadow-md transition hover:bg-[var(--glacier-highlight)]"
              >
                <GitCompareArrows className="size-3.5" aria-hidden="true" />
                <span>
                  {matrixOpen
                    ? copy.compare.hideMatrix
                    : copy.compare.compareNow}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
