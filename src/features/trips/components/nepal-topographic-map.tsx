"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { tripImage } from "@/features/home/home-images";
import type { DiscoverableTrip } from "@/features/trips/trip-discovery";
import type { TripsCopy } from "@/features/trips/trips-copy";
import { ArrowRight, Layers, Maximize2, Minus, Plus, Sliders, X } from "lucide-react";

interface NepalTopographicMapProps {
  locale: Locale;
  trips: DiscoverableTrip[];
  selectedSlug: string | null;
  hoveredSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onHoverSlug: (slug: string | null) => void;
  copy: TripsCopy["map"];
  daysLabel: string;
}

interface PinPosition {
  xPct: number;
  yPct: number;
}

const PIN_BY_SLUG: Record<string, PinPosition> = {
  "poon-hill-sunrise": { xPct: 24, yPct: 45 },
  "annapurna-circuit": { xPct: 19, yPct: 33 },
  "annapurna-base-camp": { xPct: 21, yPct: 38 },
  "mardi-himal": { xPct: 26, yPct: 42 },
  "manaslu-circuit": { xPct: 41, yPct: 35 },
  "langtang-valley": { xPct: 58, yPct: 38 },
  "everest-base-camp": { xPct: 82, yPct: 33 },
  "gokyo-lakes": { xPct: 77, yPct: 30 },
  "everest-panorama": { xPct: 80, yPct: 43 },
};

const PIN_BY_DESTINATION: Record<string, PinPosition> = {
  annapurna: { xPct: 21, yPct: 36 },
  manaslu: { xPct: 41, yPct: 35 },
  langtang: { xPct: 58, yPct: 38 },
  everest: { xPct: 82, yPct: 34 },
};

