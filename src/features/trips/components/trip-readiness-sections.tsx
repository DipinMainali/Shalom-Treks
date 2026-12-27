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
  const altitudeDays = itineraryDays.filter(
    (d): d is ItineraryPoint & { altitudeMeters: number } =>
      typeof d.altitudeMeters === "number" && d.altitudeMeters > 0,
  );

  const highestDayAlt = altitudeDays.reduce(
    (max, day) => Math.max(max, day.altitudeMeters),
    maxAltitudeMeters ?? 0,
  );
  const scaleCeiling = Math.max(Math.ceil(highestDayAlt / 1000) * 1000, 3000);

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

  // Build SVG coordinates for the Altitude Profile Chart (D5)
  const svgWidth = 680;
  const svgHeight = 220;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 34;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const chartPoints = altitudeDays.map((day, idx) => {
    const x =
      altitudeDays.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (altitudeDays.length - 1)) * plotW;
    const y =
      padTop + plotH - Math.min(1, day.altitudeMeters / scaleCeiling) * plotH;
    return { ...day, x: Math.round(x), y: Math.round(y) };
  });

  const polylinePts = chartPoints.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath =
    chartPoints.length > 1
      ? `M${chartPoints[0].x},${chartPoints[0].y} ` +
        chartPoints
          .slice(1)
          .map((p) => `L${p.x},${p.y}`)
          .join(" ") +
        ` L${chartPoints[chartPoints.length - 1].x},${padTop + plotH} L${chartPoints[0].x},${padTop + plotH} Z`
      : "";

  const y3000 = padTop + plotH - (3000 / scaleCeiling) * plotH;

  return (
    <>
      {/* Band A: Altitude Safety & Elevation Profile (Dark, D5) */}
      <section id="altitude" className="sec sec--dark sec--dark-to-soft">
        <div className="container-home">
          <div className="sec__head">
            <span className="sec-eyebrow">{copy.altitudeSection.eyebrow}</span>
            <h2 className="sec-title">{copy.altitudeSection.title}</h2>
            <p className="sec-sub">{copy.altitudeSection.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Inline SVG Altitude Profile Chart */}
            <div className="elevation-profile lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--glacier-400)]">
                  <Mountain className="size-4" aria-hidden="true" />
                  <span>{copy.altitudeSection.chartHeading}</span>
                </div>
                {maxAltitudeMeters && (
                  <span className="sd-mono rounded-full border border-[var(--glacier-500)]/40 bg-[var(--glacier-500)]/15 px-3 py-1 text-xs font-bold text-[var(--glacier-200)] tabular-nums">
                    {copy.altitudeSection.peakLabel}:{" "}
                    <bdi dir="ltr">{maxAltitudeMeters.toLocaleString()} m</bdi>
                  </span>
                )}
              </div>

              {chartPoints.length > 0 ? (
                <div className="mt-5" dir="ltr">
                  <svg
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    className="block w-full overflow-visible"
                    role="img"
                    aria-label={copy.altitudeSection.chartHeading}
                  >
                    <defs>
                      <linearGradient
                        id="sdTripAltGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#4fc3e0"
                          stopOpacity="0.38"
                        />
                        <stop
                          offset="100%"
                          stopColor="#4fc3e0"
                          stopOpacity="0.02"
                        />
                      </linearGradient>
                    </defs>

                    {/* Grid lines */}
                    {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                      const gy = Math.round(padTop + plotH * (1 - ratio));
                      const meters = Math.round(scaleCeiling * ratio);
                      return (
                        <g key={ratio}>
                          <line
                            x1={padLeft}
                            y1={gy}
                            x2={svgWidth - padRight}
                            y2={gy}
                            stroke="rgb(255 255 255 / 0.12)"
                            strokeWidth="1"
                          />
                          <text
                            x={padLeft - 6}
                            y={gy + 3}
                            textAnchor="end"
                            fill="rgb(255 255 255 / 0.58)"
                            fontSize="10"
                            fontFamily="monospace"
                          >
                            {meters.toLocaleString()}m
                          </text>
                        </g>
                      );
                    })}

                    {/* 3,000m AMS watch threshold */}
                    {scaleCeiling >= 3000 && (
                      <line
                        x1={padLeft}
                        y1={y3000}
                        x2={svgWidth - padRight}
                        y2={y3000}
                        stroke="#7fd6ec"
                        strokeOpacity="0.45"
                        strokeDasharray="4 4"
                      />
                    )}

                    {/* Area + Polyline */}
                    {areaPath && <path d={areaPath} fill="url(#sdTripAltGrad)" />}
                    {chartPoints.length > 1 && (
                      <polyline
                        points={polylinePts}
                        fill="none"
                        stroke="#7fd6ec"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {/* Day nodes */}
                    {chartPoints.map((pt) => {
                      const isPeak = pt.altitudeMeters === highestDayAlt;
                      return (
                        <g key={pt.dayNumber}>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isPeak ? 6 : 4.5}
                            fill={isPeak ? "#e8603c" : "#0b1628"}
                            stroke={isPeak ? "#ffffff" : "#7fd6ec"}
                            strokeWidth="2.2"
                          />
                          <text
                            x={pt.x}
                            y={padTop + plotH + 18}
                            textAnchor="middle"
                            fill={isPeak ? "#f08566" : "rgb(255 255 255 / 0.65)"}
                            fontSize="10"
                            fontWeight={isPeak ? "700" : "500"}
                            fontFamily="monospace"
                          >
                            {`D${pt.dayNumber}`}
                          </text>
                          {isPeak && (
                            <text
                              x={pt.x}
                              y={Math.max(14, pt.y - 11)}
                              textAnchor="middle"
                              fill="#fde8e1"
                              fontSize="10"
                              fontWeight="700"
                              fontFamily="monospace"
                            >
                              {`${pt.altitudeMeters.toLocaleString()}m`}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm leading-relaxed text-slate-200">
                  {copy.altitudeSection.noProfileNote}
                </div>
              )}

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--glacier-500)]/25 bg-white/5 p-3.5 text-xs text-slate-200">
                <AlertTriangle
                  className="mt-0.5 size-4 shrink-0 text-[var(--ember-400)]"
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

            {/* Acclimatization Pillars */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {guides.altitude.pillars.map((pillar) => (
                <div key={pillar.title} className="surface-glass-dark p-5">
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--glacier-500)]/30 bg-[var(--glacier-500)]/15 text-[var(--glacier-400)]">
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
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--ice-100)] text-[var(--blue-600)]">
                    <FileCheck2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[var(--navy-900)] px-3 py-1 text-[10px] font-bold uppercase text-[var(--glacier-400)]">
                    {permitBundle.regionLabel}
                  </span>
                </div>

                <h3 className="editorial-heading text-xl font-semibold text-[var(--navy-900)]">
                  {copy.readinessGrid.permitsTitle}
                </h3>

                <div className="mt-4 space-y-3">
                  {permitBundle.permits.map((permit) => (
                    <div
                      key={permit.code}
                      className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="sd-mono rounded-md bg-[var(--navy-900)] px-2 py-0.5 text-[10px] font-bold text-[var(--glacier-400)]"
                          dir="ltr"
                        >
                          {permit.code}
                        </span>
                        <strong className="text-xs font-bold text-[var(--navy-900)]">
                          {permit.name}
                        </strong>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
                        {permit.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {inclusionSnippets.length > 0 && (
                  <div className="mt-4 border-t border-[var(--line)] pt-3">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--blue-600)]">
                      {copy.readinessGrid.inclusionsMatchLabel}
                    </span>
                    <ul className="mt-2 space-y-1 text-xs text-[var(--ink-900)]">
                      {inclusionSnippets.map((item) => (
                        <li key={item} className="flex items-center gap-1.5">
                          <Check
                            className="size-3.5 shrink-0 text-[var(--blue-600)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <p className="mt-4 rounded-xl border border-[var(--glacier-200)] bg-[var(--glacier-100)] p-3 text-[11px] leading-relaxed text-[var(--navy-900)]">
                {copy.readinessGrid.permitsNote}
              </p>
            </article>

            {/* 2. Seasonal Weather & Packing Card */}
            <article className="surface-card flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--ice-100)] text-[var(--blue-600)]">
                    <Sun className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-3 py-1 text-[11px] font-bold text-[var(--blue-600)]">
                    {bestSeasons}
                  </span>
                </div>

                <h3 className="editorial-heading text-xl font-semibold text-[var(--navy-900)]">
                  {copy.readinessGrid.seasonalTitle}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-500)]">
                  {seasonalAdvice}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-500)]">
                  {copy.seasonalAdvisory.generalLayersNote}
                </p>

                <div className="mt-4 space-y-2.5 border-t border-[var(--line)] pt-4">
                  {guides.packing.categories.map((cat) => (
                    <div key={cat.title}>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--navy-900)]">
                        <Backpack
                          className="size-3.5 text-[var(--blue-600)]"
                          aria-hidden="true"
                        />
                        <span>{cat.title}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ink-500)]">
                        {cat.items[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/${locale}/packing-list`}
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
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--navy-900)] text-[var(--glacier-400)]">
                    <Utensils className="size-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="editorial-heading text-xl font-semibold text-[var(--navy-900)]">
                  {copy.readinessGrid.israeliTitle}
                </h3>

                <div className="mt-4 space-y-3">
                  {guides.kosher.points.slice(0, 3).map((point) => (
                    <div
                      key={point.title}
                      className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-3.5"
                    >
                      <strong className="block text-xs font-bold text-[var(--navy-900)]">
                        {point.title}
                      </strong>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)]">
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
