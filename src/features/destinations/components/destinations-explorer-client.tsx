"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { destinationImage } from "@/features/home/home-images";
import { TravelerTrustSidebarCard } from "@/components/ui/traveler-trust-sidebar-card";
import { ArrowRight, Filter, MapPin, RotateCcw } from "lucide-react";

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
  labels: {
    availableRoutes: string;
    exploreOne: string;
    exploreMany: string;
  };
}

export function DestinationsExplorerClient({
  locale,
  destinations,
  labels,
}: DestinationsExplorerClientProps) {
  const isHe = locale === "he";
  const [selectedSlug, setSelectedSlug] = useState<string>("ALL");
  const [paceFilter, setPaceFilter] = useState<"ALL" | "MODERATE" | "HIGH">("ALL");
  const [seasonFilter, setSeasonFilter] = useState<"ALL" | "SPRING" | "AUTUMN" | "WINTER">("ALL");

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
        ? "bg-[var(--navy)] text-[var(--glacier-highlight)] shadow-sm"
        : "border border-[var(--border-color)] bg-[var(--cloud-white)] text-[var(--navy)]/85 hover:border-[var(--mountain-blue)] hover:bg-[var(--ice-blue)]/70"
    }`;

  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 pb-14 sm:px-6 lg:px-10">
      <div className="discovery-grid relative z-10 -mt-6">
        {/* Sticky Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="surface-card space-y-5 p-5">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3.5">
              <div className="flex items-center gap-2">
                <Filter className="size-4 text-[var(--mountain-blue)]" aria-hidden="true" />
                <h2 className="editorial-heading text-base font-bold text-[var(--navy)]">
                  {isHe ? "בחירת אזור" : "Explore Regions"}
                </h2>
              </div>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
                >
                  <RotateCcw className="size-3" />
                  <span>{isHe ? "איפוס" : "Reset"}</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-3">
              <Image
                src="/images/3d/himalayan-peak-island.png"
                alt=""
                width={56}
                height={56}
                unoptimized
                className="art-3d-float art-3d-cutout--soft size-13 shrink-0"
              />
              <p className="text-xs font-medium leading-snug text-[var(--navy)]/80">
                {isHe
                  ? "סננו לפי קצב, גובה ועונת השנה."
                  : "Pick your mountain corridor & ideal season."}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                {isHe ? "אזור" : "Region"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSlug("ALL")}
                  className={pillClass(selectedSlug === "ALL")}
                >
                  {isHe ? "הכל" : "All"}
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

            <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                {isHe ? "רמת מאמץ" : "Trail Pace"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaceFilter("ALL")}
                  className={pillClass(paceFilter === "ALL")}
                >
                  {isHe ? "הכל" : "All"}
                </button>
                <button
                  type="button"
                  onClick={() => setPaceFilter("MODERATE")}
                  className={pillClass(paceFilter === "MODERATE")}
                >
                  {isHe ? "קל / בינוני" : "Easy / Moderate"}
                </button>
                <button
                  type="button"
                  onClick={() => setPaceFilter("HIGH")}
                  className={pillClass(paceFilter === "HIGH")}
                >
                  {isHe ? "מאתגר / גבוה" : "High Alpine"}
                </button>
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                {isHe ? "עונה מומלצת" : "Season"}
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
                      ? isHe
                        ? "הכל"
                        : "All"
                      : s === "SPRING"
                        ? isHe
                          ? "אביב"
                          : "Spring"
                        : s === "AUTUMN"
                          ? isHe
                            ? "סתיו"
                            : "Autumn"
                          : isHe
                            ? "חורף"
                            : "Winter"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <TravelerTrustSidebarCard
            locale={locale}
            artSrc="/images/3d/alpine-portal-pass.png"
          />
        </aside>

        {/* Destination Visual Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filtered.map((dest) => {
            const name = isHe ? dest.nameHe : dest.nameEn;
            const desc = isHe ? dest.descriptionHe : dest.descriptionEn;
            const heroPhoto = destinationImage(dest.slug, dest.heroImage, 1000);

            return (
              <article
                key={dest.slug}
                className="surface-card group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative h-60 w-full overflow-hidden bg-[var(--navy)]">
                    <Image
                      src={heroPhoto}
                      alt={name}
                      fill
                      sizes="(max-width: 768px) 100vw, 520px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/78 via-transparent to-transparent" />
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[var(--navy)]/65 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                        <MapPin
                          className="size-3 text-[var(--glacier)]"
                          aria-hidden="true"
                        />
                        {name}
                      </span>
                      <span className="rounded-full bg-[var(--glacier)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--navy)] tabular-nums">
                        {dest.trips.length}{" "}
                        {isHe
                          ? dest.trips.length === 1
                            ? "מסלול"
                            : "מסלולים"
                          : dest.trips.length === 1
                            ? "route"
                            : "routes"}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="editorial-heading text-2xl font-bold text-[var(--navy)]">
                      {name}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--secondary-text)]">
                      {desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {dest.trips.map((t) => (
                        <Link
                          key={t.id}
                          href={`/${locale}/trips/${t.slug}`}
                          className="rounded-full border border-[var(--border-color)] bg-[var(--cloud-white)] px-3 py-1 text-[11px] font-semibold text-[var(--navy)] transition hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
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
                    className="flex items-center justify-between rounded-full bg-[var(--navy)] px-5 py-3 text-xs font-bold text-white transition-all hover:bg-[var(--mountain-blue)]"
                  >
                    <span>
                      {(dest.trips.length === 1
                        ? labels.exploreOne
                        : labels.exploreMany
                      ).replace("{count}", String(dest.trips.length))}
                    </span>
                    <ArrowRight className="size-3.5 text-[var(--glacier-highlight)] rtl:rotate-180" />
                  </Link>
                </div>
              </article>
            );
          })}
          {filtered.length === 0 && (
            <div className="surface-card col-span-full p-10 text-center">
              <p className="text-sm font-semibold text-[var(--navy)]">
                {isHe
                  ? "לא נמצאו אזורים התואמים לסינון הנוכחי."
                  : "No regions match your current filters."}
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-4 rounded-full bg-[var(--navy)] px-5 py-2 text-xs font-bold text-white"
              >
                {isHe ? "איפוס סינון" : "Reset Filters"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
