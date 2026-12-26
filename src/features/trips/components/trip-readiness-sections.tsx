import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { GuidesContent } from "@/features/content/guides-content";
import type { TripsCopy } from "@/features/trips/trips-copy";
import {
  AlertTriangle,
  ArrowRight,
  Backpack,
  Check,
  FileCheck2,
  HeartPulse,
  Mountain,
  Sun,
  Utensils,
} from "lucide-react";

interface ItineraryPoint {
  dayNumber: number;
  titleEn: string;
  titleHe: string;
  altitudeMeters: number | null;
}

interface TripReadinessSectionsProps {
  locale: Locale;
  destinationSlug: string;
  maxAltitudeMeters: number | null;
  bestSeasons: string;
  inclusionsText: string | null;
  itineraryDays: ItineraryPoint[];
  guides: GuidesContent;
  copy: TripsCopy["detail"];
}

export function TripReadinessSections({
  locale,
  destinationSlug,
  maxAltitudeMeters,
  bestSeasons,
  inclusionsText,
  itineraryDays,
  guides,
  copy,
}: TripReadinessSectionsProps) {
  const isHe = locale === "he";

  const altitudeDays = itineraryDays.filter(
    (d): d is ItineraryPoint & { altitudeMeters: number } =>
      typeof d.altitudeMeters === "number" && d.altitudeMeters > 0,
  );

  const highestDayAlt = altitudeDays.reduce(
    (max, day) => Math.max(max, day.altitudeMeters),
    maxAltitudeMeters ?? 0,
  );
  const scaleCeiling = Math.max(highestDayAlt, 1000);

  const permitBundle =
    copy.permitsByDestination[destinationSlug] ??
    copy.permitsByDestination.annapurna;

  const isHighAltitude = (maxAltitudeMeters ?? 0) >= 4500;
  const seasonalAdvice = isHighAltitude
    ? copy.seasonalAdvisory.highAltitudeNote
    : copy.seasonalAdvisory.moderateAltitudeNote;

  const inclusionSnippets = (inclusionsText ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3);

  return (
    <>
      {/* Band A: Altitude Safety & Elevation Profile (Dark) */}
      <section className="sec sec--dark sec--dark-to-soft">
        <div className="container-home">
          <div className="sec__head">
            <span className="sec-eyebrow">{copy.altitudeSection.eyebrow}</span>
            <h2 className="sec-title">{copy.altitudeSection.title}</h2>
            <p className="sec-sub">{copy.altitudeSection.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Visual Elevation Profile from ItineraryDay.altitudeMeters */}
            <div className="elevation-profile lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--glacier-highlight)]">
                  <Mountain className="size-4" aria-hidden="true" />
                  <span>{copy.altitudeSection.chartHeading}</span>
                </div>
                {maxAltitudeMeters && (
                  <span className="rounded-full border border-[var(--glacier)]/40 bg-[var(--glacier)]/15 px-3 py-1 font-mono text-xs font-bold text-[var(--glacier-highlight)] tabular-nums">
                    {copy.altitudeSection.peakLabel}:{" "}
                    {maxAltitudeMeters.toLocaleString()}m
                  </span>
                )}
              </div>

              {altitudeDays.length > 0 ? (
                <div
                  className="elevation-profile__bars"
                  role="list"
                  aria-label={copy.altitudeSection.chartHeading}
                >
                  {altitudeDays.map((day) => {
                    const heightPct = Math.max(
                      18,
                      Math.round((day.altitudeMeters / scaleCeiling) * 100),
                    );
                    const dayTitle = isHe ? day.titleHe : day.titleEn;
                    return (
                      <div
                        key={day.dayNumber}
                        role="listitem"
                        title={`${copy.altitudeSection.dayLabel} ${day.dayNumber}: ${dayTitle} (${day.altitudeMeters.toLocaleString()}m)`}
                        className="elevation-profile__track"
                      >
                        <span className="font-mono text-[10px] font-bold text-[var(--glacier-highlight)] tabular-nums">
                          {day.altitudeMeters.toLocaleString()}m
                        </span>
                        <div className="flex h-32 w-full items-end">
                          <div
                            className="elevation-profile__bar"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-slate-300 tabular-nums">
                          {isHe
                            ? `י${day.dayNumber}`
                            : `D${day.dayNumber}`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm leading-relaxed text-slate-200">
                  {copy.altitudeSection.noProfileNote}
                </div>
              )}

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--glacier)]/25 bg-white/5 p-3.5 text-xs text-slate-200">
                <AlertTriangle
                  className="mt-0.5 size-4 shrink-0 text-[var(--glacier)]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-white">
                    {guides.altitude.warningTitle}:
                  </strong>{" "}
                  {guides.altitude.warningText}
                </span>
              </div>
            </div>

            {/* Acclimatization Pillars from guides-content.ts */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {guides.altitude.pillars.map((pillar) => (
                <div key={pillar.title} className="surface-glass-dark p-5">
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--glacier)]/30 bg-[var(--glacier)]/15 text-[var(--glacier-highlight)]">
                      <HeartPulse className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-bold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-200/85">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band B: Permits, Seasons, Packing & Israeli Readiness (Soft Light) */}
      <section className="sec sec--light-soft">
        <div className="container-home">
          <div className="sec__head">
            <span className="sec-eyebrow">{copy.readinessGrid.eyebrow}</span>
            <h2 className="sec-title">{copy.readinessGrid.title}</h2>
            <p className="sec-sub">{copy.readinessGrid.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* 1. Permits Card */}
            <article className="surface-card flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                    <FileCheck2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[var(--navy)] px-3 py-1 text-[10px] font-bold uppercase text-[var(--glacier-highlight)]">
                    {permitBundle.regionLabel}
                  </span>
                </div>

                <h3 className="editorial-heading text-xl font-semibold text-[var(--navy)]">
                  {copy.readinessGrid.permitsTitle}
                </h3>

                <div className="mt-4 space-y-3">
                  {permitBundle.permits.map((permit) => (
                    <div
                      key={permit.code}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[var(--navy)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--glacier-highlight)]">
                          {permit.code}
                        </span>
                        <strong className="text-xs font-bold text-[var(--navy)]">
                          {permit.name}
                        </strong>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--secondary-text)]">
                        {permit.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {inclusionSnippets.length > 0 && (
                  <div className="mt-4 border-t border-[var(--border-color)] pt-3">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--mountain-blue)]">
                      {copy.readinessGrid.inclusionsMatchLabel}
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-[var(--primary-text)]">
                      {inclusionSnippets.map((item) => (
                        <li key={item} className="flex items-center gap-1.5">
                          <Check
                            className="size-3.5 shrink-0 text-[var(--mountain-blue)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <p className="mt-4 rounded-xl border border-[var(--mountain-blue)]/20 bg-[var(--ice-blue)]/45 p-3 text-[11px] leading-relaxed text-[var(--navy)]">
                {copy.readinessGrid.permitsNote}
              </p>
            </article>

            {/* 2. Seasonal Weather & Packing Card */}
            <article className="surface-card flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                    <Sun className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[var(--mountain-blue)]/25 bg-[var(--cloud-white)] px-3 py-1 text-[11px] font-bold text-[var(--mountain-blue)]">
                    {bestSeasons}
                  </span>
                </div>

                <h3 className="editorial-heading text-xl font-semibold text-[var(--navy)]">
                  {copy.readinessGrid.seasonalTitle}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-[var(--secondary-text)]">
                  {seasonalAdvice}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--secondary-text)]">
                  {copy.seasonalAdvisory.generalLayersNote}
                </p>

                <div className="mt-4 space-y-2.5 border-t border-[var(--border-color)] pt-4">
                  {guides.packing.categories.map((cat) => (
                    <div key={cat.title}>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--navy)]">
                        <Backpack
                          className="size-3.5 text-[var(--mountain-blue)]"
                          aria-hidden="true"
                        />
                        <span>{cat.title}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--secondary-text)]">
                        {cat.items[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/${locale}/guides#packing`}
                className="sec-link mt-5 text-xs"
              >
                <span>{copy.readinessGrid.packingLink}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </article>

            {/* 3. Israeli & Kosher Readiness Card */}
            <article className="surface-card flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--navy)] text-[var(--glacier-highlight)]">
                    <Utensils className="size-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="editorial-heading text-xl font-semibold text-[var(--navy)]">
                  {copy.readinessGrid.israeliTitle}
                </h3>

                <div className="mt-4 space-y-3">
                  {guides.kosher.points.slice(0, 3).map((point) => (
                    <div
                      key={point.title}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-3.5"
                    >
                      <strong className="block text-xs font-bold text-[var(--navy)]">
                        {point.title}
                      </strong>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--secondary-text)]">
                        {point.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/${locale}/guides#kosher`}
                className="sec-link mt-5 text-xs"
              >
                <span>{copy.readinessGrid.guidesLink}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
