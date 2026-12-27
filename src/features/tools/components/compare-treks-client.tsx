"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Plus, ShieldCheck, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import {
  formatLocalizedCurrencyUsd,
  getTrekImageUrl,
  type CuratedTrek,
  type SeasonSuitability,
} from "@/features/tools/data/curated-treks";

const MONTH_LETTERS_EN = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const MONTH_LETTERS_HE = ["י", "פ", "מ", "א", "מ", "י", "י", "א", "ס", "א", "נ", "ד"];

function mapYForAltitude(meters: number): number {
  const clamped = Math.max(1000, Math.min(6000, meters));
  // 6000m -> y=14, 1000m -> y=78
  return Math.round(78 - ((clamped - 1000) / 5000) * 64);
}

function buildAltitudeSvgPoints(curve: number[]): string {
  if (curve.length === 0) return "";
  return curve
    .map((alt, i) => {
      const x = Math.round(26 + (i / Math.max(1, curve.length - 1)) * 216);
      const y = mapYForAltitude(alt);
      return `${x},${y}`;
    })
    .join(" ");
}

function heatCellStyle(state: SeasonSuitability): { bg: string; fg: string } {
  switch (state) {
    case "peak":
      return { bg: "var(--glacier-500)", fg: "var(--navy-950)" };
    case "good":
      return { bg: "var(--glacier-200)", fg: "var(--navy-900)" };
    case "fair":
      return { bg: "var(--ice-100)", fg: "var(--blue-600)" };
    case "cold":
      return { bg: "var(--ice-100)", fg: "var(--ink-500)" };
    case "avoid":
      return { bg: "var(--ember-100)", fg: "var(--ember-600)" };
  }
}

