"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  Backpack,
  Check,
  ChevronDown,
  ChevronUp,
  Mountain,
  Printer,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { ToolsCopy } from "@/features/tools/tools-copy";

type TargetTrekId = "poon-hill" | "abc" | "langtang" | "ebc";

interface ReadinessInputs {
  target: TargetTrekId;
  cardio: 1 | 2 | 3 | 4;
  stairs: 1 | 2 | 3 | 4;
  altitude: 1 | 2 | 3 | 4;
  pack: 1 | 2 | 3 | 4;
  knees: 1 | 2 | 3 | 4;
}

const TARGET_TREKS: Array<{
  id: TargetTrekId;
  nameEn: string;
  nameHe: string;
  altEn: string;
  altHe: string;
  days: number;
  goalPct: number;
  difficultyPenalty: number;
}> = [
  {
    id: "poon-hill",
    nameEn: "Poon Hill (3,210 m · 5d)",
    nameHe: "פון היל (3,210 מ׳ · 5 י׳)",
    altEn: "5d · 3,210 m",
    altHe: "5 י׳ · 3,210 מ׳",
    days: 5,
    goalPct: 75,
    difficultyPenalty: -8,
  },
  {
    id: "abc",
    nameEn: "Annapurna Base Camp (4,130 m · 10d)",
    nameHe: "מחנה הבסיס אנפורנה (4,130 מ׳ · 10 י׳)",
    altEn: "10d · 4,130 m",
    altHe: "10 י׳ · 4,130 מ׳",
    days: 10,
    goalPct: 85,
    difficultyPenalty: 0,
  },
  {
    id: "langtang",
    nameEn: "Langtang & Kyanjin Ri (4,773 m · 8d)",
    nameHe: "לנגטנג וקינג׳ין רי (4,773 מ׳ · 8 י׳)",
    altEn: "8d · 4,773 m",
    altHe: "8 י׳ · 4,773 מ׳",
    days: 8,
    goalPct: 85,
    difficultyPenalty: 5,
  },
  {
    id: "ebc",
    nameEn: "Everest Base Camp (5,364 m · 14d)",
    nameHe: "אוורסט בייס קמפ (5,364 מ׳ · 14 י׳)",
    altEn: "14d · 5,364 m",
    altHe: "14 י׳ · 5,364 מ׳",
    days: 14,
    goalPct: 88,
    difficultyPenalty: 12,
  },
];

const PACK_PROGRESSION = [
  { week: "W1", kg: 0, heightPct: 24, variant: "base" as const },
  { week: "W2", kg: 3, heightPct: 42, variant: "normal" as const },
  { week: "W3", kg: 4, heightPct: 54, variant: "normal" as const },
  { week: "W4", kg: 4, heightPct: 54, variant: "normal" as const },
  { week: "W5", kg: 5, heightPct: 68, variant: "normal" as const },
  { week: "W6", kg: 6, heightPct: 82, variant: "normal" as const },
  { week: "W7", kg: 7, heightPct: 96, variant: "peak" as const },
  { week: "W8", kg: 2, heightPct: 36, variant: "taper" as const },
];

