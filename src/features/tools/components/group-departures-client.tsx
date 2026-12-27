"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Check,
  Lock,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import {
  formatLocalizedCurrencyUsd,
  type SampleDepartureRow,
} from "@/features/tools/data/curated-treks";

export function GroupDeparturesClient({
  locale,
  copy,
  common,
  departures,
  hasLiveDepartures,
}: {
  locale: Locale;
  copy: ToolsCopy["departures"];
  common: ToolsCopy["common"];
  departures: SampleDepartureRow[];
  hasLiveDepartures: boolean;
}) {
  const isHe = locale === "he";
  const [selectedMonth, setSelectedMonth] = useState<number | "all">("all");
  const [styleFilter, setStyleFilter] = useState<
    "all" | "mixed" | "hebrew" | "gentle" | "women-only"
  >("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "guaranteed" | "needs-more" | "full"
  >("all");
  const [roomShareOnly, setRoomShareOnly] = useState<boolean>(false);
  const [soloRoomPref, setSoloRoomPref] = useState<"twin" | "private" | "later">("twin");
  const [soloTags, setSoloTags] = useState<string[]>(["early", "light", "hebrew"]);

  const monthTabs = useMemo(() => {
    const MONTH_NAMES_EN = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const MONTH_NAMES_HE = [
      "ינו׳",
      "פבר׳",
      "מרץ",
      "אפר׳",
      "מאי",
      "יוני",
      "יולי",
      "אוג׳",
      "ספט׳",
      "אוק׳",
      "נוב׳",
      "דצמ׳",
    ];
    const distinctMonths: number[] = [];
    for (const dep of departures) {
      if (!distinctMonths.includes(dep.monthIndex)) {
        distinctMonths.push(dep.monthIndex);
      }
    }
    return [
      {
        idx: "all" as const,
        labelEn: "All dates",
        labelHe: "כל התאריכים",
        count: departures.length,
      },
      ...distinctMonths.map((m) => ({
        idx: m,
        labelEn: MONTH_NAMES_EN[m] ?? String(m + 1),
        labelHe: MONTH_NAMES_HE[m] ?? String(m + 1),
        count: departures.filter((d) => d.monthIndex === m).length,
      })),
    ];
  }, [departures]);

  const filtered = useMemo(() => {
    return departures.filter((d) => {
      if (selectedMonth !== "all" && d.monthIndex !== selectedMonth) return false;
      if (styleFilter !== "all" && d.style !== styleFilter) return false;
      if (statusFilter !== "all" && d.status !== statusFilter) return false;
      if (roomShareOnly && !d.roomShareOpen) return false;
      return true;
    });
  }, [departures, roomShareOnly, selectedMonth, statusFilter, styleFilter]);

  const toggleSoloTag = (id: string) => {
    setSoloTags((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <div className="w-full">
      {/* ================= DEPARTURE CALENDAR ================= */}
      <section className="sd-container py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="sd-section-head mb-0">
            <span className="sd-eyebrow">{copy.calEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.calTitle}</h2>
            <p className="sd-small sd-muted mt-1">{copy.calNote}</p>
          </div>
          {!hasLiveDepartures && (
            <span className="sd-sample-tag">
              {common.sampleBadge} · {isHe ? "נתוני הדגמה" : "Illustrative schedule"}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[17.5rem_1fr]">
          {/* Filters Rail */}
          <aside className="sd-card sd-card--pad flex flex-col gap-5 rounded-2xl">
            <div>
              <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.filterStyle}
              </h3>
              <div className="flex flex-col gap-1.5">
                {(
                  [
                    { id: "all" as const, en: "All group styles", he: "כל הסגנונות" },
                    { id: "mixed" as const, en: "Mixed groups", he: "קבוצות מעורבות" },
                    { id: "hebrew" as const, en: "Hebrew-speaking guide", he: "מדריך דובר עברית" },
                    { id: "gentle" as const, en: "Gentle pace · 50+", he: "קצב מתון · 50+" },
                    { id: "women-only" as const, en: "Women-only", he: "נשים בלבד" },
                  ]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStyleFilter(item.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-start text-sm font-semibold transition ${
                      styleFilter === item.id
                        ? "bg-[var(--navy-900)] text-white"
                        : "hover:bg-[var(--snow)] text-[var(--ink-700)]"
                    }`}
                  >
                    <span>{isHe ? item.he : item.en}</span>
                    {item.id === "women-only" && (
                      <span className="sd-proposed-flag">{common.proposedFlag}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.filterStatus}
              </h3>
              <div className="flex flex-col gap-1.5">
                {(
                  [
                    { id: "all" as const, en: "Any status", he: "כל הסטטוסים" },
                    { id: "guaranteed" as const, en: "Guaranteed to run", he: "יציאה מובטחת" },
                    { id: "needs-more" as const, en: "Needs 1–3 more", he: "פתוח להרשמה" },
                    { id: "full" as const, en: "Full (waitlist)", he: "מלא (המתנה)" },
                  ]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStatusFilter(item.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-start text-sm font-semibold transition ${
                      statusFilter === item.id
                        ? "bg-[var(--navy-900)] text-white"
                        : "hover:bg-[var(--snow)] text-[var(--ink-700)]"
                    }`}
                  >
                    <span>{isHe ? item.he : item.en}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.filterSolo}
              </h3>
              <button
                type="button"
                onClick={() => setRoomShareOnly((p) => !p)}
                className={`sd-chip w-full justify-between ${roomShareOnly ? "sd-chip--active" : ""}`}
              >
                <span>{copy.roomShareToggle}</span>
                {roomShareOnly && <Check className="size-3.5" aria-hidden="true" />}
              </button>
              <p className="sd-xs sd-muted mt-1.5">{copy.roomShareHelp}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedMonth("all");
                setStyleFilter("all");
                setStatusFilter("all");
                setRoomShareOnly(false);
              }}
              className="sd-btn sd-btn--ghost sd-btn--sm self-start"
            >
              {copy.resetFilters}
            </button>
          </aside>

          {/* Right List */}
          <div className="flex flex-col gap-4">
            {/* Month Strip */}
            <div className="flex flex-wrap gap-2">
              {monthTabs.map((tab) => {
                const active = selectedMonth === tab.idx;
                return (
                  <button
                    key={tab.labelEn}
                    type="button"
                    onClick={() => setSelectedMonth(tab.idx)}
                    className="min-w-[6.25rem] flex-1 cursor-pointer rounded-2xl border p-3 text-center transition"
                    style={{
                      background: active ? "var(--navy-900)" : "#ffffff",
                      borderColor: active ? "var(--navy-900)" : "var(--line)",
                      color: active ? "#ffffff" : "var(--navy-900)",
                    }}
                  >
                    <b className="block text-sm">
                      {isHe ? tab.labelHe : tab.labelEn}
                    </b>
                    <span
                      className="sd-mono text-xs"
                      style={{
                        color: active
                          ? "var(--glacier-400)"
                          : "var(--ink-400)",
                      }}
                    >
                      <bdi dir="ltr">{tab.count}</bdi> {isHe ? "תאריכים" : "dates"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Departure Rows */}
            {filtered.length === 0 ? (
              styleFilter === "women-only" ? (
                <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[var(--stone-300)] bg-[var(--paper)] p-6 sm:flex-row sm:items-center">
                  <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--rhodo-100)] text-[var(--rhodo-600)]">
                    <Calendar className="size-6" aria-hidden="true" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <b className="text-[var(--navy-900)]">
                        {copy.womenOnlyNoticeTitle}
                      </b>
                      <span className="sd-proposed-flag">{common.proposedFlag}</span>
                    </div>
                    <p className="sd-small sd-muted">{copy.womenOnlyNoticeBody}</p>
                  </div>
                  <Link
                    href={`/${locale}/enquiry`}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    {isHe ? "השאירו פנייה" : "Register interest"}
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[var(--stone-300)] bg-[var(--paper)] p-6 sm:flex-row sm:items-center">
                  <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--ice-100)] text-[var(--blue-600)]">
                    <Calendar className="size-6" aria-hidden="true" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <b className="text-[var(--navy-900)]">
                      {copy.noMatchesTitle}
                    </b>
                    <p className="sd-small sd-muted">{copy.noMatchesBody}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMonth("all");
                      setStyleFilter("all");
                      setStatusFilter("all");
                      setRoomShareOnly(false);
                    }}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    {copy.resetFilters}
                  </button>
                </div>
              )
            ) : (
              filtered.map((dep) => {
                const seatsOpen = Math.max(0, dep.totalSeats - dep.bookedCount - dep.holdCount);
                return (
                  <article
                    key={dep.id}
                    className="sd-card grid grid-cols-1 items-center gap-4 rounded-2xl p-5 md:grid-cols-[5.5rem_1.5fr_1fr_9.5rem]"
                    style={{
                      background: dep.status === "full" ? "var(--snow)" : "#ffffff",
                    }}
                  >
                    {/* Date Badge */}
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] py-2.5 text-center">
                      <small className="sd-mono block text-[10.5px] font-bold uppercase text-[var(--ember-600)]">
                        {isHe ? dep.dayShortHe : dep.dayShortEn}
                      </small>
                      <b className="sd-display block text-3xl text-[var(--navy-900)]">
                        {dep.dayNum}
                      </b>
                      <span className="sd-xs sd-muted">
                        {isHe ? dep.monthYearHe : dep.monthYearEn}
                      </span>
                    </div>

                    {/* Title & Guide */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="sd-eyebrow">
                          {isHe ? dep.regionHe : dep.regionEn}
                        </span>
                        <span
                          className={`sd-badge ${
                            dep.status === "guaranteed"
                              ? "sd-badge--ok"
                              : dep.status === "full"
                                ? "sd-badge--warn"
                                : "sd-badge--pend"
                          }`}
                        >
                          {isHe ? dep.statusLabelHe : dep.statusLabelEn}
                        </span>
                        {!dep.isLiveRecord && (
                          <span className="sd-sample-tag">{common.sampleBadge}</span>
                        )}
                      </div>
                      <Link
                        href={`/${locale}/trips/${dep.trekSlug}`}
                        className="block text-lg font-bold text-[var(--navy-900)] hover:underline"
                      >
                        {isHe ? dep.titleHe : dep.titleEn}
                      </Link>
                      <div className="sd-xs sd-muted">
                        <bdi dir="ltr">
                          {dep.durationDays} {isHe ? "ימים" : "days"} · max{" "}
                          {dep.maxAltitudeMeters.toLocaleString()} m
                        </bdi>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <Image
                          src={guidePortraitUrl(dep.guidePortrait, 120)}
                          alt={dep.guideName}
                          width={26}
                          height={26}
                          className="sd-avatar size-7 object-cover"
                        />
                        <span className="sd-xs sd-muted">
                          <b>{dep.guideName}</b> ·{" "}
                          {isHe ? dep.guideLangHe : dep.guideLangEn} ({common.illustrativeBadge})
                        </span>
                      </div>
                    </div>

                    {/* Mix Chips + Seat Bar */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap gap-1">
                        {(isHe ? dep.mixTagsHe : dep.mixTagsEn).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-700)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div>
                        <div
                          className="grid gap-0.5"
                          style={{
                            gridTemplateColumns: `repeat(${Math.max(1, dep.totalSeats)}, minmax(0, 1fr))`,
                          }}
                        >
                          {Array.from({ length: dep.totalSeats }).map((_, idx) => (
                            <span
                              key={idx}
                              className="block h-2 rounded-sm"
                              style={{
                                background:
                                  idx < dep.bookedCount
                                    ? "var(--navy-900)"
                                    : idx < dep.bookedCount + dep.holdCount
                                      ? "var(--blue-500)"
                                      : "var(--ice-100)",
                              }}
                            />
                          ))}
                        </div>
                        <div className="sd-mono mt-1 flex justify-between text-[11px] text-[var(--ink-500)]">
                          <span>
                            {dep.bookedCount} {isHe ? "רשומים" : "booked"}
                          </span>
                          <b className="text-[var(--ember-600)]">
                            {seatsOpen} {isHe ? "פנויים" : "left"}
                          </b>
                        </div>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex flex-row items-center justify-between gap-2 md:flex-col md:items-end">
                      <div className="text-end">
                        <span className="sd-xs sd-muted block">
                          {isHe ? "החל מ-" : "All-in from"}
                        </span>
                        <b className="sd-mono text-xl text-[var(--navy-900)]">
                          <bdi dir="ltr">
                            {formatLocalizedCurrencyUsd(dep.priceUsd, locale)}
                          </bdi>
                        </b>
                      </div>
                      <Link
                        href={`/${locale}/enquiry?trip=${dep.trekSlug}`}
                        className={`sd-btn sd-btn--sm ${
                          dep.status === "full"
                            ? "sd-btn--outline"
                            : "sd-btn--navy"
                        }`}
                      >
                        {dep.status === "full"
                          ? copy.joinWaitlistBtn
                          : copy.joinGroupBtn}
                      </Link>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* ================= TRAVELLER MIX + CHAT PREVIEW (SAMPLE) ================= */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.mixEyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.mixTitle}</h2>
              <p className="sd-lead">{copy.mixSub}</p>
            </div>
            <span className="sd-sample-tag">{common.sampleBadge}</span>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Traveller Mix Distribution Card */}
            <div className="sd-card overflow-hidden rounded-3xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="sd-trust-item__icon">
                    <Users className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <b className="text-sm text-[var(--navy-900)]">
                      {isHe ? "הרכב קבוצה לדוגמה (EBC · אוק׳)" : "Sample Traveller Mix (EBC · Oct)"}
                    </b>
                    <span className="sd-xs sd-muted block">
                      {isHe ? "7 מטיילים מאושרים · דוגמה" : "7 confirmed · illustrative sample"}
                    </span>
                  </div>
                </div>
                <span className="sd-sample-tag">{common.sampleBadge}</span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-6">
                  <h4 className="sd-mono mb-4 text-xs font-extrabold uppercase text-[var(--ink-400)]">
                    {isHe ? "גילאים (דוגמה)" : "Ages (Sample)"}
                  </h4>
                  <div className="flex h-28 items-end gap-3">
                    {[
                      { lbl: "18–24", pct: 30, hi: false },
                      { lbl: "25–30", pct: 100, hi: true },
                      { lbl: "31–40", pct: 62, hi: false },
                      { lbl: "41–50", pct: 30, hi: false },
                      { lbl: "50+", pct: 10, hi: false },
                    ].map((b) => (
                      <div
                        key={b.lbl}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                      >
                        <div
                          className="w-full rounded-t-lg"
                          style={{
                            height: `${b.pct}%`,
                            background: b.hi
                              ? "var(--navy-900)"
                              : "var(--grad-glacier)",
                          }}
                        />
                        <span className="sd-mono text-[10px] text-[var(--ink-500)]">
                          <bdi dir="ltr">{b.lbl}</bdi>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="sd-mono mb-4 text-xs font-extrabold uppercase text-[var(--ink-400)]">
                    {isHe ? "מדינות (דוגמה)" : "Countries (Sample)"}
                  </h4>
                  <div className="space-y-2.5 text-xs">
                    {[
                      { nameEn: "Israel", nameHe: "ישראל", pct: 43, count: 3 },
                      { nameEn: "United Kingdom", nameHe: "בריטניה", pct: 29, count: 2 },
                      { nameEn: "Germany", nameHe: "גרמניה", pct: 14, count: 1 },
                      { nameEn: "Canada", nameHe: "קנדה", pct: 14, count: 1 },
                    ].map((c) => (
                      <div
                        key={c.nameEn}
                        className="grid items-center gap-2"
                        style={{ gridTemplateColumns: "5.5rem 1fr 1.5rem" }}
                      >
                        <span className="font-semibold text-[var(--ink-700)]">
                          {isHe ? c.nameHe : c.nameEn}
                        </span>
                        <div className="h-2 overflow-hidden rounded-full bg-[var(--ice-100)]">
                          <span
                            className="block h-full rounded-full"
                            style={{
                              width: `${c.pct}%`,
                              background: "var(--grad-glacier)",
                            }}
                          />
                        </div>
                        <span className="sd-mono text-end text-[var(--ink-500)]">
                          {c.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="flex items-start gap-3 px-6 py-4 text-xs"
                style={{
                  background: "var(--glacier-100)",
                  color: "var(--blue-600)",
                }}
              >
                <Lock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{copy.mixConsentNote}</span>
              </div>
            </div>

            {/* Sample Chat Preview */}
            <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[#eef2f7] shadow-lg">
              <div className="flex items-center justify-between gap-3 bg-[var(--navy-900)] px-5 py-4 text-white">
                <div className="flex items-center gap-3">
                  <MessageCircle className="size-5 text-[var(--glacier-400)]" aria-hidden="true" />
                  <div>
                    <b className="block text-sm">{copy.chatTitle}</b>
                    <span className="sd-xs text-white/65">
                      {isHe ? "תצוגת דוגמה בלבד" : "Illustrative preview"}
                    </span>
                  </div>
                </div>
                <span className="sd-sample-tag">{common.sampleBadge}</span>
              </div>

              <div className="flex flex-col gap-3 p-5 text-xs">
                <div className="self-start rounded-2xl bg-white p-3 shadow-sm">
                  <b className="mb-1 block text-[var(--rhodo-600)]">
                    Pemba · {isHe ? "מדריך" : "Guide"}
                  </b>
                  {isHe
                    ? "נמסטה כולם! מעילי פוך ושקי שינה ניתן לשכור בתאמל בכ-$2–3 ליום."
                    : "Namaste everyone! Down jackets & sleeping bags can be rented in Thamel for ~$2–3/day."}
                </div>
                <div className="self-start rounded-2xl bg-white p-3 shadow-sm">
                  <b className="mb-1 block text-[var(--blue-600)]">
                    {isHe ? "נעה · תל אביב" : "Noa · Tel Aviv"}
                  </b>
                  {isHe
                    ? "מישהו רוצה לחלוק מונית משדה התעופה ב-11 לחודש?"
                    : "Anyone want to split an airport taxi on the 11th? Landing 14:20."}
                </div>
                <div className="self-end rounded-2xl bg-[var(--navy-900)] p-3 text-white shadow-sm">
                  {isHe
                    ? "אני נוחת ב-15:05 מלונדון, אשמח לחכות ביחד!"
                    : "Me! Landing 15:05 from London, happy to wait at arrivals."}
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-[var(--line)] bg-white px-5 py-3 text-xs text-[var(--ink-500)]">
                <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.chatLockNote}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SOLO ROOM-SHARE MATCHER ================= */}
      <section className="sd-section">
        <div className="sd-container grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <span className="sd-eyebrow">{copy.soloEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.soloTitle}</h2>
            <p className="sd-lead">{copy.soloDesc}</p>

            <div className="space-y-3">
              {[
                {
                  n: "01",
                  tEn: "Set your room preference",
                  tHe: "בחרו העדפת חדר",
                  bEn: "Twin share, private room, or decide later until 45 days before departure.",
                  bHe: "שותפות זוגית, חדר פרטי, או החלטה עד 45 יום לפני היציאה.",
                },
                {
                  n: "02",
                  tEn: "We suggest a match, both sides confirm",
                  tHe: "אנחנו מציעים התאמה, ושני הצדדים מאשרים",
                  bEn: "First name, age band, and sleep rhythm only — nothing locked without mutual consent.",
                  bHe: "שם פרטי, טווח גילאים והרגלי שינה בלבד — שום דבר לא נסגר בלי הסכמה הדדית.",
                },
              ].map((s) => (
                <div key={s.n} className="flex items-start gap-3">
                  <span className="sd-mono grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--navy-900)] text-xs font-bold text-white">
                    {s.n}
                  </span>
                  <div>
                    <b className="block text-sm text-[var(--navy-900)]">
                      {isHe ? s.tHe : s.tEn}
                    </b>
                    <span className="sd-small sd-muted">
                      {isHe ? s.bHe : s.bEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="sd-card--ember-tint flex items-start gap-3 rounded-2xl border p-4 text-sm">
              <ShieldCheck
                className="mt-0.5 size-5 shrink-0 text-[var(--ember-600)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[var(--navy-900)]">{copy.soloOpenDecision}</p>
                <span className="sd-proposed-flag mt-2">
                  {copy.soloOpenFlag}
                </span>
              </div>
            </div>
          </div>

          <div className="sd-card sd-card--pad-lg space-y-4 rounded-3xl">
            <div className="flex items-center justify-between">
              <b className="text-base text-[var(--navy-900)]">
                {isHe ? "העדפת החדר שלך (הדגמה)" : "Your room preference (Preview)"}
              </b>
              <span className="sd-sample-tag">{common.sampleBadge}</span>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  id: "twin" as const,
                  tEn: "Twin share, same gender",
                  tHe: "חדר זוגי משותף (אותו מגדר)",
                  subEn: "Included in base price · matched by team",
                  subHe: "כלול במחיר הבסיס · תיאום ע״י הצוות",
                },
                {
                  id: "private" as const,
                  tEn: "Private room below 4,000 m",
                  tHe: "חדר פרטי מתחת ל-4,000 מ׳",
                  subEn: "Subject to peak-week teahouse availability",
                  subHe: "בכפוף לזמינות בתי התה בעונה",
                },
                {
                  id: "later" as const,
                  tEn: "Decide later",
                  tHe: "אחליט בהמשך",
                  subEn: "Hold a twin bed and switch up to 45 days out",
                  subHe: "שריון מיטה זוגית עם גמישות עד 45 יום לפני",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSoloRoomPref(opt.id)}
                  className={`sd-option-card w-full cursor-pointer text-start ${
                    soloRoomPref === opt.id ? "is-selected" : ""
                  }`}
                >
                  <div className="flex-1">
                    <b className="block text-sm text-[var(--navy-900)]">
                      {isHe ? opt.tHe : opt.tEn}
                    </b>
                    <span className="sd-xs sd-muted">
                      {isHe ? opt.subHe : opt.subEn}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div>
              <span className="sd-xs font-bold uppercase text-[var(--ink-500)]">
                {isHe ? "תגיות התאמה" : "Sleep & pace tags"}
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { id: "early", en: "Early riser", he: "משכים קום" },
                  { id: "light", en: "Light sleeper", he: "שינה קלה" },
                  { id: "hebrew", en: "Hebrew OK", he: "עברית מועדפת" },
                  { id: "quiet", en: "Quiet evenings", he: "ערב שקט" },
                ].map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleSoloTag(tag.id)}
                    className={`sd-chip cursor-pointer text-xs ${
                      soloTags.includes(tag.id) ? "sd-chip--active" : ""
                    }`}
                  >
                    {isHe ? tag.he : tag.en}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WOMEN-ONLY (PROPOSED) ================= */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container">
          <div className="sd-card overflow-hidden rounded-[28px] lg:grid lg:grid-cols-2">
            <div className="relative min-h-[20rem]">
              <Image
                src={photoUrl("alpineValleyTrekker", 900)}
                alt={isHe ? "טיול נשים בנפאל" : "Women trekking in Nepal"}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div
                className="sd-card--glass-light absolute bottom-5 start-5 flex items-center gap-3 rounded-2xl p-3"
              >
                <Image
                  src={guidePortraitUrl("sita", 160)}
                  alt="Sita G."
                  width={48}
                  height={48}
                  className="sd-avatar object-cover"
                />
                <div>
                  <b className="block text-sm text-[var(--navy-900)]">
                    Sita G. · {common.illustrativeBadge}
                  </b>
                  <span className="sd-xs sd-muted">
                    {isHe ? "אנפורנה ולנגטנג · 9 שנות הדרכה" : "Annapurna & Langtang · 9 yrs"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5 p-7 sm:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="sd-eyebrow">
                  {isHe ? "יציאות נשים בלבד" : "Women-only departures"}
                </span>
                <span className="sd-proposed-flag">{common.proposedFlag}</span>
              </div>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {isHe
                  ? "קבוצות בהובלת נשים, עבור נשים."
                  : "Groups led by women, for women."}
              </h2>
              <p className="sd-lead">{copy.womenOnlyNoticeBody}</p>
              <div className="mt-auto flex flex-wrap items-center gap-3">
                <Link href={`/${locale}/enquiry`} className="sd-btn sd-btn--navy">
                  {isHe ? "הרשמה לעדכון (ללא מקדמה)" : "Register interest"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GUARANTEE TO RUN TIMELINE (PROPOSED) ================= */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.guaranteeEyebrow}</span>
              <h2 className="sd-h2 text-white">{copy.guaranteeTitle}</h2>
            </div>
            <span className="sd-proposed-flag">{copy.guaranteeFlag}</span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "ANY TIME",
                stepHe: "בכל שלב",
                tEn: "Book with deposit",
                tHe: "שמירת מקום עם מקדמה",
                bEn: "Your seat counts toward the minimum 4-trekker threshold.",
                bHe: "המקום שלך נספר מיד לקראת סף 4 המטיילים.",
              },
              {
                step: "4 TRAVELLERS",
                stepHe: "4 מטיילים",
                tEn: "Date turns Guaranteed",
                tHe: "התאריך הופך למובטח",
                bEn: "Once 4 paid travellers join, the departure runs.",
                bHe: "מרגע שיש 4 מטיילים מאושרים, היציאה מתקיימת.",
              },
              {
                step: "DAY −45",
                stepHe: "45 יום לפני",
                tEn: "Clear decision day",
                tHe: "יום החלטה שקוף",
                bEn: "If under 4, we contact you directly — zero last-minute silence.",
                bHe: "אם הקבוצה מתחת ל-4, פונים אליכם מיד — בלי הפתעות של הרגע האחרון.",
              },
              {
                step: "YOUR CHOICE",
                stepHe: "בחירה שלכם",
                tEn: "Move, private or refund",
                tHe: "מעבר, פרטי או החזר",
                bEn: `Switch dates free, convert to private, or request deposit refund (${copy.refundTermsPlaceholder}).`,
                bHe: `מעבר תאריך חינם, הפיכה לפרטי, או החזר מקדמה (${copy.refundTermsPlaceholder}).`,
              },
            ].map((item) => (
              <div key={item.step} className="sd-card sd-card--dark sd-card--pad space-y-2">
                <span className="sd-mono text-xs font-bold text-[var(--glacier-400)]">
                  {isHe ? item.stepHe : item.step}
                </span>
                <h3 className="sd-h4 text-white">
                  {isHe ? item.tHe : item.tEn}
                </h3>
                <p className="sd-small text-white/75">
                  {isHe ? item.bHe : item.bEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
