"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  CloudRain,
  Plus,
  Sun,
  Thermometer,
  Users,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { photoUrl } from "@/features/home/home-images";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import type { CuratedTrek, SeasonSuitability } from "@/features/tools/data/curated-treks";

type PlannerMetric = "conditions" | "crowds" | "temperature" | "rain";

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_HE = ["ינו", "פבר", "מרץ", "אפר", "מאי", "יונ", "יול", "אוג", "ספט", "אוק", "נוב", "דצמ"];

const MONTHS_FULL_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_FULL_HE = [
  "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני",
  "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר",
];

// Monthly illustrative climate metrics at ~3,500 m
const MONTHLY_TEMP_C = ["+2°", "+4°", "+9°", "+13°", "+16°", "+17°", "+17°", "+16°", "+15°", "+12°", "+7°", "+4°"];
const MONTHLY_NIGHT_C = ["−10°", "−8°", "−3°", "+1°", "+4°", "+7°", "+8°", "+8°", "+5°", "−1°", "−5°", "−8°"];
const MONTHLY_RAIN_MM = ["12 mm", "18 mm", "32 mm", "48 mm", "85 mm", "240 mm", "390 mm", "340 mm", "145 mm", "24 mm", "10 mm", "8 mm"];
const MONTHLY_CROWD_EN = ["Quiet", "Quiet", "Busy", "Peak", "Moderate", "Empty", "Empty", "Empty", "Moderate", "Peak", "Busy", "Quiet"];
const MONTHLY_CROWD_HE = ["שקט", "שקט", "עמוס", "שיא", "בינוני", "ריק", "ריק", "ריק", "בינוני", "שיא", "עמוס", "שקט"];

function cellToneForSuitability(s: SeasonSuitability): { bg: string; fg: string; border: string } {
  switch (s) {
    case "peak":
      return { bg: "var(--glacier-500)", fg: "var(--navy-950)", border: "rgb(11 22 40 / 8%)" };
    case "good":
      return { bg: "var(--glacier-200)", fg: "var(--navy-900)", border: "rgb(79 195 224 / 32%)" };
    case "fair":
      return { bg: "var(--ice-100)", fg: "var(--blue-600)", border: "rgb(58 102 144 / 16%)" };
    case "cold":
      return { bg: "var(--rhodo-100)", fg: "var(--rhodo-600)", border: "rgb(194 65 107 / 22%)" };
    case "avoid":
      return { bg: "var(--ember-100)", fg: "var(--ember-600)", border: "rgb(232 96 60 / 28%)" };
  }
}

