"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mountain,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DepartureOption,
  TripBuilderCopy,
  TripOption,
} from "@/features/trip-builder/trip-builder-copy";

interface StepRouteSelectProps {
  trips: TripOption[];
  departures: DepartureOption[];
  selectedTripSlug: string;
  locale: Locale;
  copy: TripBuilderCopy;
  onSelectTrip: (slug: string) => void;
  onSelectAndContinue: (slug: string) => void;
}

export function StepRouteSelect({
  trips,
  departures,
  selectedTripSlug,
  locale,
  copy,
  onSelectTrip,
  onSelectAndContinue,
}: StepRouteSelectProps) {
  const isHe = locale === "he";
  const [destinationFilter, setDestinationFilter] = useState<string>("ALL");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("ALL");

  const destinations = useMemo(() => {
    const map = new Map<string, { key: string; label: string }>();
    for (const trip of trips) {
      const key = trip.destination.slug || trip.destination.nameEn;
      if (!map.has(key)) {
        map.set(key, {
          key,
          label: isHe ? trip.destination.nameHe : trip.destination.nameEn,
        });
      }
    }
    return Array.from(map.values());
  }, [trips, isHe]);

  const difficulties = useMemo(() => {
    return Array.from(new Set(trips.map((t) => t.difficulty)));
  }, [trips]);

  const filteredTrips = useMemo(() => {
    return trips.filter((t) => {
      const destKey = t.destination.slug || t.destination.nameEn;
      const matchesDest =
        destinationFilter === "ALL" || destKey === destinationFilter;
      const matchesDiff =
        difficultyFilter === "ALL" || t.difficulty === difficultyFilter;
      return matchesDest && matchesDiff;
    });
  }, [trips, destinationFilter, difficultyFilter]);

  const departureCountByTrip = useMemo(() => {
    const counts = new Map<string, number>();
    for (const dep of departures) {
      if (dep.status !== "CANCELLED" && dep.seatsRemaining > 0) {
        counts.set(dep.tripSlug, (counts.get(dep.tripSlug) ?? 0) + 1);
      }
    }
    return counts;
  }, [departures]);

  function getBookingCue(bookingMode?: string): string {
    switch (bookingMode) {
      case "INSTANT":
        return copy.step1.instantBookableCue;
      case "ENQUIRY_ONLY":
        return copy.step1.customQuoteCue;
      default:
        return copy.step1.hybridQuoteCue;
    }
  }

  return (
    <section className="surface-card p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="eyebrow">
            {copy.stepWord} 1 {copy.stepOfTotal}
          </span>
          <h2 className="editorial-heading mt-1.5 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
            {copy.steps[1].title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--secondary-text)] sm:text-sm">
            {copy.steps[1].description}
          </p>
        </div>
        <Badge className="bg-[var(--ice-blue)] text-[var(--navy)]">
          {filteredTrips.length} {copy.step1.routesCountSuffix}
        </Badge>
      </div>

      {/* Destination & Difficulty Filter Chips */}
      <div className="mb-6 space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/60 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDestinationFilter("ALL")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              destinationFilter === "ALL"
                ? "bg-[var(--navy)] text-white shadow-xs"
                : "border border-[var(--border-color)] bg-white text-[var(--navy)] hover:border-[var(--mountain-blue)]"
            }`}
          >
            {copy.step1.allDestinations}
          </button>
          {destinations.map((dest) => {
            const active = destinationFilter === dest.key;
            return (
              <button
                key={dest.key}
                type="button"
                onClick={() => setDestinationFilter(dest.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-[var(--navy)] text-white shadow-xs"
                    : "border border-[var(--border-color)] bg-white text-[var(--navy)] hover:border-[var(--mountain-blue)]"
                }`}
              >
                {dest.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-color)]/70 pt-3">
          <button
            type="button"
            onClick={() => setDifficultyFilter("ALL")}
            className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
              difficultyFilter === "ALL"
                ? "bg-[var(--mountain-blue)] text-white"
                : "border border-[var(--border-color)] bg-white text-[var(--secondary-text)] hover:text-[var(--navy)]"
            }`}
          >
            {copy.step1.allDifficulties}
          </button>
          {difficulties.map((diff) => {
            const active = difficultyFilter === diff;
            const label = copy.step1.difficultyLabels[diff] ?? diff;
            return (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  active
                    ? "bg-[var(--mountain-blue)] text-white"
                    : "border border-[var(--border-color)] bg-white text-[var(--secondary-text)] hover:text-[var(--navy)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Trip Cards Grid */}
      {filteredTrips.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/50 p-8 text-center">
          <p className="text-sm font-semibold text-[var(--navy)]">
            {copy.step1.noMatchingRoutes}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setDestinationFilter("ALL");
              setDifficultyFilter("ALL");
            }}
            className="mt-4 rounded-full border-[var(--border-color)] bg-white text-xs font-bold text-[var(--navy)]"
          >
            {copy.step1.resetFilters}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filteredTrips.map((trip) => {
            const isSelected = trip.slug === selectedTripSlug;
            const title = isHe ? trip.titleHe : trip.titleEn;
            const dest = isHe
              ? trip.destination.nameHe
              : trip.destination.nameEn;
            const summary = isHe ? trip.summaryHe : trip.summaryEn;
            const diffLabel =
              copy.step1.difficultyLabels[trip.difficulty] ?? trip.difficulty;
            const openDepartures = departureCountByTrip.get(trip.slug) ?? 0;

            return (
              <article
                key={trip.slug}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-start transition-all ${
                  isSelected
                    ? "border-[var(--glacier)] bg-[var(--glacier)]/[0.06] ring-2 ring-[var(--glacier)]/40 shadow-lg"
                    : "border-[var(--border-color)] bg-white hover:-translate-y-0.5 hover:border-[var(--mountain-blue)]/40 hover:shadow-md"
                }`}
              >
                {/* Clickable Card Top */}
                <button
                  type="button"
                  onClick={() => onSelectTrip(trip.slug)}
                  className="flex flex-1 flex-col text-start"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-[var(--navy)]">
                    {trip.imageUrl && (
                      <Image
                        src={trip.imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/90 via-[var(--navy)]/25 to-transparent" />
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--navy)]/80 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white backdrop-blur-md">
                        {dest}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--glacier)] px-2.5 py-1 text-[10px] font-extrabold text-[var(--navy)] shadow">
                          <CheckCircle2 className="size-3" />
                          {copy.step1.selectedBadge}
                        </span>
                      )}
                    </div>

                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-white">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--glacier-highlight)]">
                        <span>
                          {trip.durationDays} {copy.step1.daysLabel}
                        </span>
                        {trip.maxAltitudeMeters && (
                          <span className="inline-flex items-center gap-1">
                            <Mountain className="size-3" />
                            {trip.maxAltitudeMeters.toLocaleString()}m
                          </span>
                        )}
                      </div>
                      <div className="text-end">
                        <span className="block font-mono text-base font-black text-white">
                          {formatMoney(
                            createMoney(trip.basePriceCents, "USD"),
                            locale,
                          )}
                        </span>
                        <span className="block text-[10px] text-slate-200">
                          {copy.step1.perPersonLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[var(--navy)] group-hover:text-[var(--mountain-blue)]">
                        {title}
                      </h3>
                      <span className="shrink-0 rounded-md bg-[var(--ice-blue)]/70 px-2 py-0.5 text-[10px] font-bold text-[var(--navy)]">
                        {diffLabel}
                      </span>
                    </div>

                    {summary && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--secondary-text)]">
                        {summary}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--cloud-white)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--mountain-blue)]">
                        <Sparkles className="size-3 text-[var(--glacier)]" />
                        {getBookingCue(trip.bookingMode)}
                      </span>
                      {openDepartures > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--navy)]/6 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--navy)]">
                          <Calendar className="size-3 text-[var(--mountain-blue)]" />
                          {openDepartures} {copy.step1.scheduledDeparturesCue}
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                {/* Explicit Select & Continue Action */}
                <div className="border-t border-[var(--border-color)]/70 px-4 py-3">
                  <Button
                    type="button"
                    onClick={() => onSelectAndContinue(trip.slug)}
                    className={`h-9 w-full rounded-full text-xs font-bold transition-all ${
                      isSelected
                        ? "bg-[var(--navy)] text-white hover:bg-[var(--mountain-blue)]"
                        : "bg-[var(--ice-blue)] text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
                    }`}
                  >
                    <span>
                      {isSelected
                        ? copy.step1.selectedAndContinue
                        : copy.step1.selectAndContinue}
                    </span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
