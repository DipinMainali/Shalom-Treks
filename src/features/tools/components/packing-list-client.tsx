"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Printer,
  RotateCcw,
  ShieldCheck,
  Tag,
  XCircle,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import {
  PACKING_ITEMS,
  type PackingItem,
} from "@/features/tools/data/curated-treks";

type PackingSeason = "autumn" | "spring" | "winter" | "monsoon";

interface StoredPackingState {
  checkedIds: string[];
  rentIds: string[];
  season: PackingSeason;
}

const STORAGE_KEY = "shalom_treks_packing_v2";
const STORE_EVENT = "shalom-packing-store-change";

const DEFAULT_CHECKED = PACKING_ITEMS.filter((i) => i.defaultChecked).map(
  (i) => i.id,
);
const DEFAULT_RENT = PACKING_ITEMS.filter((i) => i.defaultRent).map(
  (i) => i.id,
);

const DEFAULT_STATE: StoredPackingState = {
  checkedIds: DEFAULT_CHECKED,
  rentIds: DEFAULT_RENT,
  season: "autumn",
};
const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_STATE);

function subscribePackingStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) callback();
  };
  const onLocal = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORE_EVENT, onLocal);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORE_EVENT, onLocal);
  };
}

function getPackingSnapshot(): string {
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getPackingServerSnapshot(): string {
  return DEFAULT_SNAPSHOT;
}

function parsePackingSnapshot(raw: string): StoredPackingState {
  try {
    const parsed = JSON.parse(raw) as Partial<StoredPackingState>;
    const season: PackingSeason =
      parsed.season === "autumn" ||
      parsed.season === "spring" ||
      parsed.season === "winter" ||
      parsed.season === "monsoon"
        ? parsed.season
        : "autumn";
    return {
      checkedIds: Array.isArray(parsed.checkedIds)
        ? parsed.checkedIds
        : DEFAULT_CHECKED,
      rentIds: Array.isArray(parsed.rentIds) ? parsed.rentIds : DEFAULT_RENT,
      season,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writePackingStore(next: StoredPackingState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // ignore storage errors
  }
}

const CATEGORIES: Array<{
  id: PackingItem["category"];
  titleEn: string;
  titleHe: string;
  shortEn: string;
  shortHe: string;
}> = [
  { id: "clothing", titleEn: "1. Clothing & Layering", titleHe: "1. ביגוד ושכבות", shortEn: "Clothing", shortHe: "ביגוד" },
  { id: "footwear", titleEn: "2. Footwear", titleHe: "2. הנעלה", shortEn: "Footwear", shortHe: "הנעלה" },
  { id: "sleeping", titleEn: "3. Sleeping & Shelter", titleHe: "3. שינה ולינה", shortEn: "Sleeping", shortHe: "שינה" },
  { id: "gear", titleEn: "4. Gear & Trekking Poles", titleHe: "4. ציוד ומקלות הליכה", shortEn: "Gear", shortHe: "ציוד" },
  { id: "electronics", titleEn: "5. Electronics & Power", titleHe: "5. אלקטרוניקה וחשמל", shortEn: "Power", shortHe: "חשמל" },
  { id: "toiletries", titleEn: "6. Toiletries & First-Aid", titleHe: "6. היגיינה ועזרה ראשונה", shortEn: "First-Aid", shortHe: "עזרה ראשונה" },
  { id: "documents", titleEn: "7. Documents & Cash", titleHe: "7. מסמכים ומזומן", shortEn: "Docs", shortHe: "מסמכים" },
];

export function PackingListClient({
  locale,
  copy,
  common,
}: {
  locale: Locale;
  copy: ToolsCopy["packingList"];
  common: ToolsCopy["common"];
}) {
  const isHe = locale === "he";

  const snapshot = useSyncExternalStore(
    subscribePackingStore,
    getPackingSnapshot,
    getPackingServerSnapshot,
  );
  const { checkedIds, rentIds, season } = useMemo(
    () => parsePackingSnapshot(snapshot),
    [snapshot],
  );

  const toggleChecked = useCallback(
    (id: string) => {
      const nextChecked = checkedIds.includes(id)
        ? checkedIds.filter((x) => x !== id)
        : [...checkedIds, id];
      writePackingStore({ checkedIds: nextChecked, rentIds, season });
    },
    [checkedIds, rentIds, season],
  );

  const setRentMode = useCallback(
    (id: string, rent: boolean) => {
      const nextRent = rent
        ? rentIds.includes(id)
          ? rentIds
          : [...rentIds, id]
        : rentIds.filter((x) => x !== id);
      writePackingStore({ checkedIds, rentIds: nextRent, season });
    },
    [checkedIds, rentIds, season],
  );

  const setSeason = useCallback(
    (nextSeason: PackingSeason) => {
      writePackingStore({ checkedIds, rentIds, season: nextSeason });
    },
    [checkedIds, rentIds],
  );

  const handleReset = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new Event(STORE_EVENT));
      } catch {
        // ignore
      }
    }
  }, []);

  const stats = useMemo(() => {
    const totalCount = PACKING_ITEMS.length;
    const packedCount = checkedIds.length;
    const packedPct = Math.round((packedCount / totalCount) * 100);

    // Duffel weight = items with location === "duffel"
    let duffelGrams = 0;
    const byCategoryGrams: Record<PackingItem["category"], number> = {
      clothing: 0,
      footwear: 0,
      sleeping: 0,
      gear: 0,
      electronics: 0,
      toiletries: 0,
      documents: 0,
    };

    for (const item of PACKING_ITEMS) {
      if (item.location === "duffel") {
        // Winter season adds ~300g extra cold layer awareness
        const seasonBoost =
          season === "winter" && item.id === "down-jacket" ? 200 : 0;
        const g = item.weightGrams + seasonBoost;
        duffelGrams += g;
        byCategoryGrams[item.category] += g;
      }
    }

    const duffelKg = duffelGrams / 1000;
    const capKg = 10.0;
    const marginKg = capKg - duffelKg;
    const meterPct = Math.min(100, Math.round((duffelKg / capKg) * 100));

    let rentSavedGrams = 0;
    let rentTotalUsd = 0;
    for (const item of PACKING_ITEMS) {
      if (item.rentable && rentIds.includes(item.id)) {
        rentSavedGrams += item.weightGrams;
        rentTotalUsd += item.rentEstTotalUsd ?? 0;
      }
    }

    return {
      totalCount,
      packedCount,
      packedPct,
      duffelKg,
      marginKg,
      meterPct,
      byCategoryGrams,
      rentCount: rentIds.length,
      rentSavedKg: (rentSavedGrams / 1000).toFixed(2),
      rentTotalUsd,
    };
  }, [checkedIds, rentIds, season]);

  const seasonTip = (() => {
    switch (season) {
      case "winter":
        return isHe
          ? "חורף: −15°C שק שינה, מעיל פוך ומיקרו-ספייקס חיוניים."
          : "Winter: −15°C bag, heavy down & microspikes essential.";
      case "monsoon":
        return isHe
          ? "מונסון: מעיל גשם אטום, כיסוי תרמיל וגייטרס נגד בוץ."
          : "Monsoon: waterproof hardshell, pack cover & gaiters essential.";
      case "spring":
        return isHe
          ? "אביב (פסח): ימים חמימים ורוחות קרות אחר הצהריים."
          : "Spring (Passover): warmer days, crisp winds above 3,500 m.";
      default:
        return isHe
          ? "סתיו (סוכות): שמיים צלולים ולילות קרים (~−8°C בגובה)."
          : "Autumn (Sukkot): clear days, −8°C nights at high lodges.";
    }
  })();

  return (
    <div className="w-full">
      {/* ================= TOP SUMMARY DOCK ================= */}
      <section className="sd-container pt-8">
        <div className="sd-card grid grid-cols-1 items-center gap-6 rounded-[28px] p-6 shadow-xl lg:grid-cols-[1fr_1.3fr_1.1fr_auto]">
          {/* Overall Packed */}
          <div className="space-y-2 border-b border-[var(--line)] pb-4 lg:border-b-0 lg:border-e lg:pb-0 lg:pe-5">
            <div className="sd-mono flex items-center justify-between text-[11px] font-bold uppercase text-[var(--ink-500)]">
              <span>{copy.overallPacked}</span>
              <span className="text-[var(--blue-600)]">{stats.packedPct}%</span>
            </div>
            <div className="flex items-baseline gap-2">
              <b className="sd-mono text-2xl text-[var(--navy-900)]">
                <bdi dir="ltr">
                  {stats.packedCount} / {stats.totalCount}
                </bdi>
              </b>
              <span className="sd-xs sd-muted">{copy.itemsChecked}</span>
            </div>
            <div className="sd-progress">
              <span style={{ width: `${stats.packedPct}%` }} />
            </div>
            <span className="sd-xs sd-muted block">{copy.savedLocalNote}</span>
          </div>

          {/* 10 kg Duffel Weight Gauge */}
          <div className="space-y-2 border-b border-[var(--line)] pb-4 lg:border-b-0 lg:border-e lg:pb-0 lg:pe-5">
            <div className="sd-mono flex items-center justify-between gap-2 text-[11px] font-bold uppercase text-[var(--ink-500)]">
              <span>{copy.duffelMeter}</span>
              <span
                className={`sd-badge ${stats.marginKg < 0 ? "sd-badge--err" : "sd-badge--warn"}`}
              >
                {stats.marginKg < 0 ? (
                  copy.overLimitWarn
                ) : (
                  <>
                    <bdi dir="ltr">{stats.marginKg.toFixed(1)} kg</bdi>{" "}
                    {copy.marginLeft}
                  </>
                )}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <b className="sd-mono text-2xl text-[var(--navy-900)]">
                <bdi dir="ltr">{stats.duffelKg.toFixed(1)} / 10.0 kg</bdi>
              </b>
              <span className="sd-xs sd-muted">{copy.porterLimit}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[var(--ice-100)]">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${stats.meterPct}%`,
                  background:
                    "linear-gradient(90deg, var(--glacier-400) 0%, var(--glacier-500) 48%, var(--blue-500) 75%, var(--ember-500) 100%)",
                }}
              />
            </div>
            <div className="sd-mono flex justify-between text-[10.5px] text-[var(--ink-400)]">
              <span>0 kg</span>
              <span className="text-[var(--blue-600)]">7.0 kg</span>
              <span className="text-[var(--ember-600)]">10.0 kg max</span>
            </div>
          </div>

          {/* Season Selector */}
          <div className="space-y-2 border-b border-[var(--line)] pb-4 lg:border-b-0 lg:border-e lg:pb-0 lg:pe-5">
            <span className="sd-mono block text-[11px] font-bold uppercase text-[var(--ink-500)]">
              {copy.seasonPreset}
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(["autumn", "spring", "winter", "monsoon"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeason(s)}
                  className={`sd-chip cursor-pointer justify-center text-xs ${
                    season === s ? "sd-chip--active" : ""
                  }`}
                >
                  {copy.seasons[s]}
                </button>
              ))}
            </div>
            <span className="sd-xs sd-muted block">{seasonTip}</span>
          </div>

          {/* Print & Reset */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="sd-btn sd-btn--navy sd-btn--sm"
            >
              <Printer className="size-4" aria-hidden="true" />
              <span>{common.printBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="sd-btn sd-btn--outline sd-btn--sm"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>{common.resetBtn}</span>
            </button>
          </div>
        </div>

        {/* Rental Roll-up Strip */}
        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4"
          style={{
            background: "var(--glacier-100)",
            borderColor: "var(--ok-bd)",
          }}
        >
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--ok-bd)] bg-white text-[var(--blue-600)]">
              <Tag className="size-4" aria-hidden="true" />
            </span>
            <div className="text-sm text-[var(--navy-900)]">
              <b>
                {stats.rentCount} {copy.rentalSavingsPrefix}{" "}
                <bdi dir="ltr">{stats.rentSavedKg} kg</bdi>{" "}
                {copy.rentalAirlineSuffix}
              </b>
              <div className="sd-xs sd-muted">{copy.rentalRateNote}</div>
            </div>
          </div>
          <div className="text-end">
            <div className="sd-mono text-xl font-bold text-[var(--navy-900)]">
              <bdi dir="ltr">~${stats.rentTotalUsd}</bdi>{" "}
              <small className="text-xs font-normal text-[var(--ink-500)]">
                {isHe ? "/ 14 ימים" : "/ 14 days"}
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN TWO-COLUMN CHECKLIST ================= */}
      <section className="sd-container py-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[18rem_1fr]">
          {/* Left Sticky Rail */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
            <div className="sd-card sd-card--pad space-y-3 rounded-2xl">
              <span className="sd-mono text-xs font-bold uppercase text-[var(--ink-500)]">
                {copy.categoriesTitle} · <bdi dir="ltr">{stats.packedCount}/{stats.totalCount}</bdi>
              </span>
              <nav className="flex flex-col gap-1">
                {CATEGORIES.map((cat) => {
                  const catItems = PACKING_ITEMS.filter(
                    (i) => i.category === cat.id,
                  );
                  const catDone = catItems.filter((i) =>
                    checkedIds.includes(i.id),
                  ).length;
                  return (
                    <a
                      key={cat.id}
                      href={`#pack-${cat.id}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[var(--ink-700)] transition hover:bg-[var(--snow)]"
                    >
                      <span>{isHe ? cat.titleHe : cat.titleEn}</span>
                      <span className="sd-mono rounded-full bg-[var(--snow)] px-2 py-0.5 text-[11px] text-[var(--ink-500)]">
                        <bdi dir="ltr">
                          {catDone}/{catItems.length}
                        </bdi>
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Weight Breakdown */}
            <div className="sd-card sd-card--pad space-y-3 rounded-2xl">
              <div className="flex items-center justify-between">
                <span className="sd-mono text-xs font-bold uppercase text-[var(--ink-500)]">
                  {copy.duffelBreakdownTitle}
                </span>
                <span className="sd-mono text-xs font-bold text-[var(--navy-900)]">
                  <bdi dir="ltr">{Math.round(stats.duffelKg * 1000)} g</bdi>
                </span>
              </div>
              {CATEGORIES.map((cat) => {
                const g = stats.byCategoryGrams[cat.id];
                const pct = Math.min(100, Math.round((g / 4000) * 100));
                return (
                  <div
                    key={cat.id}
                    className="grid items-center gap-2 text-xs"
                    style={{ gridTemplateColumns: "4.6rem 1fr 3.2rem" }}
                  >
                    <span className="truncate text-[var(--ink-700)]">
                      {isHe ? cat.shortHe : cat.shortEn}
                    </span>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--ice-100)]">
                      <span
                        className="block h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background:
                            g > 2500 ? "var(--ember-500)" : "var(--blue-500)",
                        }}
                      />
                    </div>
                    <span className="sd-mono text-end text-[11px] text-[var(--ink-500)]">
                      <bdi dir="ltr">{g} g</bdi>
                    </span>
                  </div>
                );
              })}
              <p className="sd-xs sd-muted border-t border-dashed border-[var(--line)] pt-2">
                {copy.wornNote}
              </p>
            </div>

            {/* Porter Welfare Note */}
            <div className="sd-card sd-card--tint sd-card--pad space-y-2 rounded-2xl">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--navy-900)]">
                <ShieldCheck
                  className="size-4 text-[var(--blue-600)]"
                  aria-hidden="true"
                />
                <span>{copy.porterWelfareTitle}</span>
              </div>
              <p className="sd-xs sd-muted">{copy.porterWelfareBody}</p>
              <Link
                href={`/${locale}/impact`}
                className="text-xs font-bold text-[var(--blue-600)] hover:underline"
              >
                {isHe ? "אמנת הסבלים המלאה ←" : "Read porter welfare standard →"}
              </Link>
            </div>
          </aside>

          {/* Right 7 Category Cards */}
          <div className="flex flex-col gap-6">
            {CATEGORIES.map((cat) => {
              const catItems = PACKING_ITEMS.filter(
                (i) => i.category === cat.id,
              );
              const catDone = catItems.filter((i) =>
                checkedIds.includes(i.id),
              ).length;
              const catWeight = stats.byCategoryGrams[cat.id];

              return (
                <section
                  key={cat.id}
                  id={`pack-${cat.id}`}
                  className="sd-card scroll-mt-28 overflow-hidden rounded-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--snow)] px-5 py-4">
                    <div>
                      <h2 className="text-base font-bold text-[var(--navy-900)]">
                        {isHe ? cat.titleHe : cat.titleEn}
                      </h2>
                      <span className="sd-xs sd-muted">
                        {isHe ? "משקל דאפל:" : "Duffel subtotal:"}{" "}
                        <b className="sd-mono">
                          <bdi dir="ltr">{catWeight} g</bdi>
                        </b>
                      </span>
                    </div>
                    <span className="sd-badge sd-badge--ok sd-mono">
                      <bdi dir="ltr">
                        {catDone} / {catItems.length}
                      </bdi>
                    </span>
                  </div>

                  <div className="divide-y divide-dashed divide-[var(--line)]">
                    {catItems.map((item) => {
                      const isChecked = checkedIds.includes(item.id);
                      const isRented = item.rentable && rentIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className="flex flex-col justify-between gap-3 px-5 py-3.5 sm:flex-row sm:items-center"
                          style={{
                            background: isRented
                              ? "rgb(230 247 252 / 42%)"
                              : "#ffffff",
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={isChecked}
                              onClick={() => toggleChecked(item.id)}
                              className="mt-0.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-md border transition"
                              style={{
                                background: isChecked
                                  ? "var(--navy-900)"
                                  : "#ffffff",
                                borderColor: isChecked
                                  ? "var(--navy-900)"
                                  : "var(--stone-300)",
                                color: "#ffffff",
                              }}
                            >
                              {isChecked && <Check className="size-3.5" aria-hidden="true" />}
                            </button>

                            <div>
                              <button
                                type="button"
                                onClick={() => toggleChecked(item.id)}
                                className={`cursor-pointer text-start text-sm font-bold ${
                                  isChecked
                                    ? "text-[var(--ink-500)] line-through"
                                    : "text-[var(--navy-900)]"
                                }`}
                              >
                                {isHe ? item.nameHe : item.nameEn}
                              </button>
                              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-500)]">
                                <span
                                  className="sd-mono rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                                  style={{
                                    background:
                                      item.location === "duffel"
                                        ? "var(--ice-100)"
                                        : "var(--rhodo-100)",
                                    color:
                                      item.location === "duffel"
                                        ? "var(--navy-700)"
                                        : "var(--rhodo-600)",
                                  }}
                                >
                                  {item.location === "duffel"
                                    ? isHe
                                      ? "דאפל"
                                      : "Duffel"
                                    : item.location === "daypack"
                                      ? isHe
                                        ? "תרמיל יום"
                                        : "Daypack"
                                      : isHe
                                        ? "עליכם"
                                        : "Worn"}
                                </span>
                                <span>{isHe ? item.noteHe : item.noteEn}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-end gap-3 ps-9 sm:ps-0">
                            <span className="sd-mono rounded-full border border-[var(--line)] bg-[var(--snow)] px-2.5 py-0.5 text-xs text-[var(--ink-700)]">
                              {isHe ? item.qtyHe : item.qtyEn}
                            </span>
                            <span className="sd-mono w-16 text-end text-xs font-bold text-[var(--navy-900)]">
                              <bdi dir="ltr">{item.weightGrams} g</bdi>
                            </span>

                            {item.includedFree ? (
                              <span className="sd-badge sd-badge--ok">
                                ✓ {copy.includedFree}
                              </span>
                            ) : item.rentable ? (
                              <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--snow)] p-0.5">
                                <button
                                  type="button"
                                  onClick={() => setRentMode(item.id, false)}
                                  className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition"
                                  style={{
                                    background: !isRented
                                      ? "var(--navy-900)"
                                      : "transparent",
                                    color: !isRented
                                      ? "#ffffff"
                                      : "var(--ink-500)",
                                  }}
                                >
                                  {copy.bringMine}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setRentMode(item.id, true)}
                                  className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition"
                                  style={{
                                    background: isRented
                                      ? "var(--glacier-500)"
                                      : "transparent",
                                    color: isRented
                                      ? "var(--navy-950)"
                                      : "var(--ink-500)",
                                  }}
                                >
                                  {copy.rentThamel}{" "}
                                  <bdi dir="ltr">
                                    ~${item.rentRatePerDayUsd}/
                                    {isHe ? "יום" : "d"}
                                  </bdi>
                                </button>
                              </div>
                            ) : (
                              <span className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-3 py-1 text-[11px] font-semibold text-[var(--ink-500)]">
                                {copy.bringMine}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {/* What NOT to Bring */}
            <div
              className="rounded-3xl p-7 text-white shadow-xl"
              style={{ background: "var(--grad-night)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="sd-h3 text-white">{copy.whatNotTitle}</h3>
                  <p className="sd-small mt-1 text-white/75">{copy.whatNotSub}</p>
                </div>
                <Image
                  src="/images/3d/trek-pack-gear.png"
                  alt=""
                  width={72}
                  height={72}
                  unoptimized
                  className="hidden sm:block"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {copy.whatNotItems.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4"
                  >
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-full"
                      style={{
                        background: "rgb(232 96 60 / 22%)",
                        color: "var(--ember-400)",
                      }}
                    >
                      <XCircle className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <b className="block text-sm text-white">{item.title}</b>
                      <span className="sd-xs text-white/70">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