export function SeasonPlannerClient({
  locale,
  copy,
  treks,
}: {
  locale: Locale;
  copy: ToolsCopy["seasonPlanner"];
  treks: CuratedTrek[];
}) {
  const isHe = locale === "he";
  const [metric, setMetric] = useState<PlannerMetric>("conditions");
  const [selectedMonth, setSelectedMonth] = useState<number>(9); // October (0-indexed)
  const [openQa, setOpenQa] = useState<number>(0);

  const sixRoutes = treks.slice(0, 6);

  const suitabilityWord = (s: SeasonSuitability): string => {
    switch (s) {
      case "peak":
        return isHe ? "שיא" : "Peak";
      case "good":
        return isHe ? "טוב" : "Good";
      case "fair":
        return isHe ? "סביר" : "Fair";
      case "cold":
        return isHe ? "קר" : "Cold";
      case "avoid":
        return isHe ? "גשם" : "Wet";
    }
  };

  const cellContent = (trek: CuratedTrek, mIdx: number) => {
    const s = trek.monthHeatmap[mIdx];
    const baseTemp = parseInt(MONTHLY_TEMP_C[mIdx], 10);
    const altAdjust = trek.maxAltitudeMeters > 5000 ? -2 : trek.maxAltitudeMeters < 3800 ? +3 : 0;
    const adjusted = baseTemp + altAdjust;
    const tempStr = `${adjusted >= 0 ? "+" : ""}${adjusted}°`;

    if (metric === "conditions") {
      return { top: suitabilityWord(s), sub: tempStr };
    }
    if (metric === "crowds") {
      return {
        top: isHe ? MONTHLY_CROWD_HE[mIdx] : MONTHLY_CROWD_EN[mIdx],
        sub: trek.crowdLevel === "low" ? (isHe ? "שקט" : "Quiet") : suitabilityWord(s),
      };
    }
    if (metric === "temperature") {
      return { top: tempStr, sub: MONTHLY_NIGHT_C[mIdx] };
    }
    return { top: MONTHLY_RAIN_MM[mIdx], sub: suitabilityWord(s) };
  };

  const selectedMonthName = isHe
    ? MONTHS_FULL_HE[selectedMonth]
    : MONTHS_FULL_EN[selectedMonth];

  const monthSummary = (() => {
    if (selectedMonth >= 9 && selectedMonth <= 10) {
      return {
        badgeEn: "Peak Autumn Window",
        badgeHe: "שיא עונת הסתיו",
        summaryEn:
          "Crispest visibility of the year after monsoon dust settles. Warm sunny afternoons and frosty nights above 3,400 m. Lodges and Lukla flights book out 3–5 months early.",
        summaryHe:
          "הראות החדה ביותר בשנה לאחר שהמונסון שוטף את האבק. ימי שמש נעימים ולילות קרים מעל 3,400 מ׳. טיסות לוקלה ולודג׳ים מתמלאים 3–5 חודשים מראש.",
        clarityPcts: [95, 92, 86, 70],
        crowdSegments: 5,
        earlyItemsEn: [
          "Lukla morning flights (Oct 5–25)",
          "Namche & Dingboche private rooms",
          "Hebrew-speaking guide dates (Sukkot)",
        ],
        earlyItemsHe: [
          "טיסות בוקר ללוקלה (5–25 באוק׳)",
          "חדרים פרטיים בנאמצ׳ה ודינגבוצ׳ה",
          "מדריכים דוברי עברית (סוכות)",
        ],
      };
    }
    if (selectedMonth >= 2 && selectedMonth <= 4) {
      return {
        badgeEn: "Passover & Rhododendron Spring",
        badgeHe: "אביב פסח ופריחת רודודנדרון",
        summaryEn:
          "Milder night temperatures and vivid red/pink rhododendron blooms across Annapurna and Langtang. Light afternoon haze below 3,000 m, crystal mornings up high.",
        summaryHe:
          "לילות מתונים יותר ופריחת רודודנדרון אדומה באנאפורנה ולנגטנג. בקרים צלולים בגובה עם אובך קל אחר הצהריים בעמקים הנמוכים.",
        clarityPcts: [88, 84, 72, 58],
        crowdSegments: 4,
        earlyItemsEn: [
          "Passover group departures",
          "Annapurna Sanctuary teahouses",
          "Kathmandu–Lukla flights",
        ],
        earlyItemsHe: [
          "קבוצות חג הפסח",
          "בתי תה בשמורת אנאפורנה",
          "טיסות לוקלה",
        ],
      };
    }
    if (selectedMonth >= 5 && selectedMonth <= 7) {
      return {
        badgeEn: "Summer Monsoon Caution",
        badgeHe: "עונת המונסון — זהירות",
        summaryEn:
          "Heavy afternoon rain, slippery steps, leeches in lower forests, and frequent Lukla cancellations. Not recommended for classic south-slope passes.",
        summaryHe:
          "גשמי צהריים כבדים, שבילים חלקים ועיכובים תכופים בטיסות ללוקלה. פחות מומלץ למסלולי המרכז והדרום.",
        clarityPcts: [34, 24, 18, 12],
        crowdSegments: 1,
        earlyItemsEn: [
          "Rain-shadow Mustang / Dolpo only",
          "Extra flight buffer days essential",
          "Waterproof shells & gaiters",
        ],
        earlyItemsHe: [
          "אזורי צל-גשם כמו מוסטאנג בלבד",
          "ימי גיבוי חובה לכל טיסה",
          "מעיל גשם אטום וגייטרס",
        ],
      };
    }
    return {
      badgeEn: "Quiet Winter / Shoulder",
      badgeHe: "חורף שקט / עונת מעבר",
      summaryEn:
        "Quiet trails, bright blue morning skies, and crisp cold nights. High passes above 5,000 m can close in snow, while Poon Hill, ABC, and lower Khumbu shine.",
      summaryHe:
        "שבילים שקטים, שמיים כחולים ולילות קרים. פאסים מעל 5,000 מ׳ עלולים להיסגר בשלג, בעוד פון היל, ABC וחומבו התחתון נהדרים.",
      clarityPcts: [90, 88, 82, 74],
      crowdSegments: 2,
      earlyItemsEn: [
        "−15°C sleeping bag essential",
        "Lower routes under 4,200 m",
        "No advance room crunch",
      ],
      earlyItemsHe: [
        "שק שינה −15°C חובה",
        "עדיפות למסלולים מתחת ל-4,200 מ׳",
        "זמינות גבוהה בבתי התה",
      ],
    };
  })();

  const cadenceMonths = [
    { mEn: "Jan", mHe: "ינו", total: 2, pct: 18 },
    { mEn: "Feb", mHe: "פבר", total: 3, pct: 26 },
    { mEn: "Mar", mHe: "מרץ", total: 6, pct: 54 },
    { mEn: "Apr", mHe: "אפר", total: 9, pct: 82 },
    { mEn: "May", mHe: "מאי", total: 5, pct: 46 },
    { mEn: "Jun", mHe: "יונ", total: 0, pct: 6 },
    { mEn: "Jul", mHe: "יול", total: 0, pct: 6 },
    { mEn: "Aug", mHe: "אוג", total: 1, pct: 10 },
    { mEn: "Sep", mHe: "ספט", total: 4, pct: 36 },
    { mEn: "Oct", mHe: "אוק", total: 11, pct: 100 },
    { mEn: "Nov", mHe: "נוב", total: 8, pct: 74 },
    { mEn: "Dec", mHe: "דצמ", total: 3, pct: 26 },
  ];

  const quietCards = [
    {
      monthEn: "February · Late Winter",
      monthHe: "פברואר · סוף החורף",
      titleEn: "Annapurna Base Camp & Poon Hill",
      titleHe: "מחנה הבסיס אנפורנה ופון היל",
      descEn:
        "Crisp morning visibility before March crowds arrive, with warm hot springs at Jhinu Danda.",
      descHe:
        "ראות בוקר חדה לפני עומס מרץ, עם מעיינות חמים מפנקים בג׳ינו דנדה.",
      photo: photoUrl("annapurnaFlags", 800),
      slug: "annapurna-base-camp",
    },
    {
      monthEn: "Early December · Post-Rush",
      monthHe: "תחילת דצמבר · אחרי השיא",
      titleEn: "Everest View & Khumjung",
      titleHe: "תצפית אוורסט וחומג׳ונג",
      descEn:
        "Clear Sherpa valleys below 3,900 m without October lodge queues — bring warm layers for evenings.",
      descHe:
        "עמקי השרפה מתחת ל-3,900 מ׳ ללא תורים בלודג׳ים — הצטיידו בשכבות חמות לערב.",
      photo: photoUrl("himalayaSnowPeak", 800),
      slug: "everest-view-khumjung",
    },
    {
      monthEn: "September · Early Autumn",
      monthHe: "ספטמבר · ראשית הסתיו",
      titleEn: "Langtang Valley & Kyanjin Ri",
      titleHe: "עמק לנגטנג וקינג׳ין רי",
      descEn:
        "Lush green waterfalls right after monsoon fades and quiet trails before Dashain peak week.",
      descHe:
        "מפלים ירוקים מיד עם דעיכת המונסון ושבילים שקטים לפני שבוע השיא של דשאין.",
      photo: photoUrl("cairnFlags", 800),
      slug: "langtang-valley",
    },
  ];

  const seasonalFaqs = [
    {
      qEn: "When do Passover and Sukkot fall for Nepal trekking?",
      qHe: "איך משתלבים פסח וסוכות עם עונות הטרקים בנפאל?",
      aEn: "Passover usually lands in late March or April (peak spring bloom) and Sukkot lands in late September or October (peak autumn clarity). Both coincide with busy international weeks — book flights and lodges early.",
      aHe: "פסח נופל לרוב בסוף מרץ או באפריל (פריחת האביב) וסוכות בסוף ספטמבר או באוקטובר (שיא הראות הסתווית). אלו שבועות מבוקשים — מומלץ לשריין טיסות ולינות מראש.",
    },
    {
      qEn: "Is it safe to trek during winter (December–February)?",
      qHe: "האם בטוח לצאת לטרק בחורף (דצמבר–פברואר)?",
      aEn: "Below 4,200 m (Poon Hill, Khumjung, ABC with warm gear) winter skies are wonderfully clear. Above 5,000 m (Thorong La, Larkya La), heavy snow can close passes — we never gamble on blocked passes.",
      aHe: "מתחת ל-4,200 מ׳ (פון היל, חומג׳ונג, ABC עם ציוד חם) השמיים בהירים וצלולים. מעל 5,000 מ׳ (ת׳ורונג לה, לארקיה לה) שלג כבד עלול לסגור את המעברים.",
    },
    {
      qEn: "Why are seasonal ratings labeled illustrative averages?",
      qHe: "למה נתוני מזג האוויר מסומנים כממוצעים להמחשה?",
      aEn: "Mountain weather shifts rapidly and we do not fabricate live weather feeds here. Use this matrix to choose your window, and check forecast briefings with your Kathmandu guide 72 hours before departure.",
      aHe: "מזג האוויר בהרים משתנה במהירות ואיננו מציגים תחזית חיה מזויפת. המטריצה מיועדת לבחירת החלון המתאים, ו-72 שעות לפני היציאה מבצעים תדריך מזג אוויר מול המדריך.",
    },
  ];

  return (
    <div className="w-full">
      {/* ================= METRIC SWITCHER + 12-MONTH HEATMAP ================= */}
      <section className="sd-container py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="sd-mono text-xs font-bold uppercase text-[var(--ink-500)]">
              {copy.metricLabel}
            </span>
            <div className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--line)] bg-white p-1 shadow-sm">
              {(
                [
                  { id: "conditions" as const, icon: Sun, lbl: copy.metrics.conditions },
                  { id: "crowds" as const, icon: Users, lbl: copy.metrics.crowds },
                  { id: "temperature" as const, icon: Thermometer, lbl: copy.metrics.temperature },
                  { id: "rain" as const, icon: CloudRain, lbl: copy.metrics.rain },
                ]
              ).map((m) => {
                const Icon = m.icon;
                const active = metric === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMetric(m.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition"
                    style={{
                      background: active ? "var(--navy-900)" : "transparent",
                      color: active ? "#ffffff" : "var(--ink-700)",
                    }}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{m.lbl}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-500)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-[var(--glacier-500)]" />
              {copy.legend[0]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-[var(--glacier-200)]" />
              {copy.legend[1]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-[var(--ice-100)]" />
              {copy.legend[2]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-[var(--rhodo-100)]" />
              {copy.legend[3]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-[var(--ember-100)]" />
              {copy.legend[4]}
            </span>
          </div>
        </div>

        {/* Heatmap Container */}
        <div className="overflow-x-auto rounded-[28px] border border-[var(--line)] bg-white shadow-xl">
          <div className="min-w-[920px]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--snow)] px-6 py-4">
              <div>
                <b className="text-base text-[var(--navy-900)]">
                  {copy.matrixHeading}
                </b>
                <p className="sd-xs sd-muted mt-0.5">{copy.matrixSub}</p>
              </div>
              <span className="sd-badge sd-badge--ok">
                {copy.noSignupBadge}
              </span>
            </div>

            <div className="p-5">
              {/* Festival Overlay Row */}
              <div
                className="mb-2 grid items-center gap-1.5"
                style={{ gridTemplateColumns: "15rem repeat(12, minmax(0, 1fr))" }}
              >
                <div className="sd-mono text-[10px] font-bold uppercase text-[var(--ink-400)]">
                  {copy.festivalBandLabel}
                </div>
                <div
                  className="col-span-2 flex h-7 items-center justify-center rounded-full border border-[var(--stone-300)] bg-[var(--ice-100)] text-[11px] font-bold text-[var(--navy-800)]"
                >
                  {isHe ? "חורף בהיר" : "Clear Winter"}
                </div>
                <div
                  className="col-span-3 flex h-7 items-center justify-center rounded-full text-[11px] font-bold"
                  style={{
                    background: "var(--rhodo-100)",
                    color: "var(--rhodo-600)",
                    border: "1px solid rgb(194 65 107 / 32%)",
                  }}
                >
                  {isHe ? "פסח · שיא האביב" : "Passover · Peak Spring"}
                </div>
                <div
                  className="col-span-3 flex h-7 items-center justify-center rounded-full text-[11px] font-bold"
                  style={{
                    background: "var(--ember-100)",
                    color: "var(--ember-600)",
                    border: "1px solid rgb(232 96 60 / 32%)",
                  }}
                >
                  {isHe ? "מונסון (יוני–אוג׳)" : "Monsoon (Jun–Aug)"}
                </div>
                <div className="col-span-2 flex h-7 items-center justify-center rounded-full bg-[var(--navy-900)] text-[11px] font-bold text-white">
                  {isHe ? "דשאין · סוכות" : "Dashain · Sukkot"}
                </div>
                <div className="col-span-1 flex h-7 items-center justify-center rounded-full border border-[var(--glacier-200)] bg-[var(--glacier-100)] text-[11px] font-bold text-[var(--blue-600)]">
                  {isHe ? "טיהר" : "Tihar"}
                </div>
                <div className="col-span-1 flex h-7 items-center justify-center rounded-full border border-[var(--stone-300)] bg-[var(--ice-100)] text-[11px] font-bold text-[var(--navy-800)]">
                  {isHe ? "קר" : "Dec"}
                </div>
              </div>

              {/* Month Headers */}
              <div
                className="mb-2 grid items-center gap-1.5"
                style={{ gridTemplateColumns: "15rem repeat(12, minmax(0, 1fr))" }}
              >
                <div className="sd-mono text-[10.5px] font-bold uppercase text-[var(--ink-400)]">
                  {copy.routeColHeader}
                </div>
                {(isHe ? MONTHS_HE : MONTHS_EN).map((mLabel, mIdx) => {
                  const isSel = selectedMonth === mIdx;
                  return (
                    <button
                      key={mLabel}
                      type="button"
                      onClick={() => setSelectedMonth(mIdx)}
                      className="sd-mono cursor-pointer rounded-xl py-2 text-center text-xs font-bold uppercase transition"
                      style={{
                        background: isSel ? "var(--navy-900)" : "transparent",
                        color: isSel ? "#ffffff" : "var(--ink-500)",
                      }}
                    >
                      {mLabel}
                    </button>
                  );
                })}
              </div>

              {/* 6 Route Rows */}
              <div className="flex flex-col gap-1.5">
                {sixRoutes.map((route) => (
                  <div
                    key={route.slug}
                    className="grid items-center gap-1.5"
                    style={{
                      gridTemplateColumns: "15rem repeat(12, minmax(0, 1fr))",
                    }}
                  >
                    <div className="pe-2">
                      <Link
                        href={`/${locale}/trips/${route.slug}`}
                        className="block truncate text-sm font-bold text-[var(--navy-900)] hover:underline"
                      >
                        {isHe ? route.titleHe : route.titleEn}
                      </Link>
                      <span className="sd-mono text-[11px] text-[var(--ink-500)]">
                        <bdi dir="ltr">
                          {route.maxAltitudeMeters.toLocaleString()} m ·{" "}
                          {route.durationDays}d
                        </bdi>
                      </span>
                    </div>

                    {route.monthHeatmap.map((s, mIdx) => {
                      const tone = cellToneForSuitability(s);
                      const content = cellContent(route, mIdx);
                      const isSel = selectedMonth === mIdx;
                      return (
                        <button
                          key={`${route.slug}-${mIdx}`}
                          type="button"
                          onClick={() => setSelectedMonth(mIdx)}
                          className="flex h-12 cursor-pointer flex-col items-center justify-center rounded-xl border text-center transition"
                          style={{
                            background: tone.bg,
                            color: tone.fg,
                            borderColor: isSel
                              ? "var(--navy-900)"
                              : tone.border,
                            borderWidth: isSel ? "2px" : "1px",
                          }}
                        >
                          <b className="text-[11px] leading-tight">
                            {content.top}
                          </b>
                          <span className="sd-mono text-[10px] opacity-80">
                            <bdi dir="ltr">{content.sub}</bdi>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SELECTED MONTH DEEP-DIVE REPORT ================= */}
      <section className="sd-container pb-12">
        <div className="overflow-hidden rounded-[28px] border-2 border-[var(--navy-900)] bg-white shadow-xl">
          <div
            className="flex flex-wrap items-center justify-between gap-4 p-7 text-white"
            style={{ background: "var(--grad-night)" }}
          >
            <div>
              <span className="sd-eyebrow" style={{ color: "var(--glacier-400)" }}>
                {copy.deepDiveEyebrow}
              </span>
              <h2 className="sd-h2 mt-2 text-white">{selectedMonthName}</h2>
              <p className="sd-small mt-2 max-w-2xl text-white/80">
                {isHe ? monthSummary.summaryHe : monthSummary.summaryEn}
              </p>
            </div>
            <span className="sd-badge sd-badge--ok">
              {isHe ? monthSummary.badgeHe : monthSummary.badgeEn}
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--line)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {/* Col 1: Temps */}
            <div className="space-y-4 p-6">
              <span className="sd-mono text-xs font-extrabold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.deepDiveCols[0]}
              </span>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-4">
                <div className="flex justify-between text-xs text-[var(--ink-500)]">
                  <span>{isHe ? "יום ממוצע (~3,500 מ׳)" : "Day high (~3,500 m)"}</span>
                  <b className="sd-mono text-base text-[var(--navy-900)]">
                    <bdi dir="ltr">{MONTHLY_TEMP_C[selectedMonth]}</bdi>
                  </b>
                </div>
                <div className="mt-2 flex justify-between text-xs text-[var(--ink-500)]">
                  <span>{isHe ? "לילה ממוצע" : "Night low"}</span>
                  <b className="sd-mono text-base text-[var(--blue-600)]">
                    <bdi dir="ltr">{MONTHLY_NIGHT_C[selectedMonth]}</bdi>
                  </b>
                </div>
                <div className="mt-2 flex justify-between text-xs text-[var(--ink-500)]">
                  <span>{isHe ? "משקעים חודשיים (המחשה)" : "Avg monthly rain"}</span>
                  <b className="sd-mono text-sm text-[var(--ink-700)]">
                    <bdi dir="ltr">{MONTHLY_RAIN_MM[selectedMonth]}</bdi>
                  </b>
                </div>
              </div>
            </div>

            {/* Col 2: Clarity & Crowds */}
            <div className="space-y-4 p-6">
              <span className="sd-mono text-xs font-extrabold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.deepDiveCols[1]}
              </span>
              <div>
                <div className="mb-2 flex justify-between text-xs font-bold text-[var(--navy-900)]">
                  <span>{isHe ? "בהירות בוקר (שבוע 1–4)" : "Morning clarity (W1–W4)"}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {monthSummary.clarityPcts.map((pct, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <div className="relative h-14 w-full overflow-hidden rounded-lg bg-[var(--ice-100)]">
                        <span
                          className="absolute inset-x-0 bottom-0 rounded-md bg-[var(--glacier-500)]"
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="sd-mono text-[10px] text-[var(--ink-500)]">
                        {copy.weekPrefix}
                        <bdi dir="ltr">{i + 1}</bdi>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-bold text-[var(--navy-900)]">
                    {isHe ? "עומס מטיילים" : "Trail crowd index"}
                  </span>
                  <span className="sd-mono font-bold text-[var(--ember-600)]">
                    {isHe
                      ? MONTHLY_CROWD_HE[selectedMonth]
                      : MONTHLY_CROWD_EN[selectedMonth]}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((seg) => (
                    <span
                      key={seg}
                      className="h-2.5 flex-1 rounded-full"
                      style={{
                        background:
                          seg <= monthSummary.crowdSegments
                            ? "var(--ember-500)"
                            : "var(--ice-100)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Col 3: Early booking notes */}
            <div className="space-y-4 p-6">
              <span className="sd-mono text-xs font-extrabold uppercase tracking-wider text-[var(--ink-400)]">
                {copy.deepDiveCols[2]}
              </span>
              <div
                className="rounded-xl border p-4"
                style={{
                  background: "var(--ember-100)",
                  borderColor: "var(--warn-bd)",
                }}
              >
                <ul className="space-y-2 text-xs font-semibold text-[var(--navy-900)]">
                  {(isHe
                    ? monthSummary.earlyItemsHe
                    : monthSummary.earlyItemsEn
                  ).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/${locale}/find-my-trek`}
                className="sd-btn sd-btn--navy sd-btn--sm sd-btn--block"
              >
                {isHe ? "מצא טרק מתאים לחודש זה" : "Match a trek for this month"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SEASONAL DEPARTURE CADENCE ================= */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="sd-eyebrow">{copy.departuresChartEyebrow}</span>
              <h2 className="sd-h2 mt-2 text-white">
                {copy.departuresChartTitle}
              </h2>
              <p className="sd-lead mt-2 text-white/75">
                {copy.departuresChartSub}
              </p>
            </div>
            <Link href={`/${locale}/departures`} className="sd-btn sd-btn--glacier">
              <Calendar className="size-4" aria-hidden="true" />
              <span>{copy.seeDeparturesBtn}</span>
            </Link>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
            <div className="grid h-44 grid-cols-12 items-end gap-2 border-b border-white/15 pb-3">
              {cadenceMonths.map((cm, idx) => {
                const isSel = selectedMonth === idx;
                return (
                  <button
                    key={cm.mEn}
                    type="button"
                    onClick={() => setSelectedMonth(idx)}
                    className="flex h-full cursor-pointer flex-col items-center justify-end gap-2"
                  >
                    <span className="sd-mono text-xs font-bold text-white/85">
                      {cm.total}
                    </span>
                    <div
                      className="w-full max-w-[2.75rem] rounded-t-lg transition-all"
                      style={{
                        height: `${cm.pct}%`,
                        background: isSel
                          ? "var(--ember-500)"
                          : "var(--glacier-500)",
                        outline: isSel ? "2px solid #ffffff" : undefined,
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-12 gap-2 text-center">
              {cadenceMonths.map((cm) => (
                <span
                  key={cm.mEn}
                  className="sd-mono text-[11px] font-bold uppercase text-white/70"
                >
                  {isHe ? cm.mHe : cm.mEn}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUIET OFF-PEAK CARDS ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.quietEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.quietTitle}</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {quietCards.map((card) => (
              <Link
                key={card.slug}
                href={`/${locale}/trips/${card.slug}`}
                className="sd-card group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-48">
                  <Image
                    src={card.photo}
                    alt={isHe ? card.titleHe : card.titleEn}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                  <span className="sd-mono absolute bottom-3 start-3 rounded-full bg-[var(--navy-900)]/85 px-3 py-1 text-[11px] font-bold text-white">
                    {isHe ? card.monthHe : card.monthEn}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h3 className="sd-h4 text-[var(--navy-900)]">
                    {isHe ? card.titleHe : card.titleEn}
                  </h3>
                  <p className="sd-small sd-muted">
                    {isHe ? card.descHe : card.descEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SEASONAL Q&A ACCORDION ================= */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container sd-container--narrow">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.qaEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.qaTitle}</h2>
          </div>

          <div className="flex flex-col gap-3">
            {seasonalFaqs.map((item, idx) => {
              const isOpen = openQa === idx;
              return (
                <div
                  key={item.qEn}
                  className="sd-card rounded-2xl p-5"
                  style={{
                    borderColor: isOpen ? "var(--blue-500)" : "var(--line)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenQa((p) => (p === idx ? -1 : idx))}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-start font-bold text-[var(--navy-900)]"
                  >
                    <span>{isHe ? item.qHe : item.qEn}</span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--snow)]">
                      <Plus
                        className={`size-4 transition-transform ${isOpen ? "rotate-45" : ""}`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <p className="sd-small sd-muted mt-3 border-t border-dashed border-[var(--line)] pt-3">
                      {isHe ? item.aHe : item.aEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
