"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ShieldCheck, Sun } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import {
  splitBdiSegments,
  TRACKER_DAYS_PREVIEW,
} from "@/features/tools/data/curated-treks";

function BdiText({ text }: { text: string }) {
  return (
    <>
      {splitBdiSegments(text).map((seg, idx) =>
        seg.isLtr ? (
          <bdi key={idx} dir="ltr">
            {seg.text}
          </bdi>
        ) : (
          <span key={idx}>{seg.text}</span>
        ),
      )}
    </>
  );
}

export function LiveTrackerPreviewClient({
  locale,
  copy,
  common,
}: {
  locale: Locale;
  copy: ToolsCopy["tracker"];
  common: ToolsCopy["common"];
}) {
  const isHe = locale === "he";
  const [selectedDayNum, setSelectedDayNum] = useState<number>(4);
  const [mapMode, setMapMode] = useState<"today" | "full" | "nosignal">("today");

  const activeDay =
    TRACKER_DAYS_PREVIEW.find((d) => d.day === selectedDayNum) ??
    TRACKER_DAYS_PREVIEW[0];

  const completionPct = Math.round((activeDay.day / 14) * 1000) / 10;

  return (
    <div className="w-full">
      {/* ================= DARK HERO BAR ================= */}
      <section
        className="relative overflow-hidden py-10 text-white"
        style={{ background: "var(--grad-night)" }}
      >
        <div className="sd-container space-y-6">
          {/* Mandatory Proposed Banner */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-full border px-4 py-2.5 text-xs sm:text-sm"
            style={{
              background: "rgb(194 65 107 / 18%)",
              borderColor: "rgb(249 225 233 / 36%)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <span className="sd-proposed-flag">{common.proposedFlag}</span>
              <span>{copy.proposedBanner}</span>
            </div>
            <span className="sd-mono text-xs font-bold text-[var(--rhodo-100)]">
              {copy.conceptTag}
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.05fr_1.15fr]">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="sd-chip sd-chip--glass text-xs">
                  <span className="sd-dot sd-dot--live" />
                  <span>{copy.allCheckedIn}</span>
                </span>
                <span className="sd-mono text-xs text-white/70">
                  <bdi dir="ltr">EVEREST BASE CAMP · ST-2027-0412</bdi>
                </span>
              </div>
              <h2 className="sd-h1 text-white">
                {copy.dayLabelPrefix}{" "}
                <bdi dir="ltr">
                  {activeDay.day} {copy.of14}
                </bdi>
                :{" "}
                <span className="text-[var(--glacier-400)]">
                  {isHe ? activeDay.routeTitleHe : activeDay.routeTitleEn}
                </span>
              </h2>
              <p className="sd-lead text-white/80">
                <BdiText
                  text={isHe ? activeDay.descriptionHe : activeDay.descriptionEn}
                />
              </p>
            </div>

            {/* Active Telemetry Box */}
            <div className="sd-card--glass space-y-4 p-5">
              <div className="flex items-center justify-between">
                <span className="sd-eyebrow" style={{ color: "var(--glacier-400)" }}>
                  {isHe ? "טלמטריה להמחשה" : "Active Trek Telemetry (Sample)"}
                </span>
                <span className="sd-mono text-xs text-white/75">
                  <bdi dir="ltr">
                    {isHe ? activeDay.dateLabelHe : activeDay.dateLabelEn}
                  </bdi>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] font-bold uppercase text-white/60">
                    {copy.distanceLbl}
                  </div>
                  <div className="sd-mono mt-1 text-lg font-bold">
                    <bdi dir="ltr">{activeDay.distanceKm}</bdi>
                  </div>
                  <div className="text-[11px] text-[var(--glacier-400)]">
                    <bdi dir="ltr">{activeDay.doneKm}</bdi>
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] font-bold uppercase text-white/60">
                    {copy.ascentLbl}
                  </div>
                  <div className="sd-mono mt-1 text-lg font-bold">
                    <bdi dir="ltr">
                      {isHe ? activeDay.ascentLabelHe : activeDay.ascentLabelEn}
                    </bdi>
                  </div>
                  <div className="text-[11px] text-[var(--glacier-400)]">
                    <bdi dir="ltr">{activeDay.sleepAltMeters.toLocaleString()} m</bdi>
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] font-bold uppercase text-white/60">
                    {copy.etaLbl}
                  </div>
                  <div className="sd-mono mt-1 text-lg font-bold">
                    <bdi dir="ltr">{activeDay.etaNpt}</bdi>
                  </div>
                  <div className="text-[11px] text-[var(--glacier-400)]">NPT</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[10px] font-bold uppercase text-white/60">
                    {copy.statusLbl}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[var(--glacier-400)]">
                    {isHe ? activeDay.statusHe : activeDay.statusEn}
                  </div>
                  <div className="text-[11px] text-white/75">
                    <bdi dir="ltr">SpO₂ {activeDay.spo2Pct}%</bdi>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs text-white/75">
                  <span>{copy.routeProgressLbl}</span>
                  <span className="sd-mono font-bold text-white">
                    <bdi dir="ltr">{completionPct}%</bdi>
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/15">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${completionPct}%`,
                      background: "var(--grad-glacier)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN WORKSPACE ================= */}
      <section className="sd-container py-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_23rem]">
          {/* Left Main Column: Map + Timeline */}
          <div className="space-y-7">
            {/* SVG Khumbu Map Card */}
            <div className="sd-card overflow-hidden rounded-3xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-6 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[var(--navy-900)]">
                      {copy.mapTitle}
                    </h3>
                    <span className="sd-proposed-flag">{common.proposedFlag}</span>
                  </div>
                  <p className="sd-xs sd-muted mt-0.5">{copy.mapSub}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "today" as const, lbl: copy.mapViews.today },
                      { id: "full" as const, lbl: copy.mapViews.full },
                      { id: "nosignal" as const, lbl: copy.mapViews.nosignal },
                    ]
                  ).map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setMapMode(btn.id)}
                      className={`sd-chip cursor-pointer text-xs ${
                        mapMode === btn.id ? "sd-chip--active" : ""
                      }`}
                    >
                      {btn.lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background:
                    "linear-gradient(180deg, var(--ice-100) 0%, var(--snow) 58%, var(--paper) 100%)",
                }}
              >
                <svg
                  viewBox="0 0 840 380"
                  className="block w-full"
                  role="img"
                  aria-label={copy.mapTitle}
                >
                  {/* Contour lines */}
                  <g fill="none" stroke="#3a6690" strokeOpacity="0.16" strokeWidth="1.2">
                    <path d="M-20,70 Q140,25 280,95 T540,55 T860,100" />
                    <path d="M-20,280 Q160,230 330,295 T620,260 T860,310" />
                  </g>

                  {/* Dudh Koshi River */}
                  <path
                    d="M24,360 C72,322 118,292 164,254 C210,214 252,190 278,190 C328,174 352,212 380,204 C405,194 420,166 444,154"
                    fill="none"
                    stroke="#7fd6ec"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeOpacity="0.45"
                  />

                  {/* No-signal zone highlight */}
                  <rect
                    x="410"
                    y="122"
                    width="150"
                    height="82"
                    rx="20"
                    fill="#e8603c"
                    fillOpacity={mapMode === "nosignal" ? "0.18" : "0.07"}
                    stroke="#e8603c"
                    strokeOpacity={mapMode === "nosignal" ? "0.75" : "0.3"}
                    strokeDasharray="4 4"
                  />
                  <text
                    x="485"
                    y="218"
                    textAnchor="middle"
                    fill="#c94a2a"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {copy.mapPatchyLabel}
                  </text>

                  {/* Completed Trail */}
                  <path
                    d="M84,310 C128,284 152,258 164,254 C194,230 226,208 278,190"
                    fill="none"
                    stroke="#4fc3e0"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />

                  {/* Today's Leg */}
                  <path
                    d="M278,190 C320,178 345,210 375,200 C400,192 415,168 444,154"
                    fill="none"
                    stroke="#e8603c"
                    strokeWidth={mapMode === "today" ? "6" : "4.5"}
                    strokeLinecap="round"
                  />

                  {/* Remaining Dashed Trail */}
                  <path
                    d="M444,154 C480,144 510,156 548,152 C590,148 600,110 622,94 C644,78 666,70 706,52"
                    fill="none"
                    stroke="#1c3352"
                    strokeWidth="3"
                    strokeDasharray="7 7"
                    strokeLinecap="round"
                    strokeOpacity={mapMode === "today" ? "0.55" : "1"}
                  />

                  {/* Village Dots */}
                  <circle cx="84" cy="310" r="6" fill="#4fc3e0" stroke="#0b1628" strokeWidth="2" />
                  <text x="84" y="332" textAnchor="middle" fill="#0b1628" fontSize="11" fontWeight="700">
                    {copy.villages.lukla}
                  </text>

                  <circle cx="164" cy="254" r="6" fill="#4fc3e0" stroke="#0b1628" strokeWidth="2" />
                  <text x="148" y="242" textAnchor="end" fill="#0b1628" fontSize="10.5" fontWeight="700">
                    {copy.villages.phakding}
                  </text>

                  <circle cx="278" cy="190" r="8" fill="#0b1628" stroke="#4fc3e0" strokeWidth="3" />
                  <text x="278" y="172" textAnchor="middle" fill="#0b1628" fontSize="11.5" fontWeight="800">
                    {copy.villages.namche}
                  </text>

                  <circle cx="444" cy="154" r="8" fill="#e8603c" stroke="#ffffff" strokeWidth="2.5" />
                  <text x="444" y="136" textAnchor="middle" fill="#c94a2a" fontSize="11" fontWeight="800">
                    {copy.villages.tengboche}
                  </text>

                  <circle cx="548" cy="152" r="6" fill="#ffffff" stroke="#1c3352" strokeWidth="2" />
                  <text x="548" y="174" textAnchor="middle" fill="#0b1628" fontSize="10.5" fontWeight="700">
                    {copy.villages.dingboche}
                  </text>

                  <circle cx="706" cy="52" r="7" fill="#0b1628" stroke="#ffffff" strokeWidth="2" />
                  <text x="706" y="38" textAnchor="middle" fill="#0b1628" fontSize="11" fontWeight="800">
                    {copy.villages.ebc}
                  </text>

                  {/* Active Day Position Marker */}
                  <g
                    transform={`translate(${activeDay.mapCoord.x}, ${
                      activeDay.mapCoord.y - 20
                    })`}
                  >
                    <circle r="16" fill="#e8603c" fillOpacity="0.22" />
                    <circle r="7" fill="#e8603c" stroke="#ffffff" strokeWidth="2.5" />
                  </g>
                </svg>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 border-t border-[var(--line)] bg-white px-6 py-3 text-xs font-semibold text-[var(--ink-700)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="block h-1 w-5 rounded bg-[var(--glacier-500)]" />
                  {copy.legendItems[0]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="block h-1 w-5 rounded bg-[var(--ember-500)]" />
                  {copy.legendItems[1]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="block h-0.5 w-5 border-t-2 border-dashed border-[var(--navy-700)]" />
                  {copy.legendItems[2]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-3 rounded border border-dashed border-[var(--ember-500)] bg-[var(--ember-100)]" />
                  {copy.legendItems[3]}
                </span>
              </div>

              {/* 14-day Elevation Profile */}
              <div className="border-t border-[var(--line)] bg-[var(--snow)] px-6 py-4">
                <div className="mb-2 flex justify-between text-xs">
                  <b className="text-[var(--navy-900)]">{copy.elevTitle}</b>
                  <span className="sd-mono text-[var(--ink-500)]">
                    <BdiText text={copy.elevPeakLabel} />
                  </span>
                </div>
                <svg viewBox="0 0 640 72" className="block w-full">
                  <line x1="0" y1="58" x2="640" y2="58" stroke="#e3e7ee" strokeWidth="1" />
                  <polyline
                    points="12,52 52,54 102,42 152,42 204,35 256,28 308,28 360,20 412,14 464,22 516,35 568,45 612,52 628,54"
                    fill="none"
                    stroke="#24476b"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx={12 + (activeDay.day - 1) * 46}
                    cy={activeDay.day === 4 ? 35 : activeDay.day === 3 ? 42 : activeDay.day === 2 ? 42 : 54}
                    r="5.5"
                    fill="#e8603c"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>

            {/* Interactive Days 1–4 Check-in Timeline */}
            <div className="sd-card sd-card--pad space-y-4 rounded-3xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[var(--navy-900)]">
                    {copy.timelineTitle}
                  </h3>
                  <p className="sd-xs sd-muted">{copy.timelineSub}</p>
                </div>
                <span className="sd-sample-tag">{common.sampleBadge}</span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {TRACKER_DAYS_PREVIEW.map((d) => {
                  const isSel = d.day === activeDay.day;
                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setSelectedDayNum(d.day)}
                      className="flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 text-start transition"
                      style={{
                        borderColor: isSel
                          ? "var(--ember-500)"
                          : "var(--line)",
                        boxShadow: isSel
                          ? "0 0 0 3px rgb(232 96 60 / 12%)"
                          : "var(--sh-1)",
                        background: "#ffffff",
                      }}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`sd-badge ${
                            d.statusTone === "warn"
                              ? "sd-badge--warn"
                              : d.statusTone === "ok"
                                ? "sd-badge--ok"
                                : "sd-badge--pend"
                          }`}
                        >
                          {isHe ? d.statusHe : d.statusEn}
                        </span>
                        <span className="sd-mono text-xs text-[var(--ink-500)]">
                          <bdi dir="ltr">{d.checkInTime}</bdi>
                        </span>
                      </div>

                      <b className="text-sm text-[var(--navy-900)]">
                        {isHe ? d.routeTitleHe : d.routeTitleEn}
                      </b>

                      <div className="flex flex-wrap gap-1.5 text-xs">
                        <span className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-2.5 py-0.5">
                          <bdi dir="ltr">{d.sleepAltMeters.toLocaleString()} m</bdi>
                        </span>
                        <span className="rounded-full border border-[var(--glacier-200)] bg-[var(--glacier-100)] px-2.5 py-0.5 font-bold text-[var(--blue-600)]">
                          <bdi dir="ltr">
                            {copy.spo2Label} {d.spo2Pct}%
                          </bdi>
                        </span>
                        <span className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-2.5 py-0.5">
                          {copy.llsLabel} <bdi dir="ltr">{d.llsScore}</bdi>
                        </span>
                      </div>

                      <div className="mt-auto flex items-start gap-2.5 rounded-xl border border-[var(--stone-200)] bg-[var(--paper)] p-3 text-xs text-[var(--ink-700)]">
                        <Image
                          src={guidePortraitUrl("pemba", 120)}
                          alt="Pemba S."
                          width={32}
                          height={32}
                          className="sd-avatar size-8 object-cover"
                        />
                        <span>
                          “{isHe ? d.guideQuoteHe : d.guideQuoteEn}” —{" "}
                          <b>Pemba S.</b>
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Weather, Teahouse, SOS Protocol, Family Share */}
          <aside className="flex flex-col gap-5">
            {/* Weather Card */}
            <div className="sd-card overflow-hidden rounded-2xl">
              <div
                className="flex items-center justify-between p-5 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--navy-800) 0%, var(--blue-600) 100%)",
                }}
              >
                <div>
                  <span className="sd-mono text-[10px] font-bold uppercase text-[var(--glacier-400)]">
                    {copy.weatherTitle}
                  </span>
                  <div className="sd-mono mt-1 text-3xl font-bold">
                    <bdi dir="ltr">{activeDay.weatherTempC}</bdi>
                  </div>
                  <div className="text-xs text-white/80">
                    {isHe ? activeDay.weatherDescHe : activeDay.weatherDescEn}
                  </div>
                </div>
                <Sun className="size-9 text-[var(--glacier-400)]" aria-hidden="true" />
              </div>
              <div className="flex items-center justify-between border-b border-[var(--glacier-200)] bg-[var(--glacier-100)] px-5 py-3 text-xs font-bold text-[var(--navy-900)]">
                <bdi dir="ltr">{activeDay.weatherNightC}</bdi>
                <span className="sd-placeholder text-[11px]">
                  {copy.weatherProviderPlaceholder}
                </span>
              </div>
            </div>

            {/* Teahouse Honesty Card */}
            <div className="sd-card overflow-hidden rounded-2xl">
              <div className="relative h-36">
                <Image
                  src={photoUrl("expeditionCampTent", 700)}
                  alt={isHe ? activeDay.teahouseNameHe : activeDay.teahouseNameEn}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "var(--scrim-bottom)" }}
                />
                <div className="absolute inset-x-4 bottom-3 z-10 text-white">
                  <span className="sd-mono block text-[10px] text-[var(--glacier-400)]">
                    {copy.teahouseTitle}
                  </span>
                  <b className="text-sm">
                    {isHe ? activeDay.teahouseNameHe : activeDay.teahouseNameEn}
                  </b>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 p-4 text-xs">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[10px] font-bold uppercase text-[var(--ink-500)]">
                    {isHe ? "חימום" : "Heater"}
                  </span>
                  <b className="text-[var(--navy-900)]">
                    {isHe ? activeDay.heaterNoteHe : activeDay.heaterNoteEn}
                  </b>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[10px] font-bold uppercase text-[var(--ink-500)]">
                    {isHe ? "טעינה" : "Charging"}
                  </span>
                  <b className="text-[var(--navy-900)]">
                    {isHe ? activeDay.chargingNoteHe : activeDay.chargingNoteEn}
                  </b>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[10px] font-bold uppercase text-[var(--ink-500)]">
                    {isHe ? "מקלחת" : "Shower"}
                  </span>
                  <b className="text-[var(--navy-900)]">
                    <BdiText
                      text={
                        isHe ? activeDay.showerNoteHe : activeDay.showerNoteEn
                      }
                    />
                  </b>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5">
                  <span className="block text-[10px] font-bold uppercase text-[var(--ink-500)]">
                    Wi-Fi
                  </span>
                  <b className="text-[var(--navy-900)]">
                    {isHe ? activeDay.wifiNoteHe : activeDay.wifiNoteEn}
                  </b>
                </div>
              </div>

              <div
                className="mx-4 mb-4 flex items-start gap-2.5 rounded-xl border p-3 text-xs"
                style={{
                  background: "var(--ember-100)",
                  borderColor: "var(--warn-bd)",
                }}
              >
                <AlertTriangle
                  className="mt-0.5 size-4 shrink-0 text-[var(--ember-600)]"
                  aria-hidden="true"
                />
                <span>
                  <b>{copy.signalWarnTitle} </b>
                  {copy.signalWarnBody}
                </span>
              </div>
            </div>

            {/* Calm Emergency SOS Protocol (Not a live button) */}
            <div className="rounded-2xl border border-[var(--glacier-200)] bg-[var(--paper)] p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--navy-900)] text-[var(--glacier-400)]">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <b className="block text-sm text-[var(--navy-900)]">
                    {copy.sosTitle}
                  </b>
                  <span className="sd-xs sd-muted">{copy.sosSub}</span>
                </div>
              </div>

              <ol className="space-y-2.5 text-xs text-[var(--ink-700)]">
                {copy.sosSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="sd-mono grid size-6 shrink-0 place-items-center rounded-full bg-[var(--navy-900)] text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="rounded-xl border border-dashed border-[var(--blue-500)] bg-white p-3 text-xs text-[var(--ink-500)]">
                {copy.sosDisclaimer}
              </div>
            </div>

            {/* Family Share Link Card */}
            <div className="sd-card sd-card--tint sd-card--pad space-y-3 rounded-2xl">
              <div className="flex items-center justify-between gap-2">
                <b className="text-sm text-[var(--navy-900)]">
                  {copy.familyShareCardTitle}
                </b>
                <span className="sd-proposed-flag">{common.proposedFlag}</span>
              </div>
              <p className="sd-xs sd-muted">{copy.familyShareCardDesc}</p>
              <Link
                href={`/${locale}/family-share`}
                className="sd-btn sd-btn--outline sd-btn--sm sd-btn--block"
              >
                {copy.familyShareCardBtn}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