const EIGHT_WEEK_PLAN = [
  {
    week: 1,
    phaseEn: "WEEK 1 · PHASE 1",
    phaseHe: "שבוע 1 · שלב 1",
    titleEn: "Wake up the legs",
    titleHe: "להעיר את הרגליים",
    hours: "~2.5 hrs",
    kg: "0 kg",
    tone: "normal" as const,
    winEn: "Small win: 3 walks done — the habit has started.",
    winHe: "ניצחון קטן: 3 הליכות הושלמו — ההרגל התחיל.",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest / light stroll", txtHe: "מנוחה / הליכה קלה" },
      { dEn: "Tue", dHe: "ג׳", type: "cardio" as const, txtEn: "35 min brisk walk", txtHe: "35 דק׳ הליכה מהירה" },
      { dEn: "Wed", dHe: "ד׳", type: "stairs" as const, txtEn: "10× slow step-downs + core", txtHe: "10× ירידות מדרגה איטיות + ליבה" },
      { dEn: "Thu", dHe: "ה׳", type: "cardio" as const, txtEn: "30 min walk + 5 min incline", txtHe: "30 דק׳ הליכה + שיפוע קל" },
      { dEn: "Fri", dHe: "ו׳", type: "rest" as const, txtEn: "Rest / Shabbat prep", txtHe: "מנוחה / הכנה לשבת" },
      { dEn: "Sat", dHe: "ש׳", type: "cardio" as const, txtEn: "60 min park or trail walk", txtHe: "60 דק׳ הליכה בפארק או בשביל" },
      { dEn: "Sun", dHe: "א׳", type: "rest" as const, txtEn: "15 min hip & calf stretch", txtHe: "15 דק׳ מתיחות ירכיים ושוקיים" },
    ],
  },
  {
    week: 2,
    phaseEn: "WEEK 2 · PHASE 1",
    phaseHe: "שבוע 2 · שלב 1",
    titleEn: "First stairs block",
    titleHe: "בלוק מדרגות ראשון",
    hours: "~3.0 hrs",
    kg: "3 kg",
    tone: "normal" as const,
    winEn: "Small win: First ~250 m stair gain without rushing.",
    winHe: "ניצחון קטן: ~250 מ׳ עליית מדרגות בלי למהר.",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Tue", dHe: "ג׳", type: "stairs" as const, txtEn: "20 min stairs (slow down)", txtHe: "20 דק׳ מדרגות (ירידה איטית)" },
      { dEn: "Wed", dHe: "ד׳", type: "cardio" as const, txtEn: "40 min brisk walk", txtHe: "40 דק׳ הליכה מהירה" },
      { dEn: "Thu", dHe: "ה׳", type: "stairs" as const, txtEn: "2×12 lunges + wall sit 45 s", txtHe: "2×12 לאנג׳ים + ישיבת קיר 45 שנ׳" },
      { dEn: "Fri", dHe: "ו׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Sat", dHe: "ש׳", type: "pack" as const, txtEn: "75 min walk w/ 3 kg pack", txtHe: "75 דק׳ עם תיק 3 ק״ג" },
      { dEn: "Sun", dHe: "א׳", type: "rest" as const, txtEn: "15 min ankle mobility", txtHe: "15 דק׳ תנועתיות קרסול" },
    ],
  },
  {
    week: 3,
    phaseEn: "WEEK 3 · PHASE 2",
    phaseHe: "שבוע 3 · שלב 2",
    titleEn: "Introduce the pack",
    titleHe: "מוסיפים את התרמיל",
    hours: "~3.5 hrs",
    kg: "4 kg",
    tone: "normal" as const,
    winEn: "Small win: Test your actual trek boots for hot spots.",
    winHe: "ניצחון קטן: בדיקת נעלי ההרים לשפשופים.",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Tue", dHe: "ג׳", type: "stairs" as const, txtEn: "25 min stairs w/ 4 kg pack", txtHe: "25 דק׳ מדרגות עם 4 ק״ג" },
      { dEn: "Wed", dHe: "ד׳", type: "cardio" as const, txtEn: "45 min hills or 6% incline", txtHe: "45 דק׳ עליות או שיפוע 6%" },
      { dEn: "Thu", dHe: "ה׳", type: "stairs" as const, txtEn: "3×10 slow step-downs + plank", txtHe: "3×10 ירידות איטיות + פלאנק" },
      { dEn: "Fri", dHe: "ו׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Sat", dHe: "ש׳", type: "pack" as const, txtEn: "90 min trail hike w/ 4 kg", txtHe: "90 דק׳ בשטח עם 4 ק״ג" },
      { dEn: "Sun", dHe: "א׳", type: "rest" as const, txtEn: "20 min stretch & roll", txtHe: "20 דק׳ מתיחות" },
    ],
  },
  {
    week: 4,
    phaseEn: "WEEK 4 · PHASE 2",
    phaseHe: "שבוע 4 · שלב 2",
    titleEn: "Consolidate & check",
    titleHe: "ביסוס ובדיקת ציוד",
    hours: "~3.5 hrs",
    kg: "4 kg",
    tone: "normal" as const,
    winEn: "Halfway win: 2 continuous hours on hills feels good!",
    winHe: "ניצחון אמצע: שעתיים רצופות בעליות מרגישות יציבות.",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Tue", dHe: "ג׳", type: "cardio" as const, txtEn: "45 min steady zone-2 walk", txtHe: "45 דק׳ הליכה בקצב דיבור" },
      { dEn: "Wed", dHe: "ד׳", type: "stairs" as const, txtEn: "25 min stairs (poles optional)", txtHe: "25 דק׳ מדרגות (אפשר מקלות)" },
      { dEn: "Thu", dHe: "ה׳", type: "rest" as const, txtEn: "Rest / mobility", txtHe: "מנוחה / גמישות" },
      { dEn: "Fri", dHe: "ו׳", type: "cardio" as const, txtEn: "30 min easy flat walk", txtHe: "30 דק׳ הליכה קלה" },
      { dEn: "Sat", dHe: "ש׳", type: "pack" as const, txtEn: "2 hr hilly hike w/ 4 kg pack", txtHe: "שעתיים עליות עם תיק 4 ק״ג" },
      { dEn: "Sun", dHe: "א׳", type: "rest" as const, txtEn: "Check boots & merino socks", txtHe: "בדיקת נעליים וגרביים" },
    ],
  },
  {
    week: 5,
    phaseEn: "WEEK 5 · PHASE 3",
    phaseHe: "שבוע 5 · שלב 3",
    titleEn: "Stone-step prep",
    titleHe: "הכנה למדרגות האבן",
    hours: "~4.0 hrs",
    kg: "5 kg",
    tone: "normal" as const,
    winEn: "Small win: 600 steps non-stop at talking pace.",
    winHe: "ניצחון קטן: 600 מדרגות רצופות בקצב דיבור.",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Tue", dHe: "ג׳", type: "stairs" as const, txtEn: "35 min stairs w/ 5 kg pack", txtHe: "35 דק׳ מדרגות עם 5 ק״ג" },
      { dEn: "Wed", dHe: "ד׳", type: "cardio" as const, txtEn: "50 min brisk incline walk", txtHe: "50 דק׳ הליכה בעלייה" },
      { dEn: "Thu", dHe: "ה׳", type: "stairs" as const, txtEn: "3×12 split squats + calves", txtHe: "3×12 סקוואט מפוצל + תאומים" },
      { dEn: "Fri", dHe: "ו׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Sat", dHe: "ש׳", type: "pack" as const, txtEn: "2.5 hr hike w/ 5 kg & poles", txtHe: "2.5 שעות עם 5 ק״ג ומקלות" },
      { dEn: "Sun", dHe: "א׳", type: "rest" as const, txtEn: "Easy recovery stroll", txtHe: "הליכת שחרור קלה" },
    ],
  },
  {
    week: 6,
    phaseEn: "WEEK 6 · PHASE 3",
    phaseHe: "שבוע 6 · שלב 3",
    titleEn: "Back-to-back days",
    titleHe: "יומיים רצופים",
    hours: "~4.5 hrs",
    kg: "6 kg",
    tone: "normal" as const,
    winEn: "Small win: You proved you can walk two days in a row.",
    winHe: "ניצחון קטן: הוכחתם שאפשר לצעוד יומיים ברצף.",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Tue", dHe: "ג׳", type: "stairs" as const, txtEn: "35 min stairs w/ 6 kg pack", txtHe: "35 דק׳ מדרגות עם 6 ק״ג" },
      { dEn: "Wed", dHe: "ד׳", type: "cardio" as const, txtEn: "45 min easy walk", txtHe: "45 דק׳ הליכה קלה" },
      { dEn: "Thu", dHe: "ה׳", type: "stairs" as const, txtEn: "Slow eccentric step-downs", txtHe: "ירידות מדרגה אקסצנטריות" },
      { dEn: "Fri", dHe: "ו׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Sat", dHe: "ש׳", type: "pack" as const, txtEn: "3 hr hike w/ 6 kg pack", txtHe: "3 שעות הליכה עם 6 ק״ג" },
      { dEn: "Sun", dHe: "א׳", type: "pack" as const, txtEn: "90 min tired-legs walk", txtHe: "90 דק׳ הליכה על רגליים עייפות" },
    ],
  },
  {
    week: 7,
    phaseEn: "WEEK 7 · PEAK WEEK",
    phaseHe: "שבוע 7 · שבוע השיא",
    titleEn: "Dress rehearsal",
    titleHe: "חזרה גנרלית",
    hours: "~5.0 hrs",
    kg: "7 kg",
    tone: "peak" as const,
    winEn: "Peak win: Full dress rehearsal done in trek boots!",
    winHe: "ניצחון שיא: חזרה גנרלית מלאה בנעלי הטרק!",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Tue", dHe: "ג׳", type: "stairs" as const, txtEn: "40 min stairs (full layers)", txtHe: "40 דק׳ מדרגות (לבוש מלא)" },
      { dEn: "Wed", dHe: "ד׳", type: "cardio" as const, txtEn: "45 min brisk walk", txtHe: "45 דק׳ הליכה מהירה" },
      { dEn: "Thu", dHe: "ה׳", type: "stairs" as const, txtEn: "3×12 lunges + core circuit", txtHe: "3×12 לאנג׳ים + ליבה" },
      { dEn: "Fri", dHe: "ו׳", type: "rest" as const, txtEn: "Rest & hydrate", txtHe: "מנוחה ושתייה" },
      { dEn: "Sat", dHe: "ש׳", type: "pack" as const, txtEn: "4 hr hike · 7 kg · trek boots", txtHe: "4 שעות · 7 ק״ג · נעלי הרים" },
      { dEn: "Sun", dHe: "א׳", type: "rest" as const, txtEn: "Stretch & celebrate", txtHe: "מתיחות וחגיגת שיא" },
    ],
  },
  {
    week: 8,
    phaseEn: "WEEK 8 · TAPER",
    phaseHe: "שבוע 8 · הורדת עומס",
    titleEn: "Rest & fly fresh",
    titleHe: "מנוחה וטיסה רעננה",
    hours: "~1.5 hrs",
    kg: "2 kg",
    tone: "taper" as const,
    winEn: "Final win: Fresh legs ready for Day 1.",
    winHe: "ניצחון סיום: רגליים רעננות ליום הראשון בשביל.",
    days: [
      { dEn: "Mon", dHe: "ב׳", type: "rest" as const, txtEn: "Rest", txtHe: "מנוחה" },
      { dEn: "Tue", dHe: "ג׳", type: "cardio" as const, txtEn: "30 min light walk", txtHe: "30 דק׳ הליכה קלה" },
      { dEn: "Wed", dHe: "ד׳", type: "rest" as const, txtEn: "Pack duffel (max 10 kg)", txtHe: "אריזת דאפל (עד 10 ק״ג)" },
      { dEn: "Thu", dHe: "ה׳", type: "cardio" as const, txtEn: "20 min easy stretch walk", txtHe: "20 דק׳ הליכה משחררת" },
      { dEn: "Fri", dHe: "ו׳", type: "rest" as const, txtEn: "Travel day / sleep early", txtHe: "יום נסיעה / שינה מוקדמת" },
      { dEn: "Sat", dHe: "ש׳", type: "rest" as const, txtEn: "Arrive Kathmandu", txtHe: "נחיתה בקטמנדו" },
      { dEn: "Sun", dHe: "א׳", type: "rest" as const, txtEn: "Tea & guide briefing", txtHe: "תה ותדריך עם המדריך" },
    ],
  },
];