export function CompareTreksClient({
  locale,
  copy,
  common,
  treks,
  initialSlugs,
}: {
  locale: Locale;
  copy: ToolsCopy["compare"];
  common: ToolsCopy["common"];
  treks: CuratedTrek[];
  initialSlugs: string[];
}) {
  const isHe = locale === "he";
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() => {
    const uniqueInitial = Array.from(new Set(initialSlugs));
    const valid = uniqueInitial.filter((s) => treks.some((t) => t.slug === s));
    if (valid.length >= 2) return valid.slice(0, 3);
    const merged = [...valid];
    for (const t of treks) {
      if (merged.length >= 3) break;
      if (!merged.includes(t.slug)) merged.push(t.slug);
    }
    return merged;
  });
  const [highlightBest, setHighlightBest] = useState<boolean>(true);
  const [diffsOnly, setDiffsOnly] = useState<boolean>(false);

  const selectedTreks = useMemo(
    () =>
      selectedSlugs
        .map((s) => treks.find((t) => t.slug === s))
        .filter((t): t is CuratedTrek => Boolean(t)),
    [selectedSlugs, treks],
  );

  const unselectedTreks = useMemo(
    () => treks.filter((t) => !selectedSlugs.includes(t.slug)),
    [selectedSlugs, treks],
  );

  const removeSlot = (slug: string) => {
    if (selectedSlugs.length <= 2) return;
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
  };

  const addOrReplaceSlot = (slug: string) => {
    if (selectedSlugs.includes(slug)) return;
    if (selectedSlugs.length < 3) {
      setSelectedSlugs((prev) => [...prev, slug]);
    } else {
      setSelectedSlugs((prev) => [prev[0], prev[1], slug]);
    }
  };

  // Objective row winners
  const shortestDays = Math.min(...selectedTreks.map((t) => t.durationDays));
  const lowestSleep = Math.min(...selectedTreks.map((t) => t.sleepMaxMeters));
  const easiestDiff = Math.min(...selectedTreks.map((t) => t.difficultyLevel));
  const lowestPrice = Math.min(...selectedTreks.map((t) => t.priceUsd));
  const lowestCrowd = Math.min(...selectedTreks.map((t) => t.crowdPct));

  const allSameFlightRisk =
    new Set(selectedTreks.map((t) => t.flightDelayRisk)).size <= 1;
  const allSameKosher =
    new Set(selectedTreks.map((t) => t.kosherFit)).size <= 1;
  const allSameDays =
    new Set(selectedTreks.map((t) => t.durationDays)).size <= 1;
  const allSameDifficulty =
    new Set(selectedTreks.map((t) => t.difficultyLevel)).size <= 1;
  const allSamePermits =
    new Set(selectedTreks.map((t) => t.permitsEn)).size <= 1;
  const allSameCrowds =
    new Set(selectedTreks.map((t) => t.crowdPct)).size <= 1;
  const allSameTips =
    new Set(selectedTreks.map((t) => t.suggestedTipUsd)).size <= 1;

  const colCount = selectedTreks.length;

  return (
    <div className="w-full">
      {/* ================= SLOT & TOGGLE BAR ================= */}
      <section className="sd-container pt-8">
        <div className="sd-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="sd-mono text-xs font-bold uppercase text-[var(--ink-500)]">
              <bdi dir="ltr">{selectedTreks.length} / 3</bdi> {copy.slotsLabel}
            </span>
            {selectedTreks.map((t, idx) => (
              <span
                key={t.slug}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--stone-300)] bg-[var(--snow)] py-1 pe-1.5 ps-2.5 text-xs font-bold text-[var(--navy-900)]"
              >
                <span className="sd-mono grid size-5 place-items-center rounded-full bg-[var(--navy-900)] text-[10px] text-white">
                  {idx + 1}
                </span>
                <span>{isHe ? t.titleHe : t.titleEn}</span>
                {selectedTreks.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeSlot(t.slug)}
                    aria-label={isHe ? `הסר ${t.titleHe}` : `Remove ${t.titleEn}`}
                    className="grid size-5 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--ink-500)] hover:text-[var(--navy-900)]"
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                )}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setHighlightBest((p) => !p)}
              className={`sd-chip cursor-pointer ${highlightBest ? "sd-chip--active" : ""}`}
            >
              <Check className="size-3.5" aria-hidden="true" />
              <span>{copy.highlightToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setDiffsOnly((p) => !p)}
              className={`sd-chip cursor-pointer ${diffsOnly ? "sd-chip--active" : ""}`}
            >
              <span>{copy.diffsOnlyToggle}</span>
            </button>
          </div>
        </div>

        {/* Swap Shelf */}
        {unselectedTreks.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-[var(--stone-300)] bg-white px-4 py-3">
            <span className="text-xs font-bold text-[var(--navy-900)]">
              {copy.addSwapLabel}
            </span>
            {unselectedTreks.map((t) => (
              <button
                key={t.slug}
                type="button"
                onClick={() => addOrReplaceSlot(t.slug)}
                className="sd-chip cursor-pointer text-xs hover:border-[var(--navy-900)]"
              >
                <Plus className="size-3" aria-hidden="true" />
                <span>
                  {isHe ? t.titleHe : t.titleEn} (
                  <bdi dir="ltr">{t.durationDays}d · ${t.priceUsd}</bdi>)
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* ================= COMPARISON MATRIX ================= */}
      <section className="sd-container py-8">
        <div className="overflow-x-auto rounded-[28px] border border-[var(--line)] bg-white shadow-xl">
          <div className="min-w-[820px]">
            {/* Matrix Header */}
            <div
              className="grid border-b-2 border-[var(--navy-900)] bg-white"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="flex flex-col justify-end gap-2 border-e border-[var(--line)] bg-[var(--snow)] p-5">
                <span className="sd-eyebrow">{copy.matrixEyebrow}</span>
                <b className="text-lg text-[var(--navy-900)]">{copy.matrixTitle}</b>
                <p className="sd-xs sd-muted">{copy.matrixSub}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)]">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  <span>{copy.licensedNote}</span>
                </span>
              </div>

              {selectedTreks.map((t) => (
                <div
                  key={t.slug}
                  className="flex flex-col gap-3 border-e border-[var(--line)] p-5 last:border-e-0"
                >
                  <div className="relative h-36 overflow-hidden rounded-xl">
                    <Image
                      src={getTrekImageUrl(t, 700)}
                      alt={isHe ? t.titleHe : t.titleEn}
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="sd-eyebrow">
                      {isHe ? t.regionHe : t.regionEn}
                    </span>
                    <h2 className="sd-h3 mt-1 text-xl text-[var(--navy-900)]">
                      {isHe ? t.titleHe : t.titleEn}
                    </h2>
                  </div>
                  <div className="mt-auto flex items-baseline justify-between gap-2 border-t border-dashed border-[var(--line)] pt-3">
                    <div>
                      <span className="sd-mono text-2xl font-bold text-[var(--navy-900)]">
                        <bdi dir="ltr">
                          {formatLocalizedCurrencyUsd(t.priceUsd, locale)}
                        </bdi>
                      </span>
                      <div className="sd-xs sd-muted">
                        {common.deposit20}:{" "}
                        <bdi dir="ltr">
                          {formatLocalizedCurrencyUsd(t.depositUsd, locale)}
                        </bdi>
                      </div>
                    </div>
                    <Link
                      href={`/${locale}/trips/${t.slug}`}
                      className="sd-btn sd-btn--navy sd-btn--sm"
                    >
                      {isHe ? "למסלול" : "View"}
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Group 1: Route & Physical Effort */}
            <div className="border-y border-[var(--line)] bg-[var(--snow)] px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-widest text-[var(--blue-600)]">
              {copy.groupEffort}
            </div>

            {/* Row: Days */}
            {(!diffsOnly || !allSameDays) && (
              <div
                className="grid border-b border-[var(--line)]"
                style={{
                  gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
                <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                  <b className="text-sm text-[var(--navy-900)]">{copy.rows.days}</b>
                </div>
                {selectedTreks.map((t) => {
                  const isWin = highlightBest && t.durationDays === shortestDays;
                  return (
                    <div
                      key={t.slug}
                      className="flex flex-col justify-center gap-1.5 border-e border-[var(--line)] p-4 last:border-e-0"
                      style={{
                        background: isWin ? "rgb(230 247 252 / 55%)" : undefined,
                      }}
                    >
                      {isWin && (
                        <span className="sd-badge sd-badge--ok self-start">
                          {isHe ? "הקצר ביותר" : "Shortest"}
                        </span>
                      )}
                      <b className="sd-mono text-sm text-[var(--navy-900)]">
                        {isHe ? t.accessModeHe : t.accessModeEn}
                      </b>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Row: Altitude */}
            <div
              className="grid border-b border-[var(--line)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.altitude}
                </b>
              </div>
              {selectedTreks.map((t) => {
                const isWin = highlightBest && t.sleepMaxMeters === lowestSleep;
                return (
                  <div
                    key={t.slug}
                    className="flex flex-col justify-center gap-1 border-e border-[var(--line)] p-4 last:border-e-0"
                    style={{
                      background: isWin ? "rgb(230 247 252 / 55%)" : undefined,
                    }}
                  >
                    {isWin && (
                      <span className="sd-badge sd-badge--ok self-start">
                        {isHe ? "לינה נמוכה יותר" : "Lowest sleep alt"}
                      </span>
                    )}
                    <b className="sd-mono text-sm text-[var(--navy-900)]">
                      <bdi dir="ltr">
                        {isHe ? t.maxAltitudeLabelHe : t.maxAltitudeLabelEn}
                      </bdi>
                    </b>
                    <span className="sd-xs sd-muted">
                      {isHe ? "לינה מקסימלית:" : "Max sleep:"}{" "}
                      <b className="sd-mono text-[var(--navy-900)]">
                        <bdi dir="ltr">{t.sleepMaxMeters.toLocaleString()} m</bdi>
                      </b>
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Row: Shared-Scale SVG Altitude Profiles */}
            <div
              className="grid border-b border-[var(--line)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.profile}
                </b>
              </div>
              {selectedTreks.map((t) => {
                const pts = buildAltitudeSvgPoints(t.altitudeCurveMeters);
                const firstY = mapYForAltitude(t.altitudeCurveMeters[0] ?? 1400);
                const lastY = mapYForAltitude(
                  t.altitudeCurveMeters[t.altitudeCurveMeters.length - 1] ?? 1400,
                );
                const areaPath = `M26,${firstY} L${pts.split(" ").join(" L")} L242,${lastY} L242,80 L26,80 Z`;
                return (
                  <div
                    key={t.slug}
                    className="flex flex-col gap-2 border-e border-[var(--line)] p-4 last:border-e-0"
                  >
                    <div className="rounded-xl bg-[var(--navy-900)] p-2">
                      <svg viewBox="0 0 250 92" className="block w-full">
                        <line
                          x1="22"
                          y1="52"
                          x2="244"
                          y2="52"
                          stroke="rgb(127 214 236 / 30%)"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />
                        <text
                          x="20"
                          y="16"
                          textAnchor="end"
                          fill="rgb(255 255 255 / 50%)"
                          fontSize="7"
                        >
                          6k
                        </text>
                        <text
                          x="20"
                          y="54"
                          textAnchor="end"
                          fill="#7fd6ec"
                          fontSize="7"
                        >
                          3k
                        </text>
                        <text
                          x="20"
                          y="80"
                          textAnchor="end"
                          fill="rgb(255 255 255 / 50%)"
                          fontSize="7"
                        >
                          1k
                        </text>
                        <path d={areaPath} fill="rgb(79 195 224 / 20%)" />
                        <polyline
                          points={pts}
                          fill="none"
                          stroke="#7fd6ec"
                          strokeWidth="2.2"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Row: Difficulty */}
            {(!diffsOnly || !allSameDifficulty) && (
              <div
                className="grid border-b border-[var(--line)]"
                style={{
                  gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
                <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                  <b className="text-sm text-[var(--navy-900)]">
                    {copy.rows.difficulty}
                  </b>
                </div>
                {selectedTreks.map((t) => {
                  const isWin = highlightBest && t.difficultyLevel === easiestDiff;
                  return (
                    <div
                      key={t.slug}
                      className="flex flex-col justify-center gap-1.5 border-e border-[var(--line)] p-4 last:border-e-0"
                      style={{
                        background: isWin ? "rgb(230 247 252 / 55%)" : undefined,
                      }}
                    >
                      <span className="sd-diff" data-level={t.difficultyLevel}>
                        <span className="sd-diff__bars">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                        <span>
                          {isHe ? t.difficultyHe : t.difficultyEn}{" "}
                          <bdi dir="ltr">({t.difficultyLevel}/5)</bdi>
                        </span>
                      </span>
                      <span className="sd-xs sd-muted">
                        {isHe ? t.walkingHoursHe : t.walkingHoursEn}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Group 2: Logistics & Seasons */}
            <div className="border-b border-[var(--line)] bg-[var(--snow)] px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-widest text-[var(--blue-600)]">
              {copy.groupLogistics}
            </div>

            {/* Flight Delay Risk */}
            {(!diffsOnly || !allSameFlightRisk) && (
              <div
                className="grid border-b border-[var(--line)]"
                style={{
                  gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
                <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                  <b className="text-sm text-[var(--navy-900)]">
                    {copy.rows.flightRisk}
                  </b>
                </div>
                {selectedTreks.map((t) => {
                  const isWin = highlightBest && t.flightDelayRisk === "low";
                  return (
                    <div
                      key={t.slug}
                      className="flex flex-col justify-center gap-1 border-e border-[var(--line)] p-4 last:border-e-0"
                      style={{
                        background: isWin ? "rgb(230 247 252 / 55%)" : undefined,
                      }}
                    >
                      <span
                        className={`sd-badge self-start ${
                          t.flightDelayRisk === "low"
                            ? "sd-badge--ok"
                            : "sd-badge--warn"
                        }`}
                      >
                        {t.flightDelayRisk === "low"
                          ? isHe
                            ? "ללא טיסות הרים"
                            : "No mountain flights"
                          : isHe
                            ? "גבוה · לוקלה"
                            : "High · Lukla"}
                      </span>
                      <span className="sd-xs sd-muted">
                        {isHe ? t.flightDelayHe : t.flightDelayEn}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Permits */}
            {(!diffsOnly || !allSamePermits) && (
              <div
                className="grid border-b border-[var(--line)]"
                style={{
                  gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
                <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                  <b className="text-sm text-[var(--navy-900)]">
                    {copy.rows.permits}
                  </b>
                </div>
                {selectedTreks.map((t) => (
                  <div
                    key={t.slug}
                    className="flex items-center border-e border-[var(--line)] p-4 text-xs font-semibold text-[var(--ink-700)] last:border-e-0"
                  >
                    {isHe ? t.permitsHe : t.permitsEn}
                  </div>
                ))}
              </div>
            )}

            {/* Comfort */}
            <div
              className="grid border-b border-[var(--line)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.comfort}
                </b>
              </div>
              {selectedTreks.map((t) => (
                <div
                  key={t.slug}
                  className="flex items-center border-e border-[var(--line)] p-4 text-xs text-[var(--ink-700)] last:border-e-0"
                >
                  {isHe ? t.teahouseComfortHe : t.teahouseComfortEn}
                </div>
              ))}
            </div>

            {/* Crowds */}
            {(!diffsOnly || !allSameCrowds) && (
              <div
                className="grid border-b border-[var(--line)]"
                style={{
                  gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
              <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.crowds}
                </b>
              </div>
              {selectedTreks.map((t) => {
                const isWin = highlightBest && t.crowdPct === lowestCrowd;
                return (
                  <div
                    key={t.slug}
                    className="flex flex-col justify-center gap-2 border-e border-[var(--line)] p-4 last:border-e-0"
                    style={{
                      background: isWin ? "rgb(230 247 252 / 55%)" : undefined,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--ice-100)]">
                        <span
                          className="block h-full rounded-full"
                          style={{
                            width: `${t.crowdPct}%`,
                            background:
                              t.crowdLevel === "high"
                                ? "var(--ember-500)"
                                : t.crowdLevel === "moderate"
                                  ? "var(--blue-500)"
                                  : "var(--glacier-500)",
                          }}
                        />
                      </div>
                      <b className="sd-mono text-xs text-[var(--navy-900)]">
                        {t.crowdLevel === "high"
                          ? isHe
                            ? "גבוה"
                            : "High"
                          : t.crowdLevel === "moderate"
                            ? isHe
                              ? "בינוני"
                              : "Moderate"
                            : isHe
                              ? "שקט"
                              : "Low"}
                      </b>
                    </div>
                    <span className="sd-xs sd-muted">
                      {isHe ? t.crowdNoteHe : t.crowdNoteEn}
                    </span>
                  </div>
                );
              })}
            </div>
            )}

            {/* 12-Month Heatmap */}
            <div
              className="grid border-b border-[var(--line)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.heatmap}
                </b>
                <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-[var(--ink-500)]">
                  <span>● {copy.heatmapLegend[0]}</span>
                  <span>● {copy.heatmapLegend[1]}</span>
                  <span>● {copy.heatmapLegend[2]}</span>
                </div>
              </div>
              {selectedTreks.map((t) => (
                <div
                  key={t.slug}
                  className="flex flex-col justify-center gap-1.5 border-e border-[var(--line)] p-4 last:border-e-0"
                >
                  <div className="grid grid-cols-12 gap-0.5">
                    {t.monthHeatmap.map((state, mIdx) => {
                      const colors = heatCellStyle(state);
                      return (
                        <span
                          key={`${t.slug}-${mIdx}`}
                          className="sd-mono grid h-7 place-items-center rounded text-[10px] font-bold"
                          style={{ background: colors.bg, color: colors.fg }}
                        >
                          {isHe
                            ? MONTH_LETTERS_HE[mIdx]
                            : MONTH_LETTERS_EN[mIdx]}
                        </span>
                      );
                    })}
                  </div>
                  <span className="sd-xs sd-muted">
                    {isHe ? t.bestMonthsHe : t.bestMonthsEn}
                  </span>
                </div>
              ))}
            </div>

            {/* Kosher & Shabbat Fit */}
            {(!diffsOnly || !allSameKosher) && (
              <div
                className="grid border-b border-[var(--line)]"
                style={{
                  gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
                <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                  <b className="text-sm text-[var(--navy-900)]">
                    {copy.rows.kosher}
                  </b>
                </div>
                {selectedTreks.map((t) => (
                  <div
                    key={t.slug}
                    className="flex flex-col justify-center gap-1 border-e border-[var(--line)] p-4 last:border-e-0"
                  >
                    <span
                      className={`sd-badge self-start ${t.kosherFit === "strong" ? "sd-badge--ok" : "sd-badge--pend"}`}
                    >
                      {t.kosherFit === "strong"
                        ? isHe
                          ? "התאמה חזקה"
                          : "Strong fit"
                        : isHe
                          ? "טוב / בינוני"
                          : "Good / Moderate"}
                    </span>
                    <span className="sd-xs sd-muted">
                      {isHe ? t.kosherFitHe : t.kosherFitEn}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Group 3: Money & Fit */}
            <div className="border-b border-[var(--line)] bg-[var(--snow)] px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-widest text-[var(--blue-600)]">
              {copy.groupMoney}
            </div>

            {/* Price + Deposit */}
            <div
              className="grid border-b border-[var(--line)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.price}
                </b>
              </div>
              {selectedTreks.map((t) => {
                const isWin = highlightBest && t.priceUsd === lowestPrice;
                return (
                  <div
                    key={t.slug}
                    className="flex flex-col justify-center gap-1 border-e border-[var(--line)] p-4 last:border-e-0"
                    style={{
                      background: isWin ? "rgb(230 247 252 / 55%)" : undefined,
                    }}
                  >
                    {isWin && (
                      <span className="sd-badge sd-badge--ok self-start">
                        {isHe ? "המחיר הנמוך" : "Lowest cost"}
                      </span>
                    )}
                    <b className="sd-mono text-xl text-[var(--navy-900)]">
                      <bdi dir="ltr">
                        {formatLocalizedCurrencyUsd(t.priceUsd, locale)}
                      </bdi>
                    </b>
                    <span className="sd-xs sd-muted">
                      {common.deposit20}:{" "}
                      <b className="sd-mono text-[var(--blue-600)]">
                        <bdi dir="ltr">
                          {formatLocalizedCurrencyUsd(t.depositUsd, locale)}
                        </bdi>
                      </b>
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Suggested Tips */}
            {(!diffsOnly || !allSameTips) && (
              <div
                className="grid border-b border-[var(--line)]"
                style={{
                  gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
                <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                  <b className="text-sm text-[var(--navy-900)]">
                    {copy.rows.tips}
                  </b>
                  <span className="sd-xs sd-muted block">{copy.tipsNote}</span>
                </div>
                {selectedTreks.map((t) => (
                  <div
                    key={t.slug}
                    className="flex items-center border-e border-[var(--line)] p-4 text-sm font-bold text-[var(--navy-900)] last:border-e-0"
                  >
                    <bdi dir="ltr">
                      ~{formatLocalizedCurrencyUsd(t.suggestedTipUsd, locale)}
                    </bdi>
                  </div>
                ))}
              </div>
            )}

            {/* Personas */}
            <div
              className="grid border-b border-[var(--line)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.personas}
                </b>
              </div>
              {selectedTreks.map((t) => (
                <div
                  key={t.slug}
                  className="flex flex-wrap gap-1.5 border-e border-[var(--line)] p-4 last:border-e-0"
                >
                  {(isHe ? t.bestForHe : t.bestForEn).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-700)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* Next Sample Departure */}
            <div
              className="grid border-b border-[var(--line)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="flex flex-col gap-1 border-e border-[var(--line)] bg-[var(--paper)] p-4">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.rows.nextDep}
                </b>
                <span className="sd-sample-tag self-start">
                  {common.sampleBadge}
                </span>
              </div>
              {selectedTreks.map((t) => (
                <div
                  key={t.slug}
                  className="flex flex-col justify-center gap-1 border-e border-[var(--line)] p-4 last:border-e-0"
                >
                  <b className="text-sm text-[var(--navy-900)]">
                    {isHe ? t.sampleDepartureDateHe : t.sampleDepartureDateEn}
                  </b>
                  <span className="sd-xs sd-muted">
                    <bdi dir="ltr">
                      {t.sampleSeatsLeft}/{t.sampleSeatsTotal}
                    </bdi>{" "}
                    {common.seatsLeftSuffix}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Actions Row */}
            <div
              className="grid bg-[var(--snow)]"
              style={{
                gridTemplateColumns: `15.5rem repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="flex flex-col justify-center gap-1 border-e border-[var(--line)] p-4">
                <span className="sd-xs sd-muted">{copy.footerNote}</span>
                <span className="sd-placeholder self-start text-[11px]">
                  {copy.licensePlaceholder}
                </span>
              </div>
              {selectedTreks.map((t) => (
                <div
                  key={t.slug}
                  className="flex flex-col gap-2 border-e border-[var(--line)] p-4 last:border-e-0"
                >
                  <Link
                    href={`/${locale}/trips/${t.slug}`}
                    className="sd-btn sd-btn--navy sd-btn--sm sd-btn--block"
                  >
                    {copy.openRouteBtn}
                  </Link>
                  <Link
                    href={`/${locale}/trip-builder?trip=${t.slug}`}
                    className="sd-btn sd-btn--outline sd-btn--sm sd-btn--block"
                  >
                    {copy.customizeBtn}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= HONEST TRADE-OFF SUMMARIES ================= */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.tradeoffsEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.tradeoffsTitle}</h2>
            <p className="sd-lead">{copy.tradeoffsSub}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {selectedTreks.map((t, idx) => (
              <div
                key={t.slug}
                className="sd-card sd-card--pad flex flex-col gap-4 rounded-2xl"
              >
                <div className="flex items-center justify-between">
                  <span className="sd-badge sd-badge--dark sd-mono">
                    0{idx + 1} · {isHe ? t.regionHe : t.regionEn}
                  </span>
                  <span className="sd-mono text-sm font-bold text-[var(--navy-900)]">
                    <bdi dir="ltr">
                      {formatLocalizedCurrencyUsd(t.priceUsd, locale)}
                    </bdi>
                  </span>
                </div>
                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {isHe ? t.titleHe : t.titleEn}
                </h3>
                <div
                  className="rounded-xl border p-3.5 text-sm"
                  style={{
                    background: "var(--glacier-100)",
                    borderColor: "var(--glacier-200)",
                  }}
                >
                  <span className="sd-mono mb-1 block text-[10.5px] font-extrabold uppercase tracking-wider text-[var(--blue-600)]">
                    {copy.youGain}
                  </span>
                  {isHe ? t.gainHe : t.gainEn}
                </div>
                <div
                  className="rounded-xl border p-3.5 text-sm"
                  style={{
                    background: "var(--ember-100)",
                    borderColor: "var(--warn-bd)",
                  }}
                >
                  <span className="sd-mono mb-1 block text-[10.5px] font-extrabold uppercase tracking-wider text-[var(--ember-600)]">
                    {copy.youGiveUp}
                  </span>
                  {isHe ? t.giveUpHe : t.giveUpEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
