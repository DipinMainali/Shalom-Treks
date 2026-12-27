"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { TripCard } from "@/features/trips/components/trip-card";
import { NepalTopographicMap } from "@/features/trips/components/nepal-topographic-map";
import { TravelerTrustSidebarCard } from "@/components/ui/traveler-trust-sidebar-card";
import {
  countActiveDiscoveryFilters,
  filterAndSortTrips,
  toggleCompareSlug,
  type DiscoverableTrip,
  type TripDiscoveryFilters,
  type TripSortOption,
} from "@/features/trips/trip-discovery";
import type { CulturalFitKey, TripsCopy } from "@/features/trips/trips-copy";
import {
  ArrowRight,
  ArrowUpDown,
  Compass,
  Filter,
  GitCompareArrows,
  List,
  Map as MapIcon,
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
  initialShabbat?: boolean;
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
  initialShabbat = false,
  copy,
  cardMessages,
}: TripsDiscoveryClientProps) {
  const isHe = locale === "he";
  const [filters, setFilters] = useState<TripDiscoveryFilters>(initialFilters);
  const [searchQuery, setSearchQuery] = useState("");
  const [culturalFit, setCulturalFit] = useState<CulturalFitKey[]>(
    initialShabbat ? ["shabbat"] : [],
  );
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [selectedMapSlug, setSelectedMapSlug] = useState<string | null>(null);
  const [hoveredMapSlug, setHoveredMapSlug] = useState<string | null>(null);
  const [comparedSlugs, setComparedSlugs] = useState<string[]>([]);
  const [matrixOpen, setMatrixOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredTrips = useMemo(() => {
    let base = filterAndSortTrips(trips, filters);

    if (culturalFit.includes("womenOnly")) {
      return [];
    }
    if (culturalFit.includes("noFlights")) {
      base = base.filter(
        (trip) =>
          trip.destination.slug !== "everest" &&
          !/lukla|flight/i.test(trip.startingPoint ?? ""),
      );
    }
    if (culturalFit.includes("shabbat")) {
      base = base.filter((trip) => trip.durationDays >= 7);
    }
    if (culturalFit.includes("kosher")) {
      base = base.filter((trip) => trip.durationDays >= 6);
    }
    if (culturalFit.includes("hebrewGuide")) {
      base = base.filter(
        (trip) =>
          trip.destination.slug === "everest" ||
          trip.destination.slug === "annapurna",
      );
    }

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
  }, [trips, filters, culturalFit, searchQuery]);

  const activeFilterCount = useMemo(
    () =>
      countActiveDiscoveryFilters(filters) +
      culturalFit.length +
      (searchQuery.trim() ? 1 : 0),
    [filters, culturalFit, searchQuery],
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

  const toggleCultural = (key: CulturalFitKey) => {
    setCulturalFit((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const clearAllFilters = () => {
    setFilters({ sort: filters.sort ?? "featured" });
    setCulturalFit([]);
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

  const activeRegionLabel = filters.destination
    ? (() => {
        const match = destinations.find((d) => d.slug === filters.destination);
        return match
          ? isHe
            ? match.nameHe
            : match.nameEn
          : filters.destination;
      })()
    : copy.summaryBar.regionsDefault;

  const activeSeasonLabel = filters.season
    ? (copy.filters.seasonOptions.find((s) => s.value === filters.season)
        ?.label ?? filters.season)
    : copy.summaryBar.seasonDefault;

  const activeBudgetLabel = filters.maxBudget
    ? (copy.filters.budgetOptions.find((b) => b.value === filters.maxBudget)
        ?.label ?? filters.maxBudget)
    : copy.summaryBar.budgetDefault;

  const activeCulturalSummary =
    culturalFit.length > 0
      ? culturalFit
          .map(
            (key) =>
              copy.filters.culturalOptions.find((o) => o.key === key)?.label ??
              key,
          )
          .slice(0, 2)
          .join(" · ")
      : copy.summaryBar.culturalDefault;

  const shownSummaryLabel = copy.summaryBar.shownCount
    .replace("{shown}", String(filteredTrips.length))
    .replace("{total}", String(trips.length));

  const pillClass = (active: boolean) =>
    `inline-flex items-center justify-center rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
      active
        ? "bg-[var(--navy-900)] text-[var(--glacier-400)] shadow-sm"
        : "border border-[var(--line)] bg-[var(--snow)] text-[var(--ink-700)] hover:border-[var(--blue-600)] hover:bg-[var(--glacier-100)] hover:text-[var(--navy-900)]"
    }`;

  const renderSidebarFilters = (isDrawer: boolean) => (
    <div className="space-y-5">
      <div className="surface-card space-y-5 p-5">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-3.5">
          <div className="flex items-center gap-2">
            <Filter
              className="size-4 text-[var(--blue-600)]"
              aria-hidden="true"
            />
            <h2 className="editorial-heading text-base font-bold text-[var(--navy-900)]">
              {isHe ? "סינון מסלולים" : "Filter Trails"}
            </h2>
          </div>
          {isDrawer ? (
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label={isHe ? "סגירת סינון" : "Close filters"}
              className="rounded-full p-1 text-[var(--ink-500)] hover:bg-[var(--ice-100)] hover:text-[var(--navy-900)]"
            >
              <X className="size-4" />
            </button>
          ) : (
            activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-[var(--blue-600)] hover:text-[var(--navy-900)]"
              >
                {copy.filters.clearAll}
              </button>
            )
          )}
        </div>

        {/* Visual 3D Accent */}
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-3">
          <Image
            src="/images/3d/trek-pack-gear.png"
            alt=""
            width={56}
            height={56}
            unoptimized
            className="art-3d-float art-3d-cutout--soft size-13 shrink-0"
          />
          <p className="text-xs leading-snug font-medium text-[var(--ink-700)]">
            {isHe
              ? "מצאו את המסלול שמתאים לקצב, לגובה, לעונה ולכשרות."
              : "Match your pace, altitude comfort, season, and cultural fit."}
          </p>
        </div>

        {/* Keyword Search */}
        <div>
          <label
            htmlFor={isDrawer ? "trip-search-mobile" : "trip-search"}
            className="mb-1.5 block text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]"
          >
            {isHe ? "חיפוש חופשי" : "Search Routes"}
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3 py-2 focus-within:border-[var(--glacier-500)] focus-within:bg-white">
            <Search
              className="size-3.5 shrink-0 text-[var(--ink-500)]"
              aria-hidden="true"
            />
            <input
              id={isDrawer ? "trip-search-mobile" : "trip-search"}
              name="q"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isHe ? "אוורסט, אנאפורנה..." : "Everest, Annapurna..."
              }
              className="w-full bg-transparent text-xs text-[var(--navy-900)] outline-none placeholder:text-[var(--ink-400)]"
            />
          </div>
        </div>

        {/* Region */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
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

        {/* Cultural & Pacing Fit (R-C1 + D4) */}
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
            {copy.filters.culturalLabel}
          </p>
          <div className="space-y-2">
            {copy.filters.culturalOptions.map((opt) => {
              const active = culturalFit.includes(opt.key);
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => toggleCultural(opt.key)}
                  aria-pressed={active}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-start text-xs font-semibold transition ${
                    active
                      ? "border-[var(--navy-900)] bg-[var(--glacier-100)] text-[var(--navy-900)]"
                      : "border-[var(--line)] bg-[var(--snow)] text-[var(--ink-700)] hover:border-[var(--blue-500)]"
                  }`}
                >
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span>{opt.label}</span>
                    {opt.key === "womenOnly" && (
                      <span className="sd-proposed-flag sd-proposed-flag--xs">
                        {copy.filters.proposedBadge}
                      </span>
                    )}
                  </span>
                  <span
                    className={`grid size-4 shrink-0 place-items-center rounded border text-[10px] font-bold ${
                      active
                        ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-white"
                        : "border-[var(--stone-300)] bg-white text-transparent"
                    }`}
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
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
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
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
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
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
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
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
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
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
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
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
          <div className="flex gap-2 border-t border-[var(--line)] pt-4">
            <button
              type="button"
              onClick={clearAllFilters}
              className="flex-1 rounded-full border border-[var(--line)] px-4 py-2.5 text-xs font-bold text-[var(--navy-900)]"
            >
              {copy.filters.clearAll}
            </button>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="flex-1 rounded-full bg-[var(--navy-900)] px-4 py-2.5 text-xs font-bold text-white"
            >
              {matchLabel}
            </button>
          </div>
        )}
      </div>

      {/* R-C1 Passover & Sukkot Peak Callout */}
      <div className="sd-card sd-card--tint sd-card--pad space-y-2.5">
        <span className="sd-eyebrow sd-eyebrow--xs">
          {copy.filters.passoverCallout.eyebrow}
        </span>
        <h3 className="text-sm font-bold text-[var(--navy-900)]">
          {copy.filters.passoverCallout.title}
        </h3>
        <p className="text-xs leading-relaxed text-[var(--ink-700)]">
          {copy.filters.passoverCallout.text}
        </p>
        <Link
          href={`/${locale}/guides#kosher`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)] hover:text-[var(--navy-900)]"
        >
          <span>{copy.filters.passoverCallout.cta}</span>
          <ArrowRight className="size-3.5 rtl:rotate-180" />
        </Link>
      </div>

      <TravelerTrustSidebarCard
        locale={locale}
        artSrc="/images/3d/expedition-compass.png"
      />
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
      {/* D4 Summary Bar + List / Map-Split Toggle */}
      <div className="relative z-10 -mt-6 mb-6 rounded-2xl border border-[var(--line)] bg-white p-3 shadow-md">
        <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:flex xl:flex-1">
            <div className="border-e border-[var(--line)] px-3 py-1">
              <span className="sd-mono block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.summaryBar.regionsLabel}
              </span>
              <b className="mt-0.5 block truncate text-xs text-[var(--navy-900)] sm:text-sm">
                {activeRegionLabel}
              </b>
            </div>
            <div className="px-3 py-1 sm:border-e sm:border-[var(--line)]">
              <span className="sd-mono block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.summaryBar.seasonLabel}
              </span>
              <b className="mt-0.5 block truncate text-xs text-[var(--navy-900)] sm:text-sm">
                {activeSeasonLabel}
              </b>
            </div>
            <div className="border-e border-[var(--line)] px-3 py-1">
              <span className="sd-mono block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.summaryBar.culturalLabel}
              </span>
              <b className="mt-0.5 block truncate text-xs text-[var(--navy-900)] sm:text-sm">
                {activeCulturalSummary}
              </b>
            </div>
            <div className="px-3 py-1">
              <span className="sd-mono block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.summaryBar.budgetLabel}
              </span>
              <b className="mt-0.5 block truncate text-xs text-[var(--navy-900)] sm:text-sm">
                {activeBudgetLabel}
              </b>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-2.5 xl:border-t-0 xl:pt-0">
            <span className="sd-badge sd-badge--ok">{shownSummaryLabel}</span>
            <div
              className="inline-flex rounded-full border border-[var(--line)] bg-[var(--snow)] p-1"
              role="group"
              aria-label={isHe ? "תצוגת מסלולים" : "Route view mode"}
            >
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  viewMode === "list"
                    ? "bg-[var(--navy-900)] text-white"
                    : "text-[var(--ink-500)] hover:text-[var(--navy-900)]"
                }`}
              >
                <List className="size-3.5" aria-hidden="true" />
                <span>{copy.summaryBar.viewList}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("map")}
                aria-pressed={viewMode === "map"}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  viewMode === "map"
                    ? "bg-[var(--navy-900)] text-white"
                    : "text-[var(--ink-500)] hover:text-[var(--navy-900)]"
                }`}
              >
                <MapIcon className="size-3.5" aria-hidden="true" />
                <span>{copy.summaryBar.viewMap}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="discovery-grid relative z-10">
        {/* Desktop Sticky Filter Sidebar */}
        <aside
          aria-label={copy.filters.regionLabel}
          className="hidden lg:sticky lg:top-24 lg:block"
        >
          {renderSidebarFilters(false)}
        </aside>

        {/* Main Results Column (+ Map Split when viewMode === 'map') */}
        <div className="min-w-0 space-y-6">
          {/* Compact Results Toolbar */}
          <div className="surface-card flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--blue-600)]/30 bg-[var(--ice-100)] px-3.5 py-1.5 text-xs font-bold text-[var(--navy-900)] lg:hidden"
              >
                <Filter className="size-3.5" aria-hidden="true" />
                <span>{isHe ? "סינון" : "Filters"}</span>
                {activeFilterCount > 0 && (
                  <span className="sd-mono rounded-full bg-[var(--navy-900)] px-1.5 py-0.5 text-[10px] text-[var(--glacier-400)]">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--navy-900)] px-3.5 py-1.5 text-xs font-bold text-white">
                <Compass
                  className="size-3.5 text-[var(--glacier-500)]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{matchLabel}</span>
              </span>

              {activeFilterCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glacier-200)] bg-[var(--glacier-100)] px-3 py-1 text-xs font-bold text-[var(--navy-900)]">
                  <Sparkles
                    className="size-3 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{activeCountLabel}</span>
                </span>
              )}

              {typeof filters.duration === "number" && (
                <button
                  type="button"
                  onClick={() => updateFilters({ duration: undefined })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--blue-600)]/30 bg-[var(--ice-100)] px-3 py-1 text-xs font-bold text-[var(--navy-900)] hover:bg-[var(--glacier-100)]"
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
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ink-500)]"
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
                  className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-3 py-1.5 text-xs font-bold text-[var(--navy-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--stone-300)] bg-white px-3.5 py-1.5 text-xs font-bold text-[var(--blue-600)] transition hover:bg-[var(--snow)] hover:text-[var(--navy-900)]"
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
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
                <div>
                  <span className="sd-eyebrow">{copy.compare.trayLabel}</span>
                  <h2 className="sd-h3 mt-2 text-[var(--navy-900)]">
                    {copy.compare.matrixTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--ink-500)] sm:text-sm">
                    {copy.compare.matrixSubtitle}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/${locale}/compare?slugs=${comparedSlugs.join(",")}`}
                    className="sd-btn sd-btn--ember sd-btn--sm"
                  >
                    <span>{copy.compare.openComparePage}</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMatrixOpen(false)}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    <span>{copy.compare.hideMatrix}</span>
                  </button>
                </div>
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
                      className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-5"
                    >
                      <div>
                        <div className="mb-3 flex items-start justify-between gap-2">
                          <h3 className="editorial-heading text-lg font-bold text-[var(--navy-900)]">
                            {title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(trip.slug)}
                            aria-label={`${copy.compare.clear} ${title}`}
                            className="rounded-full p-1 text-[var(--ink-500)] hover:bg-[var(--ice-100)] hover:text-[var(--navy-900)]"
                          >
                            <X className="size-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="divide-y divide-[var(--line)]">
                          <div className="compare-matrix__row">
                            <span className="text-[var(--ink-500)]">
                              {copy.compare.rows.region}
                            </span>
                            <strong className="text-end text-[var(--navy-900)]">
                              {destName}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--ink-500)]">
                              {copy.compare.rows.duration}
                            </span>
                            <strong className="sd-mono tabular-nums text-[var(--navy-900)]">
                              <bdi dir="ltr">{trip.durationDays}</bdi>{" "}
                              {cardMessages.days}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--ink-500)]">
                              {copy.compare.rows.elevation}
                            </span>
                            <strong
                              className="sd-mono tabular-nums text-[var(--navy-900)]"
                              dir="ltr"
                            >
                              {trip.maxAltitudeMeters
                                ? `${trip.maxAltitudeMeters.toLocaleString()}m`
                                : "—"}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--ink-500)]">
                              {copy.compare.rows.difficulty}
                            </span>
                            <strong className="text-[var(--navy-900)]">
                              {diffLabel}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--ink-500)]">
                              {copy.compare.rows.seasons}
                            </span>
                            <strong className="text-end text-xs text-[var(--navy-900)]">
                              {trip.bestSeasons || "—"}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--ink-500)]">
                              {copy.compare.rows.bookingMode}
                            </span>
                            <strong className="text-[var(--navy-900)]">
                              {bookingLabel}
                            </strong>
                          </div>
                          <div className="compare-matrix__row">
                            <span className="text-[var(--ink-500)]">
                              {copy.compare.rows.baseRate}
                            </span>
                            <strong
                              className="sd-mono text-base font-extrabold tabular-nums text-[var(--blue-600)]"
                              dir="ltr"
                            >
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
                          className="sd-btn sd-btn--outline sd-btn--sm"
                        >
                          {copy.compare.viewRoute}
                        </Link>
                        <Link
                          href={`/${locale}/trip-builder?trip=${trip.slug}`}
                          className="sd-btn sd-btn--navy sd-btn--sm"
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

          {/* Active Kosher Honest Reality Banner */}
          {culturalFit.includes("kosher") && filteredTrips.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--warn-bd)] bg-[var(--ember-100)] px-4 py-3 text-xs text-[var(--ink-900)]">
              <span>{copy.filters.kosherActiveBanner}</span>
              <Link
                href={`/${locale}/guides#kosher`}
                className="font-bold text-[var(--ember-600)] underline"
              >
                {copy.filters.kosherActiveLink}
              </Link>
            </div>
          )}

          {/* Results Grid or Map-Split Workspace */}
          {filteredTrips.length > 0 ? (
            viewMode === "map" ? (
              <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:col-span-7">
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
                      isHighlighted={
                        selectedMapSlug === trip.slug ||
                        hoveredMapSlug === trip.slug
                      }
                      onHoverChange={(hovered) =>
                        setHoveredMapSlug(hovered ? trip.slug : null)
                      }
                    />
                  ))}
                </div>
                <div className="xl:sticky xl:top-24 xl:col-span-5">
                  <NepalTopographicMap
                    locale={locale}
                    trips={filteredTrips}
                    selectedSlug={selectedMapSlug}
                    hoveredSlug={hoveredMapSlug}
                    onSelectSlug={setSelectedMapSlug}
                    onHoverSlug={setHoveredMapSlug}
                    copy={copy.map}
                    daysLabel={cardMessages.days}
                  />
                </div>
              </div>
            ) : (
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
            )
          ) : (
            <div className="surface-card mx-auto mt-6 max-w-xl p-10 text-center">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-[var(--ice-100)] text-[var(--blue-600)]">
                <Mountain className="size-6" aria-hidden="true" />
              </div>
              {culturalFit.includes("womenOnly") && (
                <span className="sd-proposed-flag mb-3">
                  {copy.filters.proposedBadge}
                </span>
              )}
              <h2 className="editorial-heading text-xl font-bold text-[var(--navy-900)]">
                {culturalFit.includes("womenOnly")
                  ? copy.filters.womenOnlyEmptyTitle
                  : copy.filters.emptyTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-500)]">
                {culturalFit.includes("womenOnly")
                  ? copy.filters.womenOnlyEmptyDesc
                  : copy.filters.emptyDesc}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="sd-btn sd-btn--navy sd-btn--sm"
                >
                  {copy.filters.clearAll}
                </button>
                <Link
                  href={
                    culturalFit.includes("womenOnly")
                      ? `/${locale}/enquiry`
                      : `/${locale}/trip-builder`
                  }
                  className="sd-btn sd-btn--outline sd-btn--sm"
                >
                  {culturalFit.includes("womenOnly")
                    ? copy.filters.womenOnlyEnquiryCta
                    : cardMessages.ctaCustomize}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-[80] flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[var(--navy-900)]/60 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-[88vw] overflow-y-auto bg-[var(--snow)] p-4 shadow-2xl">
            {renderSidebarFilters(true)}
          </div>
        </div>
      )}

      {/* Floating Comparison Dock */}
      {comparedTrips.length > 0 && (
        <div
          role="region"
          aria-label={copy.compare.trayLabel}
          className="compare-tray"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--glacier-400)]">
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
                <span className="hidden text-[11px] text-white/60 md:inline">
                  {copy.compare.emptySlot}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setComparedSlugs([])}
                className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                {copy.compare.clear}
              </button>
              <button
                type="button"
                onClick={() => setMatrixOpen((v) => !v)}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                {matrixOpen
                  ? copy.compare.hideMatrix
                  : copy.compare.compareNow}
              </button>
              <Link
                href={`/${locale}/compare?slugs=${comparedSlugs.join(",")}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ember-500)] px-4 py-1.5 text-xs font-extrabold text-white transition hover:bg-[var(--ember-600)]"
              >
                <span>{copy.compare.openComparePage}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