export function ReadinessPlanClient({
  locale,
  copy,
  common,
}: {
  locale: Locale;
  copy: ToolsCopy["readiness"];
  common: ToolsCopy["common"];
}) {
  const isHe = locale === "he";
  const [inputs, setInputs] = useState<ReadinessInputs>({
    target: "abc",
    cardio: 3,
    stairs: 2,
    altitude: 2,
    pack: 3,
    knees: 3,
  });
  const [expandedWeek, setExpandedWeek] = useState<number>(1);
  const [storyFilter, setStoryFilter] = useState<"all" | "first" | "50+" | "knee">("all");

  const activeTarget = useMemo(
    () => TARGET_TREKS.find((t) => t.id === inputs.target) ?? TARGET_TREKS[1],
    [inputs.target],
  );

  const scores = useMemo(() => {
    const cardioScore = Math.min(98, 42 + inputs.cardio * 13);
    const stairsScore = Math.min(
      98,
      25 + inputs.stairs * 14 + inputs.knees * 4,
    );
    const altitudeScore = Math.min(95, 36 + inputs.altitude * 15);
    const packScore = Math.min(96, 35 + inputs.pack * 14);
    const rawTotal = Math.round(
      cardioScore * 0.32 +
        stairsScore * 0.32 +
        altitudeScore * 0.18 +
        packScore * 0.18 -
        activeTarget.difficultyPenalty,
    );
    const overall = Math.max(35, Math.min(96, rawTotal));
    const projected = Math.min(97, overall + 16);
    return {
      cardioScore,
      stairsScore,
      altitudeScore,
      packScore,
      overall,
      projected,
    };
  }, [activeTarget.difficultyPenalty, inputs]);

  // SVG gauge geometry: r=92, circumference = 578.05
  const circumference = 578.05;
  const dashFill = ((scores.overall / 100) * circumference).toFixed(1);
  const goalOffset = (-((activeTarget.goalPct / 100) * circumference)).toFixed(1);

  const capabilityRungs = [
    {
      level: 1,
      badgeEn: "Ready now",
      badgeHe: "מוכן עכשיו",
      lvlEn: "Level 1 · Easy",
      lvlHe: "רמה 1 · קל",
      nameEn: "Poon Hill & Ghorepani",
      nameHe: "פון היל וגורפאני",
      altEn: "5 days · 3,210 m",
      altHe: "5 ימים · 3,210 מ׳",
      descEn: "Big Annapurna sunrise views, rhododendron forest, warm lodges.",
      descHe: "זריחות באנאפורנה, יערות רודודנדרון ולודג׳ים חמימים.",
      score: Math.min(98, scores.overall + 20),
      targetId: "poon-hill" as TargetTrekId,
      colorVar: "var(--diff-1)",
    },
    {
      level: 2,
      badgeEn: "Ready in 8 wks",
      badgeHe: "מוכן ב-8 שב׳",
      lvlEn: "Level 2 · Moderate",
      lvlHe: "רמה 2 · בינוני",
      nameEn: "Annapurna Base Camp",
      nameHe: "מחנה הבסיס אנפורנה",
      altEn: "10 days · 4,130 m",
      altHe: "10 ימים · 4,130 מ׳",
      descEn: "Sweet-spot stretch goal. The 8-week plan builds leg power calmly.",
      descHe: "יעד מצוין. תוכנית 8 השבועות מחזקת את הרגליים לקראת המדרגות.",
      score: Math.min(96, scores.overall),
      targetId: "abc" as TargetTrekId,
      colorVar: "var(--diff-2)",
    },
    {
      level: 3,
      badgeEn: "10–12 wks prep",
      badgeHe: "הכנה 10–12 שב׳",
      lvlEn: "Level 3 · Challenging",
      lvlHe: "רמה 3 · מאתגר",
      nameEn: "Langtang & Kyanjin Ri",
      nameHe: "לנגטנג וקינג׳ין רי",
      altEn: "8 days · 4,773 m",
      altHe: "8 ימים · 4,773 מ׳",
      descEn: "Steeper summit climb above 4,500 m; add extra weekend hills.",
      descHe: "טיפוס פסגה תלול מעל 4,500 מ׳; הוסיפו עוד שבתות של עליות.",
      score: Math.max(40, scores.overall - 6),
      targetId: "langtang" as TargetTrekId,
      colorVar: "var(--diff-3)",
    },
    {
      level: 4,
      badgeEn: "Build up",
      badgeHe: "הדרגתי",
      lvlEn: "Level 4 · Strenuous",
      lvlHe: "רמה 4 · מאתגר מאוד",
      nameEn: "Everest Base Camp Classic",
      nameHe: "אוורסט בייס קמפ קלאסי",
      altEn: "14 days · 5,364 m",
      altHe: "14 ימים · 5,364 מ׳",
      descEn: "Longer, colder days sleeping above 5,000 m with 2 rest days.",
      descHe: "ימים ארוכים וקרים עם לינה מעל 5,000 מ׳ ושני ימי מנוחה.",
      score: Math.max(35, scores.overall - 15),
      targetId: "ebc" as TargetTrekId,
      colorVar: "var(--diff-4)",
    },
    {
      level: 5,
      badgeEn: "Future season",
      badgeHe: "לעונה הבאה",
      lvlEn: "Level 5 · Expedition",
      lvlHe: "רמה 5 · משלחת",
      nameEn: "Island Peak (Imja Tse)",
      nameHe: "איילנד פיק",
      altEn: "18 days · 6,189 m",
      altHe: "18 ימים · 6,189 מ׳",
      descEn: "Needs prior 5,000 m+ experience & basic crampon training.",
      descHe: "דורש ניסיון קודם מעל 5,000 מ׳ והכשרת קרמפונים בסיסית.",
      score: Math.max(25, scores.overall - 28),
      targetId: null,
      colorVar: "var(--diff-5)",
    },
  ];

  const sampleStories = [
    {
      tag: "first" as const,
      started: "64%",
      routeEn: "Sample · ABC · Oct '26",
      routeHe: "דוגמה · ABC · אוק׳ 26׳",
      quoteEn:
        "“Week 1 felt embarrassingly easy — just walking 35 minutes around my street. By Week 6 those stone steps at Ulleri felt familiar instead of intimidating.”",
      quoteHe:
        "״שבוע 1 הרגיש פשוט להפתיע — רק 35 דקות הליכה בשכונה. בשבוע 6 מדרגות האבן באולרי כבר הרגישו מוכרות ולא מאיימות.״",
      initials: "EM",
      nameEn: "Eli M., 48",
      nameHe: "אלי מ., 48",
      metaEn: "Jerusalem · hadn't hiked in 3 yrs",
      metaHe: "ירושלים · לא טייל 3 שנים",
    },
    {
      tag: "knee" as const,
      started: "68%",
      routeEn: "Sample · ABC · Apr '26",
      routeHe: "דוגמה · ABC · אפר׳ 26׳",
      quoteEn:
        "“I have a grumpy right knee. Doing the slow step-down drills twice a week plus borrowing poles in Kathmandu saved the whole descent from Chhomrong.”",
      quoteHe:
        "״יש לי ברך ימין רגישה. תרגילי ירידת המדרגה האיטית פעמיים בשבוע ומקלות הליכה הצילו את כל הירידה מצ׳ומרונג.״",
      initials: "SR",
      nameEn: "Sophie R., 56",
      nameHe: "סופי ר., 56",
      metaEn: "Manchester · first trek",
      metaHe: "מנצ׳סטר · טרק ראשון",
    },
    {
      tag: "50+" as const,
      started: "76%",
      routeEn: "Sample · Langtang · Nov '26",
      routeHe: "דוגמה · לנגטנג · נוב׳ 26׳",
      quoteEn:
        "“We laughed at putting water bottles in a backpack. Climbing to Kyanjin Ri at 4,773 m we stopped laughing and thanked the Week 6 back-to-back hike.”",
      quoteHe:
        "״צחקנו כששמנו בקבוקי מים בתיק. בטיפוס לקינג׳ין רי ב-4,773 מ׳ הודינו על ההליכות הרצופות של שבוע 6.״",
      initials: "YG",
      nameEn: "Yonatan & Gal, 24",
      nameHe: "יונתן וגל, 24",
      metaEn: "Tel Aviv · post-army trip",
      metaHe: "תל אביב · טיול אחרי צבא",
    },
  ];

  const filteredStories =
    storyFilter === "all"
      ? sampleStories
      : sampleStories.filter((s) => s.tag === storyFilter);

  return (
    <div className="w-full">
      {/* ================= HERO GAUGE + SUMMARY ================= */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <span className="sd-chip sd-chip--glass">
              <span className="sd-dot sd-dot--live" />
              <span>{copy.eyebrow}</span>
            </span>
            <h2 className="sd-h1 text-white">
              {copy.heroTitle}{" "}
              <span className="sd-italic-accent">{copy.heroTitleAccent}</span>
            </h2>
            <p className="sd-lead max-w-2xl text-white/80">{copy.heroDesc}</p>

            <div className="flex flex-wrap gap-2">
              <span className="sd-chip sd-chip--glass">
                {isHe ? activeTarget.nameHe : activeTarget.nameEn}
              </span>
              <span className="sd-chip sd-chip--glass">
                {isHe ? "3–4 אימונים קצרים / שבוע" : "3–4 short workouts / week"}
              </span>
              <span className="sd-chip sd-chip--glass">
                {isHe
                  ? `תחזית אחרי 8 שבועות: ${scores.projected}%`
                  : `Projected after 8 wks: ${scores.projected}%`}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="sd-btn sd-btn--ember sd-btn--lg"
              >
                <Printer className="size-4" aria-hidden="true" />
                <span>{copy.printPlanBtn}</span>
              </button>
              <a href="#self-check" className="sd-btn sd-btn--glass sd-btn--lg">
                {copy.changeTargetBtn}
              </a>
            </div>
          </div>

          {/* Radial SVG Readiness Gauge */}
          <div className="sd-card--glass flex flex-col items-center gap-4 p-7 text-center">
            <div className="flex w-full items-center justify-between">
              <span className="sd-eyebrow">{copy.scoreCardTitle}</span>
              <span className="sd-badge sd-badge--dark">
                {copy.scoreGoalPrefix} {activeTarget.goalPct}%
              </span>
            </div>

            <div className="relative grid size-[224px] place-items-center">
              <svg
                className="size-[224px] -rotate-90"
                viewBox="0 0 224 224"
                aria-label={`${scores.overall}%`}
              >
                <defs>
                  <linearGradient id="sdReadyGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4fc3e0" />
                    <stop offset="100%" stopColor="#7fd6ec" />
                  </linearGradient>
                </defs>
                <circle
                  cx="112"
                  cy="112"
                  r="92"
                  fill="none"
                  stroke="rgb(255 255 255 / 14%)"
                  strokeWidth="18"
                />
                <circle
                  cx="112"
                  cy="112"
                  r="92"
                  fill="none"
                  stroke="url(#sdReadyGrad)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray={`${dashFill} ${circumference}`}
                />
                <circle
                  cx="112"
                  cy="112"
                  r="92"
                  fill="none"
                  stroke="#e8603c"
                  strokeWidth="22"
                  strokeDasharray={`4 ${circumference - 4}`}
                  strokeDashoffset={goalOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <b className="sd-display text-6xl text-white">
                  {scores.overall}%
                </b>
                <span className="sd-mono mt-1 text-xs font-bold uppercase tracking-wider text-[var(--glacier-400)]">
                  {scores.overall >= 80
                    ? isHe
                      ? "מוכנות גבוהה"
                      : "Trail ready"
                    : scores.overall >= 65
                      ? isHe
                        ? "בסיס מצוין"
                        : "Strong base"
                      : isHe
                        ? "מתחילים ברגוע"
                        : "Building up"}
                </span>
                <small className="text-xs text-white/70">
                  {isHe
                    ? `+${scores.projected - scores.overall} נק׳ צפי באימון`
                    : `+${scores.projected - scores.overall} pts projected`}
                </small>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--glacier-500)]" />
                <span>
                  {isHe ? `היום: ${scores.overall}%` : `Today: ${scores.overall}%`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--ember-500)]" />
                <span>
                  {isHe
                    ? `יעד נוח: ${activeTarget.goalPct}%`
                    : `Comfortable: ${activeTarget.goalPct}%`}
                </span>
              </span>
            </div>
            <p className="sd-xs max-w-xs text-white/65">{copy.scoreDisclaimer}</p>
          </div>
        </div>
      </section>

      {/* ================= 6-QUESTION SELF-CHECK CONTROLS ================= */}
      <section id="self-check" className="sd-section sd-section--stone">
        <div className="sd-container">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.selfCheckEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.selfCheckTitle}</h2>
          </div>

          <div className="sd-card sd-card--pad-lg grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* 1. Target Trek */}
            <label className="flex flex-col gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-500)]">
                {copy.targetTrekLabel}
              </span>
              <select
                value={inputs.target}
                onChange={(e) =>
                  setInputs((prev) => ({
                    ...prev,
                    target: e.target.value as TargetTrekId,
                  }))
                }
                className="h-11 rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3 text-sm font-semibold text-[var(--navy-900)]"
              >
                {TARGET_TREKS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {isHe ? t.nameHe : t.nameEn}
                  </option>
                ))}
              </select>
            </label>

            {/* 2. Cardio */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-500)]">
                {copy.cardioLabel}
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {([1, 2, 3, 4] as const).map((lvl, idx) => {
                  const labelsEn = ["0–1×", "2×", "3×", "4+×"];
                  const labelsHe = ["0–1", "2×", "3×", "4+×"];
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, cardio: lvl }))}
                      className={`sd-chip justify-center ${inputs.cardio === lvl ? "sd-chip--active" : ""}`}
                    >
                      {isHe ? labelsHe[idx] : labelsEn[idx]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Stairs */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-500)]">
                {copy.stairsLabel}
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {([1, 2, 3, 4] as const).map((lvl, idx) => {
                  const labelsEn = ["Winded", "Okay", "Solid", "Easy"];
                  const labelsHe = ["קשה", "סביר", "טוב", "קל"];
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, stairs: lvl }))}
                      className={`sd-chip justify-center ${inputs.stairs === lvl ? "sd-chip--active" : ""}`}
                    >
                      {isHe ? labelsHe[idx] : labelsEn[idx]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Altitude History */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-500)]">
                {copy.altitudeLabel}
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {([1, 2, 3, 4] as const).map((lvl, idx) => {
                  const labelsEn = ["Never", "2,400 m", "3,500 m", "4,500+"];
                  const labelsHe = ["טרם", "2,400", "3,500", "4,500+"];
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, altitude: lvl }))}
                      className={`sd-chip justify-center ${inputs.altitude === lvl ? "sd-chip--active" : ""}`}
                    >
                      <bdi dir="ltr">{isHe ? labelsHe[idx] : labelsEn[idx]}</bdi>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Daypack comfort */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-500)]">
                {copy.packLabel}
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {([1, 2, 3, 4] as const).map((lvl, idx) => {
                  const labelsEn = ["0 kg", "3 kg", "5 kg", "7 kg+"];
                  const labelsHe = ["0 ק״ג", "3 ק״ג", "5 ק״ג", "7+ ק״ג"];
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, pack: lvl }))}
                      className={`sd-chip justify-center ${inputs.pack === lvl ? "sd-chip--active" : ""}`}
                    >
                      {isHe ? labelsHe[idx] : labelsEn[idx]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Knees */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-500)]">
                {copy.kneesLabel}
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {([1, 2, 3, 4] as const).map((lvl, idx) => {
                  const labelsEn = ["Sore", "Mild", "Good", "Strong"];
                  const labelsHe = ["כואב", "קל", "טוב", "חזק"];
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, knees: lvl }))}
                      className={`sd-chip justify-center ${inputs.knees === lvl ? "sd-chip--active" : ""}`}
                    >
                      {isHe ? labelsHe[idx] : labelsEn[idx]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4-PILLAR BREAKDOWN ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.pillarsEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.pillarsTitle}</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                title: copy.pillarTitles[0],
                sub: copy.pillarSubs[0],
                score: scores.cardioScore,
                icon: Activity,
                isPriority: scores.cardioScore < 68,
                bodyEn:
                  "Steady walking builds oxygen efficiency. Add one 60–90 min hill walk each weekend so uphill climbs above 3,000 m feel calm.",
                bodyHe:
                  "הליכה סדירה בונה יעילות נשימתית. הוסיפו הליכה הררית של 60–90 דק׳ בסוף השבוע כדי שהעליות ירגישו רגועות.",
                actionEn: "Maintain + 1 hill walk / wk",
                actionHe: "לשמר + הליכת עלייה שבועית",
              },
              {
                title: copy.pillarTitles[1],
                sub: copy.pillarSubs[1],
                score: scores.stairsScore,
                icon: TrendingUp,
                isPriority: scores.stairsScore < 72,
                bodyEn:
                  "Walking downhill loads knees more than walking up. Two short sessions of stair climbs and slow step-downs each week protect your joints.",
                bodyHe:
                  "ירידה מעמיסה על הברכיים יותר מעלייה. שני אימוני מדרגות וירידה איטית בשבוע מחזקים את השריר ומגנים על הברכיים.",
                actionEn: "+2× stair sessions / wk",
                actionHe: "+2 אימוני מדרגות / שבוע",
              },
              {
                title: copy.pillarTitles[2],
                sub: copy.pillarSubs[2],
                score: scores.altitudeScore,
                icon: Mountain,
                isPriority: false,
                bodyEn:
                  "Nobody can train away Acute Mountain Sickness. Every Shalom Treks route caps sleep gain at ~300–500 m/day above 3,000 m with evening SpO₂ logs.",
                bodyHe:
                  "אי אפשר להתאמן נגד מחלת גבהים, רק להתאקלם נכון. מעל 3,000 מ׳ אנו שומרים על ~300–500 מ׳ עליית שינה ליום ומדידת SpO₂.",
                actionEn: "Managed by ~300–500 m pacing",
                actionHe: "מנוהל ע״י קצב התאקלמות",
              },
              {
                title: copy.pillarTitles[3],
                sub: copy.pillarSubs[3],
                score: scores.packScore,
                icon: Backpack,
                isPriority: false,
                bodyEn:
                  "You never carry your main luggage (porter carries up to 10 kg per trekker). Walking with 4–7 kg from Week 3 eliminates shoulder soreness.",
                bodyHe:
                  "הסבל נושא את התיק הראשי (עד 10 ק״ג). תרגול עם 4–7 ק״ג משבוע 3 מונע כאבי כתפיים מיותרים.",
                actionEn: "Build daypack 4 → 7 kg",
                actionHe: "בנייה הדרגתית 4 ← 7 ק״ג",
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="sd-card sd-card--pad flex flex-col gap-4 rounded-2xl"
                  style={{
                    borderColor: p.isPriority
                      ? "var(--ember-400)"
                      : "var(--line)",
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid size-11 shrink-0 place-items-center rounded-xl"
                        style={{
                          background: p.isPriority
                            ? "var(--ember-100)"
                            : "var(--glacier-100)",
                          color: p.isPriority
                            ? "var(--ember-600)"
                            : "var(--blue-600)",
                        }}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <b className="block text-base text-[var(--navy-900)]">
                          {p.title}
                        </b>
                        <span className="sd-xs sd-muted">{p.sub}</span>
                      </div>
                    </div>
                    <div
                      className="sd-mono text-2xl font-bold"
                      style={{
                        color: p.isPriority
                          ? "var(--ember-600)"
                          : "var(--navy-900)",
                      }}
                    >
                      <bdi dir="ltr">
                        {p.score}
                        <small className="text-sm text-[var(--ink-400)]">/100</small>
                      </bdi>
                    </div>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--ice-100)]">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${p.score}%`,
                        background: p.isPriority
                          ? "var(--grad-ember)"
                          : "var(--grad-glacier)",
                      }}
                    />
                  </div>

                  <p className="sd-small sd-muted">
                    {isHe ? p.bodyHe : p.bodyEn}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-dashed border-[var(--line)] pt-3 text-xs">
                    <span
                      className={`sd-badge ${p.isPriority ? "sd-badge--warn" : "sd-badge--ok"}`}
                    >
                      {p.isPriority
                        ? isHe
                          ? "עדיפות לאימון"
                          : "Priority focus"
                        : isHe
                          ? "בסיס טוב"
                          : "On track"}
                    </span>
                    <span className="sd-mono font-bold text-[var(--blue-600)]">
                      {isHe ? p.actionHe : p.actionEn}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 5-RUNG CAPABILITY LADDER ================= */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.ladderEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.ladderTitle}</h2>
            <p className="sd-lead">{copy.ladderSub}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {capabilityRungs.map((rung) => {
              const isGoal = rung.targetId === inputs.target;
              return (
                <div
                  key={rung.level}
                  className="sd-card flex flex-col gap-3 rounded-2xl p-5"
                  style={{
                    borderTopWidth: isGoal ? "5px" : "4px",
                    borderTopColor: isGoal ? "var(--ember-500)" : rung.colorVar,
                    borderColor: isGoal ? "var(--navy-900)" : undefined,
                    background: isGoal
                      ? "linear-gradient(180deg, #ffffff 0%, var(--glacier-100) 100%)"
                      : "#ffffff",
                  }}
                >
                  <span
                    className={`sd-badge self-start ${isGoal ? "sd-badge--dark" : "sd-badge--pend"}`}
                  >
                    {isGoal
                      ? isHe
                        ? "היעד שלך"
                        : "Your Goal"
                      : isHe
                        ? rung.badgeHe
                        : rung.badgeEn}
                  </span>
                  <span className="sd-mono text-[11px] font-bold uppercase text-[var(--ink-400)]">
                    {isHe ? rung.lvlHe : rung.lvlEn}
                  </span>
                  <b className="text-base text-[var(--navy-900)]">
                    {isHe ? rung.nameHe : rung.nameEn}
                  </b>
                  <span className="sd-mono text-xs font-bold text-[var(--blue-600)]">
                    <bdi dir="ltr">{isHe ? rung.altHe : rung.altEn}</bdi>
                  </span>
                  <p className="sd-xs sd-muted">
                    {isHe ? rung.descHe : rung.descEn}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-dashed border-[var(--line)] pt-3">
                    <span className="sd-diff" data-level={rung.level}>
                      <span className="sd-diff__bars">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    </span>
                    <b className="sd-mono text-xs text-[var(--navy-900)]">
                      <bdi dir="ltr">{rung.score}%</bdi>
                    </b>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="sd-card mt-5 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <p className="sd-small sd-muted">{copy.ladderNote}</p>
            <Link
              href={`/${locale}/compare?slugs=poon-hill-sunrise,annapurna-base-camp`}
              className="sd-btn sd-btn--ghost sd-btn--sm"
            >
              {isHe ? "השוואת פון היל מול ABC" : "Compare Poon Hill vs. ABC"}
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 8-WEEK TRAINING CALENDAR ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.planEyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.planTitle}</h2>
              <p className="sd-lead">{copy.planSub}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-[var(--ink-700)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--glacier-500)]" />
                {copy.legendItems[0]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--ember-500)]" />
                {copy.legendItems[1]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[var(--navy-900)]" />
                {copy.legendItems[2]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full border border-[var(--stone-300)] bg-[var(--ice-100)]" />
                {copy.legendItems[3]}
              </span>
            </div>
          </div>

          {/* Daypack Weight Progression Bars */}
          <div className="mb-7 rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <b className="sd-small text-[var(--navy-900)]">
                {copy.packStripTitle}
              </b>
              <span className="sd-mono text-[11px] font-bold text-[var(--ink-500)]">
                {copy.packStripSub}
              </span>
            </div>
            <div className="mt-4 grid h-24 grid-cols-8 items-end gap-2 sm:gap-3">
              {PACK_PROGRESSION.map((col) => (
                <div
                  key={col.week}
                  className="flex h-full flex-col items-center justify-end gap-1.5"
                >
                  <div
                    className="sd-mono flex w-full max-w-[4.2rem] items-start justify-center rounded-t-lg pt-1 text-[11px] font-bold"
                    style={{
                      height: `${col.heightPct}%`,
                      background:
                        col.variant === "peak"
                          ? "var(--grad-ember)"
                          : col.variant === "taper"
                            ? "var(--ice-100)"
                            : col.variant === "base"
                              ? "var(--ice-100)"
                              : "var(--grad-glacier)",
                      color:
                        col.variant === "peak" ? "#ffffff" : "var(--navy-900)",
                      border:
                        col.variant === "taper"
                          ? "1px dashed var(--blue-500)"
                          : undefined,
                    }}
                  >
                    <bdi dir="ltr">{col.kg} kg</bdi>
                  </div>
                  <span className="sd-mono text-[11px] font-bold text-[var(--ink-500)]">
                    <bdi dir="ltr">{col.week}</bdi>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 8 Week Cards Grid (Collapsible on small viewports, full on desktop) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {EIGHT_WEEK_PLAN.map((wk) => {
              const isOpen = expandedWeek === wk.week;
              return (
                <div
                  key={wk.week}
                  className="sd-card flex flex-col gap-3 rounded-2xl p-5"
                  style={{
                    borderColor:
                      wk.tone === "peak"
                        ? "var(--ember-400)"
                        : wk.tone === "taper"
                          ? "var(--glacier-200)"
                          : "var(--line)",
                    background:
                      wk.tone === "taper"
                        ? "linear-gradient(180deg, var(--glacier-100) 0%, #ffffff 55%)"
                        : "#ffffff",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedWeek((prev) => (prev === wk.week ? 0 : wk.week))
                    }
                    className="flex w-full cursor-pointer items-start justify-between gap-2 border-b border-[var(--line)] pb-3 text-start"
                  >
                    <div>
                      <div className="sd-mono text-[10.5px] font-bold text-[var(--ember-600)]">
                        {isHe ? wk.phaseHe : wk.phaseEn}
                      </div>
                      <div className="mt-1 text-base font-bold text-[var(--navy-900)]">
                        {isHe ? wk.titleHe : wk.titleEn}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`sd-badge ${
                          wk.tone === "peak"
                            ? "sd-badge--warn"
                            : wk.tone === "taper"
                              ? "sd-badge--ok"
                              : "sd-badge--pend"
                        }`}
                      >
                        <bdi dir="ltr">{wk.hours}</bdi>
                      </span>
                      <span className="sd-mono text-[11px] text-[var(--ink-500)] lg:hidden">
                        {isOpen ? (
                          <ChevronUp className="size-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="size-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </button>

                  <div
                    className={`flex-col gap-1.5 ${isOpen ? "flex" : "hidden lg:flex"}`}
                  >
                    {wk.days.map((d) => (
                      <div
                        key={d.dEn}
                        className="grid items-center gap-2 text-xs"
                        style={{ gridTemplateColumns: "2.1rem 0.65rem 1fr" }}
                      >
                        <span className="sd-mono text-[11px] font-bold uppercase text-[var(--ink-400)]">
                          {isHe ? d.dHe : d.dEn}
                        </span>
                        <span
                          className="size-2 rounded-full"
                          style={{
                            background:
                              d.type === "cardio"
                                ? "var(--glacier-500)"
                                : d.type === "stairs"
                                  ? "var(--ember-500)"
                                  : d.type === "pack"
                                    ? "var(--navy-900)"
                                    : "var(--ice-100)",
                            border:
                              d.type === "rest"
                                ? "1px solid var(--stone-300)"
                                : undefined,
                          }}
                        />
                        <span
                          className={
                            d.type === "rest"
                              ? "text-[var(--ink-400)]"
                              : "text-[var(--ink-700)]"
                          }
                        >
                          {isHe ? d.txtHe : d.txtEn}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div
                    className="mt-auto flex items-start gap-2 rounded-xl border border-dashed p-2.5 text-xs"
                    style={{
                      background:
                        wk.tone === "peak"
                          ? "var(--ember-100)"
                          : wk.tone === "taper"
                            ? "var(--glacier-100)"
                            : "var(--snow)",
                      borderColor:
                        wk.tone === "peak"
                          ? "var(--ember-400)"
                          : wk.tone === "taper"
                            ? "var(--glacier-500)"
                            : "var(--stone-300)",
                    }}
                  >
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-[var(--blue-600)]"
                      aria-hidden="true"
                    />
                    <span>{isHe ? wk.winHe : wk.winEn}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FREE PRINTABLE PLAN CARD (NO EMAIL WALL) ================= */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container">
          <div
            className="overflow-hidden rounded-[28px] text-white shadow-xl lg:grid lg:grid-cols-[1.15fr_0.85fr]"
            style={{ background: "var(--grad-night)" }}
          >
            <div className="flex flex-col gap-5 p-7 sm:p-12">
              <span className="sd-badge sd-badge--ok self-start">
                <span className="sd-dot sd-dot--live" />
                <span>{copy.pdfCardBadge}</span>
              </span>
              <h2 className="sd-h2 text-white">{copy.pdfCardTitle}</h2>
              <p className="sd-lead text-white/80">{copy.pdfCardDesc}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="sd-btn sd-btn--ember sd-btn--lg"
                >
                  <Printer className="size-4" aria-hidden="true" />
                  <span>{common.printBtn}</span>
                </button>
              </div>
              <span className="sd-xs text-white/65">{common.noEmailNeeded}</span>
            </div>

            <div className="relative flex items-center justify-center p-8">
              <div className="w-64 -rotate-2 rounded-2xl bg-white p-5 text-[var(--navy-900)] shadow-2xl">
                <span className="sd-mono text-[10px] font-bold text-[var(--ember-600)]">
                  {copy.pdfSheetTag}
                </span>
                <b className="mt-1 block text-lg">
                  {isHe ? activeTarget.nameHe : activeTarget.nameEn}
                </b>
                <div className="mt-3 space-y-2 text-xs text-[var(--ink-500)]">
                  <div>{copy.pdfSheetW1}</div>
                  <div className="h-1.5 rounded-full bg-[var(--ice-100)]">
                    <span className="block h-full w-1/3 rounded-full bg-[var(--glacier-500)]" />
                  </div>
                  <div>{copy.pdfSheetW5}</div>
                  <div className="h-1.5 rounded-full bg-[var(--ice-100)]">
                    <span className="block h-full w-4/5 rounded-full bg-[var(--ember-500)]" />
                  </div>
                </div>
              </div>
              <Image
                src="/images/3d/trek-pack-gear.png"
                alt=""
                width={150}
                height={150}
                unoptimized
                className="pointer-events-none hidden sm:block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FIRST-TIMER SAMPLE STORIES ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.storiesEyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.storiesTitle}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all" as const, en: "All", he: "הכל" },
                { id: "first" as const, en: "First trek", he: "טרק ראשון" },
                { id: "50+" as const, en: "Post-army / Young", he: "אחרי צבא" },
                { id: "knee" as const, en: "Knee worry", he: "רגישות ברכיים" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStoryFilter(f.id)}
                  className={`sd-chip cursor-pointer ${storyFilter === f.id ? "sd-chip--active" : ""}`}
                >
                  {isHe ? f.he : f.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredStories.map((st) => (
              <article
                key={st.initials}
                className="sd-card sd-card--pad flex flex-col gap-4 rounded-2xl"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="sd-badge sd-badge--ok">
                    {isHe ? `התחלה: ${st.started}` : `Started: ${st.started}`}
                  </span>
                  <span className="sd-badge sd-badge--verified">
                    {isHe ? st.routeHe : st.routeEn}
                  </span>
                </div>
                <p className="sd-small flex-1 text-[var(--ink-700)]">
                  {isHe ? st.quoteHe : st.quoteEn}
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <span className="sd-avatar sd-avatar-initials">
                    {st.initials}
                  </span>
                  <div>
                    <b className="block text-sm text-[var(--navy-900)]">
                      {isHe ? st.nameHe : st.nameEn}
                    </b>
                    <span className="sd-xs sd-muted">
                      {isHe ? st.metaHe : st.metaEn}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="sd-xs sd-muted mt-4">{copy.storiesDisclaimer}</p>
        </div>
      </section>

      {/* ================= MEDICAL & ALTITUDE DISCLAIMER ================= */}
      <section className="sd-section--tight sd-section--sunk">
        <div className="sd-container">
          <div
            className="flex flex-col items-start justify-between gap-5 rounded-2xl border p-6 md:flex-row md:items-center"
            style={{
              background: "var(--glacier-100)",
              borderColor: "var(--glacier-200)",
            }}
          >
            <div className="flex items-start gap-4">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[var(--glacier-200)] bg-white text-[var(--blue-600)]">
                <ShieldAlert className="size-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <b className="block text-base text-[var(--navy-900)]">
                  {copy.medTitle}
                </b>
                <p className="sd-small text-[var(--ink-700)]">
                  {copy.medBody}{" "}
                  <span className="sd-placeholder">
                    {copy.medInsurerPlaceholder}
                  </span>
                  .
                </p>
              </div>
            </div>
            <Link
              href={`/${locale}/safety`}
              className="sd-btn sd-btn--navy sd-btn--sm shrink-0"
            >
              {copy.safetyLinkBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