export function NepalTopographicMap({
  locale,
  trips,
  selectedSlug,
  hoveredSlug,
  onSelectSlug,
  onHoverSlug,
  copy,
  daysLabel,
}: NepalTopographicMapProps) {
  const isHe = locale === "he";
  const [zoom, setZoom] = useState(1);
  const [popupDismissed, setPopupDismissed] = useState(false);

  const pinEntries = useMemo(() => {
    const destCounts: Record<string, number> = {};
    return trips.map((trip) => {
      const destSlug = trip.destination.slug;
      const seen = destCounts[destSlug] ?? 0;
      destCounts[destSlug] = seen + 1;

      const base =
        PIN_BY_SLUG[trip.slug] ??
        PIN_BY_DESTINATION[destSlug] ?? { xPct: 50, yPct: 42 };
      const offsetX = PIN_BY_SLUG[trip.slug] ? 0 : (seen % 2 === 0 ? -4 : 5) * seen;
      const offsetY = PIN_BY_SLUG[trip.slug] ? 0 : (seen % 3) * 6;

      return {
        trip,
        xPct: Math.min(88, Math.max(12, base.xPct + offsetX)),
        yPct: Math.min(62, Math.max(18, base.yPct + offsetY)),
      };
    });
  }, [trips]);

  const activeTrip = useMemo(() => {
    if (popupDismissed) return null;
    if (selectedSlug) {
      return trips.find((t) => t.slug === selectedSlug) ?? trips[0] ?? null;
    }
    if (hoveredSlug) {
      return trips.find((t) => t.slug === hoveredSlug) ?? trips[0] ?? null;
    }
    return trips[0] ?? null;
  }, [trips, selectedSlug, hoveredSlug, popupDismissed]);

  return (
    <div className="space-y-4">
      <div className="sd-map-box relative min-h-[34rem] lg:min-h-[42rem]">
        {/* Map controls */}
        <div className="absolute start-4 top-4 z-10 flex flex-col items-start gap-2">
          <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-white/95 shadow-md">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="grid size-9 place-items-center border-b border-[var(--line)] text-[var(--navy-900)] hover:bg-[var(--snow)]"
            >
              <Plus className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="grid size-9 place-items-center border-b border-[var(--line)] text-[var(--navy-900)] hover:bg-[var(--snow)]"
            >
              <Minus className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPopupDismissed(false);
              }}
              aria-label={copy.resetZoom}
              title={copy.resetZoom}
              className="grid size-9 place-items-center text-[var(--navy-900)] hover:bg-[var(--snow)]"
            >
              <Maximize2 className="size-3.5" />
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[var(--navy-900)] shadow-sm">
            <Layers className="size-3.5 text-[var(--blue-600)]" aria-hidden="true" />
            <span>{copy.topoLabel}</span>
          </span>
        </div>

        {/* Map Legend */}
        <div className="absolute end-4 top-4 z-10 hidden flex-col gap-1.5 rounded-2xl border border-white/80 bg-white/92 p-3 text-[11px] text-[var(--ink-700)] shadow-md backdrop-blur-md sm:flex">
          <div className="sd-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
            {copy.legendTitle}
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 rounded-full bg-[var(--ember-500)]" />
            <span>{copy.legendSelected}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 rounded-full bg-[var(--glacier-500)]" />
            <span>{copy.legendHovered}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0 w-4 border-t-2 border-dashed border-[var(--blue-500)]" />
            <span>{copy.legendRoute}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-xs bg-[var(--navy-900)]" />
            <span>{copy.legendHub}</span>
          </div>
        </div>

        {/* Scalable Map Canvas */}
        <div
          dir="ltr"
          className="relative h-[34rem] w-full overflow-hidden transition-transform duration-300 lg:h-[42rem]"
          style={{ transform: `scale(${zoom})`, transformOrigin: "center 40%" }}
        >
          <svg
            viewBox="0 0 560 680"
            preserveAspectRatio="xMidYMid slice"
            className="block h-full w-full"
            role="img"
            aria-label={copy.title}
          >
            <defs>
              <linearGradient id="sdMapBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dce5ef" />
                <stop offset="35%" stopColor="#e9eef5" />
                <stop offset="72%" stopColor="#f7f8fa" />
                <stop offset="100%" stopColor="#e7e2da" />
              </linearGradient>
              <radialGradient id="sdHaloAnn" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e8603c" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#e8603c" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sdHaloEv" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4fc3e0" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#4fc3e0" stopOpacity="0" />
              </radialGradient>
              <pattern
                id="sdGridPat"
                width="80"
                height="80"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 80 0 L 0 0 0 80"
                  fill="none"
                  stroke="#c3cfdd"
                  strokeWidth="0.6"
                  strokeDasharray="2 4"
                />
              </pattern>
            </defs>

            <rect width="560" height="680" fill="url(#sdMapBg)" />
            <rect width="560" height="680" fill="url(#sdGridPat)" opacity="0.6" />

            {/* Topographic Contours */}
            <g fill="none" strokeLinecap="round">
              <path
                d="M-20,130 C55,170 130,180 205,215 C280,250 350,230 430,285 C490,325 530,310 585,335"
                stroke="#ffffff"
                strokeWidth="22"
                opacity="0.55"
              />
              <path
                d="M-20,175 C60,215 135,235 215,270 C295,305 365,295 445,345 C500,380 540,370 585,395"
                stroke="#c6eef8"
                strokeWidth="1.5"
                opacity="0.85"
              />
              <path
                d="M-20,230 C65,275 140,295 225,330 C305,365 375,355 455,405 C510,440 545,435 585,460"
                stroke="#9fdcee"
                strokeWidth="1.2"
                opacity="0.7"
              />
              <path
                d="M-20,300 C70,350 150,365 235,405 C320,445 390,440 470,485 C520,512 555,508 585,535"
                stroke="#c3cfdd"
                strokeWidth="1.2"
                opacity="0.75"
              />
              <path
                d="M-20,385 C75,435 165,450 255,490 C340,530 410,535 490,570 C535,590 565,595 585,610"
                stroke="#d6cfc4"
                strokeWidth="1.2"
                opacity="0.7"
              />
            </g>

            {/* Glacial Rivers */}
            <g fill="none" stroke="#7fd6ec" strokeWidth="2" opacity="0.68">
              <path d="M105,215 C98,275 90,340 114,415" />
              <path d="M225,220 C230,290 215,365 238,440" />
              <path d="M320,260 C312,320 300,385 288,450" />
              <path d="M465,250 C460,305 450,355 438,425" />
            </g>

            {/* Corridor Halos */}
            <circle cx="118" cy="255" r="88" fill="url(#sdHaloAnn)" />
            <circle cx="460" cy="245" r="92" fill="url(#sdHaloEv)" />

            {/* Region Labels */}
            <text
              x="114"
              y="165"
              fontSize="11"
              fontWeight="800"
              letterSpacing="2"
              fill="#a3304f"
              textAnchor="middle"
            >
              ANNAPURNA
            </text>
            <text
              x="228"
              y="195"
              fontSize="10"
              fontWeight="800"
              letterSpacing="1.8"
              fill="#24476b"
              textAnchor="middle"
            >
              MANASLU
            </text>
            <text
              x="325"
              y="222"
              fontSize="10"
              fontWeight="800"
              letterSpacing="1.8"
              fill="#24476b"
              textAnchor="middle"
            >
              LANGTANG
            </text>
            <text
              x="462"
              y="178"
              fontSize="11"
              fontWeight="800"
              letterSpacing="2"
              fill="#0b1628"
              textAnchor="middle"
            >
              EVEREST · KHUMBU
            </text>

            {/* Connecting Flight / Road Links from Kathmandu */}
            <path
              d="M298,445 Q390,390 448,325"
              fill="none"
              stroke="#3a6690"
              strokeWidth="1.6"
              strokeDasharray="4 5"
              opacity="0.8"
            />
            <path
              d="M292,450 Q205,455 122,400"
              fill="none"
              stroke="#5d6878"
              strokeWidth="1.4"
              strokeDasharray="3 5"
              opacity="0.65"
            />
            <path
              d="M298,440 Q306,360 322,285"
              fill="none"
              stroke="#5d6878"
              strokeWidth="1.4"
              strokeDasharray="3 5"
              opacity="0.65"
            />

            {/* Route Traces */}
            <path
              d="M118,395 C112,352 96,315 106,278 C110,258 114,242 116,225"
              fill="none"
              stroke={
                activeTrip?.destination.slug === "annapurna"
                  ? "#e8603c"
                  : "#3a6690"
              }
              strokeWidth={activeTrip?.destination.slug === "annapurna" ? "4" : "2.5"}
              strokeDasharray="7 4"
              strokeLinecap="round"
            />
            <path
              d="M312,300 C318,280 326,268 338,252"
              fill="none"
              stroke={
                activeTrip?.destination.slug === "langtang"
                  ? "#e8603c"
                  : "#3a6690"
              }
              strokeWidth={activeTrip?.destination.slug === "langtang" ? "4" : "2.5"}
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
            <path
              d="M448,325 C456,298 452,276 468,255 C480,240 478,218 486,204"
              fill="none"
              stroke={
                activeTrip?.destination.slug === "everest"
                  ? "#4fc3e0"
                  : "#0b1628"
              }
              strokeWidth={activeTrip?.destination.slug === "everest" ? "4.2" : "2.8"}
              strokeDasharray="7 4"
              strokeLinecap="round"
            />

            {/* Peaks */}
            <g fontSize="9.5" fill="#0b1628">
              <polygon points="106,192 113,204 99,204" fill="#0b1628" />
              <text x="106" y="185" textAnchor="middle" fontWeight="700">
                Annapurna I · 8,091m
              </text>
              <polygon points="326,216 332,227 320,227" fill="#0b1628" />
              <polygon points="484,195 493,210 475,210" fill="#0b1628" />
              <text x="482" y="189" textAnchor="middle" fontWeight="700">
                Everest · 8,849m
              </text>
            </g>

            {/* City Hubs */}
            <g>
              <rect
                x="291"
                y="439"
                width="12"
                height="12"
                rx="3"
                fill="#0b1628"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x="297"
                y="468"
                fontSize="11.5"
                fontWeight="800"
                fill="#0b1628"
                textAnchor="middle"
              >
                Kathmandu (1,400 m)
              </text>

              <rect
                x="112"
                y="390"
                width="10"
                height="10"
                rx="2"
                fill="#0b1628"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x="117"
                y="416"
                fontSize="11"
                fontWeight="800"
                fill="#0b1628"
                textAnchor="middle"
              >
                Pokhara (822 m)
              </text>
            </g>
          </svg>

          {/* Interactive HTML Pins */}
          {pinEntries.map(({ trip, xPct, yPct }) => {
            const isSelected = activeTrip?.slug === trip.slug;
            const isHovered = hoveredSlug === trip.slug && !isSelected;
            const shortPrice = formatMoney(
              createMoney(trip.basePriceCents, "USD"),
              locale,
            );
            const title = isHe ? trip.titleHe : trip.titleEn;

            return (
              <button
                key={trip.id}
                type="button"
                onClick={() => {
                  setPopupDismissed(false);
                  onSelectSlug(trip.slug);
                }}
                onMouseEnter={() => onHoverSlug(trip.slug)}
                onMouseLeave={() => onHoverSlug(null)}
                style={{
                  left: `${xPct}%`,
                  top: `${yPct}%`,
                  transform: "translate(-50%, -100%)",
                }}
                className={`absolute z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-bold shadow-md transition-all ${
                  isSelected
                    ? "z-20 border-white bg-[var(--ember-500)] text-white ring-4 ring-[var(--ember-500)]/25"
                    : isHovered
                      ? "z-20 border-[var(--glacier-400)] bg-[var(--navy-900)] text-white ring-4 ring-[var(--glacier-500)]/25"
                      : "border-[var(--navy-900)] bg-white text-[var(--navy-900)] hover:border-[var(--ember-500)]"
                }`}
              >
                <bdi dir="auto" className="max-w-[7.5rem] truncate">
                  {title}
                </bdi>
                <b className="sd-mono" dir="ltr">
                  {shortPrice}
                </b>
              </button>
            );
          })}
        </div>

        {/* Active Route Popup Preview */}
        {activeTrip ? (
          <div className="absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-white bg-white/95 p-4 shadow-2xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setPopupDismissed(true);
                onSelectSlug(null);
              }}
              aria-label="Close preview"
              className="absolute end-3 top-3 grid size-7 place-items-center rounded-full border border-[var(--line)] bg-[var(--snow)] text-[var(--ink-500)] hover:text-[var(--navy-900)]"
            >
              <X className="size-3.5" />
            </button>

            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative h-28 overflow-hidden rounded-xl bg-[var(--navy-900)] sm:h-auto sm:w-36 sm:shrink-0">
                <Image
                  src={tripImage(activeTrip.slug, activeTrip.featuredImage, 480)}
                  alt={isHe ? activeTrip.titleHe : activeTrip.titleEn}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
                <span className="sd-badge sd-badge--dark absolute start-2 top-2 text-[10px]">
                  {isHe
                    ? activeTrip.destination.nameHe
                    : activeTrip.destination.nameEn}
                </span>
              </div>

              <div className="flex min-w-0 flex-col gap-2.5 pe-6">
                <div>
                  <span className="sd-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ember-600)]">
                    {copy.selectedBadge}
                  </span>
                  <h3 className="sd-h4 truncate text-[var(--navy-900)]">
                    {isHe ? activeTrip.titleHe : activeTrip.titleEn}
                  </h3>
                </div>

                {/* Mini SVG Elevation Sparkline */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3 py-2">
                  <svg
                    width="128"
                    height="26"
                    viewBox="0 0 128 26"
                    className="shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d="M2,23 L20,19 L40,16 L60,11 L82,7 L102,4 L126,22"
                      fill="none"
                      stroke="#e8603c"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="102" cy="4" r="3" fill="#e8603c" />
                  </svg>
                  <div className="text-end">
                    <div className="sd-mono text-xs font-bold text-[var(--navy-900)]" dir="ltr">
                      {activeTrip.maxAltitudeMeters
                        ? `${activeTrip.maxAltitudeMeters.toLocaleString()} m`
                        : "—"}
                    </div>
                    <div className="text-[10px] text-[var(--ink-500)]">
                      {activeTrip.durationDays} {daysLabel}
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div
                      className="sd-mono text-lg font-bold text-[var(--navy-900)]"
                      dir="ltr"
                    >
                      {formatMoney(
                        createMoney(activeTrip.basePriceCents, "USD"),
                        locale,
                      )}
                    </div>
                    <div className="text-[10px] text-[var(--ink-500)]">
                      {copy.allInLabel}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/${locale}/trips/${activeTrip.slug}`}
                      className="sd-btn sd-btn--outline sd-btn--sm"
                    >
                      <span>{copy.viewDayByDay}</span>
                      <ArrowRight className="size-3.5 rtl:rotate-180" />
                    </Link>
                    <Link
                      href={`/${locale}/trip-builder?trip=${activeTrip.slug}`}
                      className="sd-btn sd-btn--ember sd-btn--sm"
                    >
                      <Sliders className="size-3.5" />
                      <span>{copy.customizeBtn}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute inset-x-4 bottom-4 z-20 rounded-xl border border-[var(--line)] bg-white/95 px-4 py-3 text-xs text-[var(--ink-700)] shadow-md">
            {copy.emptyMapHint}
          </div>
        )}
      </div>

      {/* Live Tracker Concept Teaser beneath map (O1 Proposed) */}
      <Link
        href={`/${locale}/tracker`}
        className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--navy-900)] px-4 py-3.5 text-white transition hover:bg-[var(--navy-800)]"
      >
        <div className="flex items-center gap-2.5 text-xs">
          <span className="sd-dot sd-dot--live" aria-hidden="true" />
          <span>{copy.trackerTeaser}</span>
        </div>
        <span className="sd-proposed-flag">{copy.trackerBadge}</span>
      </Link>
    </div>
  );
}
