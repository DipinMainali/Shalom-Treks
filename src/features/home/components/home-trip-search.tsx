"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowRight, Clock3, Compass, Mountain, RotateCcw } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

export interface SearchTrip {
  destinationSlug: string;
  categorySlug: string;
  durationDays: number;
}

interface HomeTripSearchProps {
  locale: Locale;
  messages: {
    searchLabel: string;
    searchDestination: string;
    searchAnyDestination: string;
    searchTripType: string;
    searchAnyTripType: string;
    searchDuration: string;
    searchAnyDuration: string;
    searchButton: string;
    day: string;
    days: string;
  };
  copy: {
    heading: string;
    subheading: string;
    resultsMany: string;
    resultsOne: string;
    resultsNone: string;
    reset: string;
  };
  destinations: Array<{ slug: string; nameEn: string; nameHe: string }>;
  categories: Array<{ slug: string; nameEn: string; nameHe: string }>;
  durations: number[];
  trips: SearchTrip[];
}

/**
 * Trip search with live match counts computed from the real trip catalogue.
 * Still a plain GET form, so it works without JavaScript.
 */
export function HomeTripSearch({
  locale,
  messages,
  copy,
  destinations,
  categories,
  durations,
  trips,
}: HomeTripSearchProps) {
  const isHe = locale === "he";
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");

  const matchCount = useMemo(
    () =>
      trips.filter(
        (trip) =>
          (!destination || trip.destinationSlug === destination) &&
          (!category || trip.categorySlug === category) &&
          (!duration || trip.durationDays === Number(duration)),
      ).length,
    [trips, destination, category, duration],
  );

  const isFiltered = Boolean(destination || category || duration);
  const resultText =
    matchCount === 0
      ? copy.resultsNone
      : matchCount === 1
        ? copy.resultsOne
        : copy.resultsMany.replace("{count}", String(matchCount));

  const fields = [
    {
      name: "destination",
      icon: Mountain,
      label: messages.searchDestination,
      any: messages.searchAnyDestination,
      value: destination,
      onChange: setDestination,
      options: destinations.map((d) => ({
        value: d.slug,
        label: isHe ? d.nameHe : d.nameEn,
      })),
    },
    {
      name: "category",
      icon: Compass,
      label: messages.searchTripType,
      any: messages.searchAnyTripType,
      value: category,
      onChange: setCategory,
      options: categories.map((c) => ({
        value: c.slug,
        label: isHe ? c.nameHe : c.nameEn,
      })),
    },
    {
      name: "duration",
      icon: Clock3,
      label: messages.searchDuration,
      any: messages.searchAnyDuration,
      value: duration,
      onChange: setDuration,
      options: durations.map((d) => ({
        value: String(d),
        label: `${d} ${d === 1 ? messages.day : messages.days}`,
      })),
    },
  ];

  return (
    <div className="hs-shell">
      <div className="hs-glow" aria-hidden="true" />
      <form
        action={`/${locale}/trips`}
        method="get"
        role="search"
        aria-label={messages.searchLabel}
        className="hs"
      >
        <div className="hs__head">
          <div>
            <h2 className="hs__title">{copy.heading}</h2>
            <p className="hs__sub">{copy.subheading}</p>
          </div>
          <div
            className="hs__result"
            data-empty={matchCount === 0}
            aria-live="polite"
          >
            <span className="hs__pulse" aria-hidden="true" />
            {resultText}
          </div>
        </div>

        <div className="hs__grid">
          {fields.map((field, index) => {
            const Icon = field.icon;
            return (
              <label
                key={field.name}
                className="hs__field"
                data-filled={Boolean(field.value)}
                style={{ "--i": index } as CSSProperties}
              >
                <span className="hs__icon">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="hs__control">
                  <span className="hs__label">{field.label}</span>
                  <select
                    name={field.name}
                    value={field.value}
                    onChange={(event) => field.onChange(event.target.value)}
                  >
                    <option value="">{field.any}</option>
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
            );
          })}

          <div className="hs__actions">
            {isFiltered && (
              <button
                type="button"
                className="hs__reset"
                onClick={() => {
                  setDestination("");
                  setCategory("");
                  setDuration("");
                }}
                aria-label={copy.reset}
                title={copy.reset}
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
            )}
            <button type="submit" className="hs__submit">
              <span>{messages.searchButton}</span>
              <ArrowRight className="hs__arrow size-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
