"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { destinationImage } from "@/features/home/home-images";
import { TravelerTrustSidebarCard } from "@/components/ui/traveler-trust-sidebar-card";
import type { DestinationsCopy } from "@/features/destinations/destinations-copy";
import { ArrowRight, Filter, MapPin, Mountain, RotateCcw } from "lucide-react";

export interface DestinationExplorerItem {
  slug: string;
  nameEn: string;
  nameHe: string;
  descriptionEn: string;
  descriptionHe: string;
  heroImage: string | null;
  trips: Array<{
    id: string;
    slug: string;
    titleEn: string;
    titleHe: string;
    difficulty: string;
    bestSeasons: string;
  }>;
}

interface DestinationsExplorerClientProps {
  locale: Locale;
  destinations: DestinationExplorerItem[];
  copy: DestinationsCopy["explorer"];
  labels: {
    availableRoutes: string;
    exploreOne: string;
    exploreMany: string;
  };
}

const COORDS_BY_SLUG: Record<string, string> = {
  everest: "27°59'N · 86°55'E",
  annapurna: "28°35'N · 83°49'E",
  langtang: "28°12'N · 85°33'E",
};

export function DestinationsExplorerClient({
  locale,
  destinations,
  copy,
  labels,
}: DestinationsExplorerClientProps) {
  const isHe = locale === "he";
  const [selectedSlug, setSelectedSlug] = useState<string>("ALL");
  const [paceFilter, setPaceFilter] = useState<"ALL" | "MODERATE" | "HIGH">(
    "ALL",
  );
  const [seasonFilter, setSeasonFilter] = useState<
    "ALL" | "SPRING" | "AUTUMN" | "WINTER"
  >("ALL");

  const filtered = useMemo(() => {
    return destinations.filter((dest) => {
      if (selectedSlug !== "ALL" && dest.slug !== selectedSlug) return false;
      if (paceFilter !== "ALL") {
        const hasMatch = dest.trips.some((t) =>
          paceFilter === "MODERATE"
            ? t.difficulty === "EASY" || t.difficulty === "MODERATE"
            : t.difficulty === "CHALLENGING" || t.difficulty === "DEMANDING",
        );
        if (!hasMatch) return false;
      }
      if (seasonFilter !== "ALL") {
        const token =
          seasonFilter === "SPRING"
            ? /mar|apr|may|spring/i
            : seasonFilter === "AUTUMN"
              ? /sep|oct|nov|autumn/i
              : /dec|jan|feb|winter/i;
        const hasSeason = dest.trips.some((t) => token.test(t.bestSeasons));
        if (!hasSeason) return false;
      }
      return true;
    });
  }, [destinations, paceFilter, seasonFilter, selectedSlug]);

  const hasFilters =
    selectedSlug !== "ALL" || paceFilter !== "ALL" || seasonFilter !== "ALL";

  const resetAll = () => {
    setSelectedSlug("ALL");
    setPaceFilter("ALL");
    setSeasonFilter("ALL");
  };

  const pillClass = (active: boolean) =>
    `inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
      active
        ? "bg-[var(--navy-900)] text-[var(--glacier-400)] shadow-sm"
        : "border border-[var(--line)] bg-[var(--snow)] text-[var(--ink-700)] hover:border-[var(--blue-600)] hover:bg-[var(--glacier-100)]"
    }`;

  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 pb-14 sm:px-6 lg:px-10">
      <div className="discovery-grid relative z-10 -mt-6">
        {/* Sticky Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="surface-card space-y-5 p-5">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3.5">
              <div className="flex items-center gap-2">
                <Filter
                  className="size-4 text-[var(--blue-600)]"
                  aria-hidden="true"
                />
                <h2 className="editorial-heading text-base font-bold text-[var(--navy-900)]">
                  {isHe ? "בחירת אזור" : "Explore Regions"}
                </h2>
              </div>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--blue-600)] hover:text-[var(--navy-900)]"
                >
                  <RotateCcw className="size-3" />
                  <span>{copy.reset}</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-3">
              <Image
                src="/images/3d/himalayan-peak-island.png"
                alt=""
                width={56}
                height={56}
                unoptimized
                className="art-3d-float art-3d-cutout--soft size-13 shrink-0"
              />
              <p className="text-xs leading-snug font-medium text-[var(--ink-700)]">
                {isHe
                  ? "סננו לפי קצב, גובה ועונת השנה."
                  : "Pick your mountain corridor & ideal season."}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
                {copy.regionFilter}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSlug("ALL")}
                  className={pillClass(selectedSlug === "ALL")}
                >
                  {copy.allLabel}
                </button>
                {destinations.map((d) => (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => setSelectedSlug(d.slug)}
                    className={pillClass(selectedSlug === d.slug)}
                  >
                    {isHe ? d.nameHe : d.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--line)] pt-4">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
                {copy.paceFilter}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaceFilter("ALL")}
                  className={pillClass(paceFilter === "ALL")}
                >
                  {copy.allLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setPaceFilter("MODERATE")}
                  className={pillClass(paceFilter === "MODERATE")}
                >
                  {copy.easyModerate}
                </button>
                <button
                  type="button"
                  onClick={() => setPaceFilter("HIGH")}
                  className={pillClass(paceFilter === "HIGH")}
                >
                  {copy.highAlpine}
                </button>
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--line)] pt-4">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
                {copy.seasonFilter}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(["ALL", "SPRING", "AUTUMN", "WINTER"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeasonFilter(s)}
                    className={pillClass(seasonFilter === s)}
                  >
                    {s === "ALL"
                      ? copy.allLabel
                      : s === "SPRING"
                        ? copy.spring
                        : s === "AUTUMN"
                          ? copy.autumn
                          : copy.winter}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
              <Link
                href={`/${locale}/season-planner`}
                className="sd-btn sd-btn--outline sd-btn--sm w-full"
              >
                {copy.seasonPlannerLink}
              </Link>
              <Link
                href={`/${locale}/compare`}
                className="sd-btn sd-btn--outline sd-btn--sm w-full"
              >
                {copy.compareLink}
              </Link>
            </div>
          </div>

          <TravelerTrustSidebarCard
            locale={locale}
            artSrc="/images/3d/alpine-portal-pass.png"
          />
        </aside>

        {/* Destination Visual Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filtered.length > 0 ? (
            filtered.map((dest) => {
              const name = isHe ? dest.nameHe : dest.nameEn;
              const desc = isHe ? dest.descriptionHe : dest.descriptionEn;
              const heroPhoto = destinationImage(
                dest.slug,
                dest.heroImage,
                1000,
              );
              const coords = COORDS_BY_SLUG[dest.slug];

              return (
                <article
                  key={dest.slug}
                  className="surface-card group flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="relative h-60 w-full overflow-hidden bg-[var(--navy-900)]">
                      <Image
                        src={heroPhoto}
                        alt={name}
                        fill
                        sizes="(max-width: 768px) 100vw, 520px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-900)]/78 via-transparent to-transparent" />
                      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[var(--navy-900)]/70 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                          <MapPin
                            className="size-3 text-[var(--glacier-500)]"
                            aria-hidden="true"
                          />
                          {name}
                        </span>
                        <span className="sd-mono rounded-full bg-[var(--glacier-500)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--navy-900)] tabular-nums">
                          <bdi dir="ltr">{dest.trips.length}</bdi>{" "}
                          {isHe
                            ? dest.trips.length === 1
                              ? "מסלול"
                              : "מסלולים"
                            : dest.trips.length === 1
                              ? "route"
                              : "routes"}
                        </span>
                      </div>
                      {coords && (
                        <div className="absolute bottom-3 start-4">
                          <span
                            className="sd-mono rounded-full bg-[var(--navy-900)]/75 px-2.5 py-1 text-[10px] font-bold text-[var(--glacier-200)]"
                            dir="ltr"
                          >
                            {coords}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h2 className="editorial-heading text-2xl font-bold text-[var(--navy-900)]">
                        {name}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-sm text-[var(--ink-500)]">
                        {desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {dest.trips.map((t) => (
                          <Link
                            key={t.id}
                            href={`/${locale}/trips/${t.slug}`}
                            className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-3 py-1 text-[11px] font-semibold text-[var(--navy-900)] transition hover:border-[var(--glacier-500)] hover:bg-[var(--glacier-100)]"
                          >
                            {isHe ? t.titleHe : t.titleEn}
                          </Link>
                        ))}
                      </div>
                      <p className="sr-only">{labels.availableRoutes}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-1">
                    <Link
                      href={`/${locale}/destinations/${dest.slug}`}
                      className="sd-btn sd-btn--navy sd-btn--block justify-between"
                    >
                      <span>
                        {(dest.trips.length === 1
                          ? labels.exploreOne
                          : labels.exploreMany
                        ).replace("{count}", String(dest.trips.length))}
                      </span>
                      <ArrowRight className="size-3.5 text-[var(--glacier-400)] rtl:rotate-180" />
                    </Link>
                  </div>
                </article>
              );
            })
          ) : destinations.length === 0 ? (
            <div className="surface-card col-span-full p-10 text-center">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-[var(--ice-100)] text-[var(--blue-600)]">
                <Mountain className="size-6" aria-hidden="true" />
              </div>
              <h2 className="sd-h4 text-[var(--navy-900)]">
                {copy.unconfiguredTitle}
              </h2>
              <p className="sd-small sd-muted mt-2">{copy.unconfiguredDesc}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/${locale}/season-planner`}
                  className="sd-btn sd-btn--navy sd-btn--sm"
                >
                  {copy.seasonPlannerLink}
                </Link>
                <Link
                  href={`/${locale}/enquiry`}
                  className="sd-btn sd-btn--outline sd-btn--sm"
                >
                  {isHe ? "שליחת פנייה" : "Send Enquiry"}
                </Link>
              </div>
            </div>
          ) : (
            <div className="surface-card col-span-full p-10 text-center">
              <p className="text-sm font-semibold text-[var(--navy-900)]">
                {copy.emptyTitle}
              </p>
              <p className="sd-xs sd-muted mt-1">{copy.emptyDesc}</p>
              <button
                type="button"
                onClick={resetAll}
                className="sd-btn sd-btn--navy sd-btn--sm mt-4"
              >
                {copy.reset}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
