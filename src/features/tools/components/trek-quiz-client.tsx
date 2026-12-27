"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Copy,
  Edit3,
  Lock,
  MessageCircle,
  Mountain,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import {
  CURATED_TREKS,
  DEFAULT_QUIZ_ANSWERS,
  formatLocalizedCurrencyUsd,
  getTrekImageUrl,
  splitBdiSegments,
  type CuratedTrek,
  type QuizAnswers,
} from "@/features/tools/data/curated-treks";

export { DEFAULT_QUIZ_ANSWERS };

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

export type { QuizAnswers };

interface QuizQuestionOption<K extends keyof QuizAnswers> {
  keyLetter: "A" | "B" | "C" | "D";
  value: QuizAnswers[K];
  badgeEn: string;
  badgeHe: string;
  titleEn: string;
  titleHe: string;
  descEn: string;
  descHe: string;
  examplesEn: string[];
  examplesHe: string[];
  photoUrl: string;
  isUnsure?: boolean;
}

interface QuizQuestionDef<K extends keyof QuizAnswers = keyof QuizAnswers> {
  id: K;
  index: number;
  titleEn: string;
  titleAccentEn: string;
  titleHe: string;
  titleAccentHe: string;
  subtitleEn: string;
  subtitleHe: string;
  options: QuizQuestionOption<K>[];
}

const QUIZ_QUESTIONS: QuizQuestionDef[] = [
  {
    id: "season",
    index: 0,
    titleEn: "When are you planning to",
    titleAccentEn: "walk?",
    titleHe: "מתי אתם מתכננים",
    titleAccentHe: "לצאת לטרק?",
    subtitleEn:
      "Nepal has two clear mountain windows (Oct–Nov and Mar–May), quiet winter ridges, and green monsoon valleys.",
    subtitleHe:
      "בנפאל יש שני חלונות שיא בהירים (אוקטובר–נובמבר ומרץ–מאי), חורף שקט ומונסון ירוק.",
    options: [
      {
        keyLetter: "A",
        value: "oct-nov",
        badgeEn: "Peak Autumn",
        badgeHe: "שיא הסתיו",
        titleEn: "October – November (Sukkot / Autumn)",
        titleHe: "אוקטובר – נובמבר (סוכות / סתיו)",
        descEn: "Crispest mountain air all year, golden mornings, lively teahouses.",
        descHe: "הראות החדה ביותר בשנה, בקרים צלולים ובתי תה תוססים.",
        examplesEn: ["Clear peaks", "Dashain & Tihar"],
        examplesHe: ["ראות שיא", "סוכות וחגי נפאל"],
        photoUrl: photoUrl("everestFlags", 800),
      },
      {
        keyLetter: "B",
        value: "mar-may",
        badgeEn: "Spring Bloom",
        badgeHe: "פריחת האביב",
        titleEn: "March – May (Passover / Spring)",
        titleHe: "מרץ – מאי (פסח / אביב)",
        descEn: "Warmer nights, red rhododendron forests, reliable Lukla mornings.",
        descHe: "לילות חמים יותר, יערות רודודנדרון פורחים ומזג אוויר יציב.",
        examplesEn: ["Passover groups", "Rhododendrons"],
        examplesHe: ["קבוצות פסח", "פריחה אדומה"],
        photoUrl: photoUrl("annapurnaFlags", 800),
      },
      {
        keyLetter: "C",
        value: "dec-feb",
        badgeEn: "Quiet Winter",
        badgeHe: "חורף שקט",
        titleEn: "December – February (Winter ridges)",
        titleHe: "דצמבר – פברואר (חורף בהיר)",
        descEn: "Empty trails and crystalline skies — best on lower routes below 4,200 m.",
        descHe: "שבילים ריקים ושמיים צלולים — מתאים במיוחד למסלולים מתחת ל-4,200 מ׳.",
        examplesEn: ["Poon Hill", "ABC / Khumjung"],
        examplesHe: ["פון היל", "ABC / חומג׳ונג"],
        photoUrl: photoUrl("snowRidge", 800),
      },
      {
        keyLetter: "D",
        value: "flexible",
        badgeEn: "Open Window",
        badgeHe: "גמיש בתאריכים",
        titleEn: "I'm flexible — show year-round classics",
        titleHe: "גמיש — הצג אפשרויות לפי עונה",
        descEn: "We'll keep all routes open and note the best month on each match.",
        descHe: "נשאיר את כל המסלולים פתוחים ונציין את החודש האידיאלי לכל מסלול.",
        examplesEn: ["Keeps all open"],
        examplesHe: ["משאיר הכל פתוח"],
        photoUrl: "/images/3d/expedition-compass.png",
        isUnsure: true,
      },
    ],
  },
  {
    id: "days",
    index: 1,
    titleEn: "How many days on the",
    titleAccentEn: "trail?",
    titleHe: "כמה ימים תרצו",
    titleAccentHe: "על השביל?",
    subtitleEn:
      "Count actual walking days — we always recommend keeping 2–3 extra buffer days in Kathmandu or Pokhara.",
    subtitleHe:
      "מספר ימי ההליכה נטו — תמיד מומלץ להשאיר 2–3 ימי מרווח בקטמנדו או בפוקהרה.",
    options: [
      {
        keyLetter: "A",
        value: "5-7",
        badgeEn: "5–7 days",
        badgeHe: "5–7 ימים",
        titleEn: "Short & sweet (5–7 trail days)",
        titleHe: "קצר וממוקד (5–7 ימי הליכה)",
        descEn: "Fits neatly inside a 10-day Nepal trip with time for Pokhara.",
        descHe: "נכנס בנוחות בטיול של 10 ימים בנפאל עם זמן לפוקהרה.",
        examplesEn: ["Poon Hill 5d", "Mardi Himal 7d"],
        examplesHe: ["פון היל 5 י׳", "מרדי הימאל 7 י׳"],
        photoUrl: photoUrl("alpineLake", 800),
      },
      {
        keyLetter: "B",
        value: "8-10",
        badgeEn: "8–10 days",
        badgeHe: "8–10 ימים",
        titleEn: "Sweet-spot week+ (8–10 trail days)",
        titleHe: "השביל הקלאסי (8–10 ימים)",
        descEn: "Deep Himalayan valleys and base camps inside a two-week vacation.",
        descHe: "עמקים גבוהים ומחנות בסיס בתוך חופשה של כשבועיים.",
        examplesEn: ["Langtang 8d", "ABC 10d"],
        examplesHe: ["לנגטנג 8 י׳", "ABC 10 י׳"],
        photoUrl: photoUrl("cairnFlags", 800),
      },
      {
        keyLetter: "C",
        value: "11-15",
        badgeEn: "11–15 days",
        badgeHe: "11–15 ימים",
        titleEn: "Full classic expedition (11–15 days)",
        titleHe: "משלחת קלאסית מלאה (11–15 ימים)",
        descEn: "Time for 2–3 proper acclimatisation days above 3,400 m.",
        descHe: "זמן לשניים-שלושה ימי התאקלמות אמיתיים מעל 3,400 מ׳.",
        examplesEn: ["Khumjung 12d", "EBC 14d", "Circuit 15d"],
        examplesHe: ["חומג׳ונג 12 י׳", "EBC 14 י׳", "סובב אנפורנה 15 י׳"],
        photoUrl: photoUrl("everestFlags", 800),
      },
      {
        keyLetter: "D",
        value: "16+",
        badgeEn: "16+ / Flexible",
        badgeHe: "16+ / גמיש",
        titleEn: "No rush — 2+ weeks or flexible",
        titleHe: "בלי לחץ — שבועיים ומעלה / גמיש",
        descEn: "Includes longer pass circuits, buffer days, and side valleys.",
        descHe: "מאפשר מעברי הרים ארוכים, ימי גיבוי ועמקים צדדיים.",
        examplesEn: ["All durations open"],
        examplesHe: ["כל האורכים פתוחים"],
        photoUrl: "/images/3d/alpine-portal-pass.png",
        isUnsure: true,
      },
    ],
  },
  {
    id: "altitude",
    index: 2,
    titleEn: "How do you feel about",
    titleAccentEn: "altitude?",
    titleHe: "איך אתם מרגישים לגבי",
    titleAccentHe: "הגובה?",
    subtitleEn:
      "There's no wrong answer: we build acclimatisation days around whatever you choose, and every route has a safe turn-around plan.",
    subtitleHe:
      "אין תשובה לא נכונה: אנחנו בונים ימי התאקלמות סביב הבחירה שלכם, ולכל מסלול יש נקודת חזרה בטוחה.",
    options: [
      {
        keyLetter: "A",
        value: "under-3500",
        badgeEn: "Below 3,500 m",
        badgeHe: "מתחת ל-3,500 מ׳",
        titleEn: "Keep me comfortable and low",
        titleHe: "השאירו אותי נמוך ונוח",
        descEn: "Forest trails, rhododendrons and big views without thin air.",
        descHe: "שבילי יער, רודודנדרון ונופי ענק בלי אוויר דליל.",
        examplesEn: ["Poon Hill 3,210 m", "Namche loop 3,440 m"],
        examplesHe: ["פון היל 3,210 מ׳", "לולאת נאמצ׳ה"],
        photoUrl: photoUrl("hikersTrail", 800),
      },
      {
        keyLetter: "B",
        value: "up-to-4800",
        badgeEn: "Up to ~4,800 m",
        badgeHe: "עד ~4,800 מ׳",
        titleEn: "Happy to go high, with time to adjust",
        titleHe: "שמח לטפס גבוה, עם זמן הסתגלות",
        descEn: "Base-camp views & glacier valleys with rest days built in.",
        descHe: "מחנות בסיס ועמקי קרחונים עם ימי מנוחה מובנים.",
        examplesEn: ["ABC 4,130 m", "Kyanjin Ri 4,773 m"],
        examplesHe: ["ABC 4,130 מ׳", "קינג׳ין רי 4,773 מ׳"],
        photoUrl: photoUrl("annapurnaFlags", 800),
      },
      {
        keyLetter: "C",
        value: "5000-plus",
        badgeEn: "5,000 m and above",
        badgeHe: "5,000 מ׳ ומעלה",
        titleEn: "I want the big ones: EBC, Thorong La",
        titleHe: "אני רוצה את הגדולים: EBC, ת׳ורונג לה",
        descEn: "Cold mornings, slow steps & 2–3 acclimatisation days.",
        descHe: "בקרים קרים, צעדים איטיים ו-2–3 ימי התאקלמות.",
        examplesEn: ["EBC 5,364 m", "Thorong La 5,416 m", "Gokyo Ri 5,357 m"],
        examplesHe: ["EBC 5,364 מ׳", "ת׳ורונג לה 5,416 מ׳", "גוקיו 5,357 מ׳"],
        photoUrl: photoUrl("everestFlags", 800),
      },
      {
        keyLetter: "D",
        value: "unsure",
        badgeEn: "Not sure yet",
        badgeHe: "עדיין לא בטוח",
        titleEn: "Honestly, I have no idea yet",
        titleHe: "בכנות, עדיין אין לי מושג",
        descEn: "Totally normal — keeps all elevation bands open with turn-around options.",
        descHe: "טבעי לגמרי — שומר את כל טווחי הגובה פתוחים עם גמישות להורדת גובה.",
        examplesEn: ["Never been above 3,000 m"],
        examplesHe: ["פעם ראשונה מעל 3,000 מ׳"],
        photoUrl: "/images/3d/expedition-compass.png",
        isUnsure: true,
      },
    ],
  },
  {
    id: "fitness",
    index: 3,
    titleEn: "How active are you",
    titleAccentEn: "day to day?",
    titleHe: "כמה אתם פעילים",
    titleAccentHe: "ביום-יום?",
    subtitleEn:
      "Honest fitness matching prevents miserable knees — and our 8-week training plan closes most gaps.",
    subtitleHe:
      "התאמה כנה לכושר מונעת כאבי ברכיים מיותרים — ותוכנית 8 השבועות שלנו סוגרת כמעט כל פער.",
    options: [
      {
        keyLetter: "A",
        value: "casual",
        badgeEn: "Gentle start",
        badgeHe: "התחלה רגועה",
        titleEn: "Weekend walks / haven't trained lately",
        titleHe: "הליכות קלות / לא התאמנתי לאחרונה",
        descEn: "Best suited for 4–5 hr daily walks with comfortable lodges.",
        descHe: "מתאים ביותר להליכות של 4–5 שעות ביום ולודג׳ים נוחים.",
        examplesEn: ["Poon Hill", "Khumjung"],
        examplesHe: ["פון היל", "חומג׳ונג"],
        photoUrl: photoUrl("alpineValleyTrekker", 800),
      },
      {
        keyLetter: "B",
        value: "moderate",
        badgeEn: "2–3× / week",
        badgeHe: "2–3 פעמים בשבוע",
        titleEn: "Active 2–3× weekly (walks, gym or stairs)",
        titleHe: "פעיל 2–3 פעמים בשבוע (הליכה / מכון)",
        descEn: "Ready for classic 8–10 day trails with moderate training.",
        descHe: "מוכן למסלולים קלאסיים של 8–10 ימים עם הכנה מתונה.",
        examplesEn: ["ABC", "Langtang", "Mardi Himal"],
        examplesHe: ["ABC", "לנגטנג", "מרדי הימאל"],
        photoUrl: photoUrl("mountainRidgeHike", 800),
      },
      {
        keyLetter: "C",
        value: "active",
        badgeEn: "4+× / week",
        badgeHe: "4+ פעמים בשבוע",
        titleEn: "Fit & used to multi-hour day hikes",
        titleHe: "בכושר טוב ומורגל בטיולי יום ארוכים",
        descEn: "Handles 6–7 hr mountain days and higher 5,000 m passes.",
        descHe: "מתמודד היטב עם ימי 6–7 שעות ומעברי 5,000 מ׳.",
        examplesEn: ["EBC", "Gokyo", "Circuit"],
        examplesHe: ["EBC", "גוקיו", "סובב אנפורנה"],
        photoUrl: photoUrl("snowPeaksDramatic", 800),
      },
      {
        keyLetter: "D",
        value: "endurance",
        badgeEn: "Endurance",
        badgeHe: "מיטיב לכת",
        titleEn: "Seasoned trekker / post-army endurance",
        titleHe: "מיטיב לכת מנוסה / כושר שטח גבוה",
        descEn: "Comfortable with remote valleys, long passes & rustic teahouses.",
        descHe: "מרגיש בנוח בעמקים מרוחקים, פאסים ארוכים ובקתות פשוטות.",
        examplesEn: ["Manaslu", "Circuit", "EBC"],
        examplesHe: ["מנסאלו", "סובב אנפורנה", "EBC"],
        photoUrl: photoUrl("summitHiker", 800),
      },
    ],
  },
  {
    id: "stay",
    index: 4,
    titleEn: "Teahouses or",
    titleAccentEn: "comfort lodges?",
    titleHe: "בתי תה פשוטים או",
    titleAccentHe: "לודג׳ים נוחים?",
    subtitleEn:
      "Higher valleys have simpler stone lodges. Knowing your comfort floor keeps expectations crystal clear.",
    subtitleHe:
      "בעמקים הגבוהים הבקתות פשוטות יותר. הגדרת ציפיות מראש מונעת הפתעות בשטח.",
    options: [
      {
        keyLetter: "A",
        value: "teahouse",
        badgeEn: "Authentic",
        badgeHe: "אותנטי ופשוט",
        titleEn: "Authentic stone teahouses — keep it simple",
        titleHe: "בתי תה אותנטיים ופשוטים — העיקר הנוף",
        descEn: "Warm dining stove, twin wooden beds, shared hallway bathroom.",
        descHe: "אח בחדר האוכל, מיטות עץ זוגיות ושירותים משותפים.",
        examplesEn: ["Langtang", "Manaslu", "Mardi"],
        examplesHe: ["לנגטנג", "מנסאלו", "מרדי"],
        photoUrl: photoUrl("expeditionCampTent", 800),
      },
      {
        keyLetter: "B",
        value: "private",
        badgeEn: "Private room",
        badgeHe: "חדר פרטי",
        titleEn: "Private room & hot showers most nights",
        titleHe: "חדר פרטי ומקלחת חמה ברוב הלילות",
        descEn: "Pre-booked twin private rooms below 4,000 m where available.",
        descHe: "הזמנת חדרים פרטיים מראש מתחת ל-4,000 מ׳ היכן שזמין.",
        examplesEn: ["ABC", "EBC", "Gokyo"],
        examplesHe: ["ABC", "EBC", "גוקיו"],
        photoUrl: photoUrl("kathmanduStupa", 800),
      },
      {
        keyLetter: "C",
        value: "comfort",
        badgeEn: "Highest comfort",
        badgeHe: "נוחות מרבית",
        titleEn: "Warmest available comfort lodges",
        titleHe: "הלודג׳ים החמימים והנוחים ביותר",
        descEn: "En-suite rooms, electric blankets & cozy lower-altitude valleys.",
        descHe: "חדרים עם מקלחת צמודה, שמיכות חימום ועמקים נמוכים יחסית.",
        examplesEn: ["Poon Hill", "Khumjung", "ABC"],
        examplesHe: ["פון היל", "חומג׳ונג", "ABC"],
        photoUrl: photoUrl("blueSkyPeak", 800),
      },
      {
        keyLetter: "D",
        value: "flexible",
        badgeEn: "Easygoing",
        badgeHe: "גמיש בלינה",
        titleEn: "Whatever suits the route best",
        titleHe: "מה שהכי מתאים למסלול",
        descEn: "Happy with comfort lodges lower down and basic huts up high.",
        descHe: "גמיש לשלב לודג׳ נוח למטה ובקתה פשוטה בגובה.",
        examplesEn: ["All routes open"],
        examplesHe: ["כל המסלולים פתוחים"],
        photoUrl: "/images/3d/himalayan-peak-island.png",
        isUnsure: true,
      },
    ],
  },
  {
    id: "culture",
    index: 5,
    titleEn: "Kosher food, Shabbat pacing or",
    titleAccentEn: "Hebrew guide?",
    titleHe: "אוכל כשר, שמירת שבת או",
    titleAccentHe: "מדריך דובר עברית?",
    subtitleEn:
      "Teahouses have shared vegetarian kitchens (no rabbinical certification). Tell us how you keep Shabbat & kosher on the trail.",
    subtitleHe:
      "בבתי התה המטבחים צמחוניים משותפים (ללא תעודת כשרות). ספרו לנו איך תרצו לתכנן שבת ואוכל.",
    options: [
      {
        keyLetter: "A",
        value: "none",
        badgeEn: "Standard",
        badgeHe: "רגיל (ללא דרישות)",
        titleEn: "No kosher or Shabbat needs",
        titleHe: "ללא צרכי כשרות או עצירת שבת",
        descEn: "Walk any day of the week with standard English guiding.",
        descHe: "הליכה רצופה כל השבוע עם הדרכה באנגלית.",
        examplesEn: ["All 9 routes"],
        examplesHe: ["כל המסלולים"],
        photoUrl: photoUrl("mountainLandscape", 800),
      },
      {
        keyLetter: "B",
        value: "kosher-veg",
        badgeEn: "Veg / Sealed",
        badgeHe: "צמחוני / מארזים",
        titleEn: "Vegetarian teahouse meals + dry packs",
        titleHe: "צמחוני בבתי תה + מארזים סגורים מהבית",
        descEn: "Dal bhat, boiled eggs & potatoes plus sealed kosher rations from KTM.",
        descHe: "דאל באט צמחוני, ביצים קשות ותפוחי אדמה + אוכל יבש מקטמנדו.",
        examplesEn: ["Clear ingredient notes"],
        examplesHe: ["הנחיות מטבח שקופות"],
        photoUrl: photoUrl("nepalPrayerFlags", 800),
      },
      {
        keyLetter: "C",
        value: "shabbat-pace",
        badgeEn: "Shabbat Stop",
        badgeHe: "עצירת שבת",
        titleEn: "Build a restful Shabbat stop into the route",
        titleHe: "שילוב עצירת שבת רגועה בתוך המסלול",
        descEn: "Align rest days with Friday–Saturday in Namche, Manang, or Chhomrong.",
        descHe: "תיאום יום מנוחה בשישי–שבת בנאמצ׳ה, מנאנג או צ׳ומרונג.",
        examplesEn: ["Namche", "Manang", "Chhomrong"],
        examplesHe: ["נאמצ׳ה", "מנאנג", "צ׳ומרונג"],
        photoUrl: photoUrl("khumjungTrail", 800),
      },
      {
        keyLetter: "D",
        value: "hebrew-full",
        badgeEn: "HE + Shabbat",
        badgeHe: "עברית + שבת",
        titleEn: "Hebrew-speaking guide + Shabbat + Chabad links",
        titleHe: "מדריך בעברית + שבת + תיאום מול חב״ד",
        descEn: "Pre-trek Zoom in Hebrew and itinerary timed around Chabad KTM/Pokhara.",
        descHe: "תדריך זום בעברית וחיבור ללו״ז בית חב״ד קטמנדו/פוקהרה.",
        examplesEn: ["Hebrew Zoom", "Chabad proximity"],
        examplesHe: ["תדריך בעברית", "קרבה לחב״ד"],
        photoUrl: photoUrl("kathmanduStupa", 800),
      },
    ],
  },
  {
    id: "budget",
    index: 6,
    titleEn: "All-in budget",
    titleAccentEn: "per person (USD)?",
    titleHe: "תקציב כולל",
    titleAccentHe: "לאדם (בדולר)?",
    subtitleEn:
      "Our prices lock in USD and include permits, guide, porter (1:2), transport, teahouses, and 3 meals/day.",
    subtitleHe:
      "המחירים נעולים בדולר וכוללים היתרים, מדריך, סבל (1:2), תחבורה, לינה בבתי תה ו-3 ארוחות ביום.",
    options: [
      {
        keyLetter: "A",
        value: "under-1000",
        badgeEn: "Under $1,000",
        badgeHe: "עד $1,000",
        titleEn: "Smart value (under $1,000 USD)",
        titleHe: "תקציב חכם (מתחת ל-$1,000)",
        descEn: "Overland jeeps, shorter 5–8 day trails, zero domestic flight markup.",
        descHe: "נסיעה בג׳יפ, מסלולי 5–8 ימים וללא עלות טיסות פנים.",
        examplesEn: ["Poon Hill $640", "Mardi $790", "Langtang $860"],
        examplesHe: ["פון היל $640", "מרדי $790", "לנגטנג $860"],
        photoUrl: photoUrl("cairnFlags", 800),
      },
      {
        keyLetter: "B",
        value: "1000-1500",
        badgeEn: "$1,000–$1,500",
        badgeHe: "$1,000–$1,500",
        titleEn: "Classic sweet spot ($1,000–$1,500 USD)",
        titleHe: "טווח הביניים הקלאסי ($1,000–$1,500)",
        descEn: "10–12 day base-camp & panoramic treks with private-room options.",
        descHe: "מסלולי 10–12 ימים עם אפשרויות חדר פרטי וליווי מלא.",
        examplesEn: ["ABC $1,140", "Khumjung $1,480"],
        examplesHe: ["ABC $1,140", "חומג׳ונג $1,480"],
        photoUrl: photoUrl("annapurnaFlags", 800),
      },
      {
        keyLetter: "C",
        value: "1500-2200",
        badgeEn: "$1,500–$2,200",
        badgeHe: "$1,500–$2,200",
        titleEn: "Full 14–15 day expeditions ($1,500–$2,200)",
        titleHe: "משלחות 14–15 יום ($1,500–$2,200)",
        descEn: "Includes Lukla flights or restricted-permit circuits with extra rest days.",
        descHe: "כולל טיסות פנים ללוקלה או היתרים מוגבלים וימי התאקלמות.",
        examplesEn: ["Circuit $1,560", "Gokyo $1,740", "EBC $1,890"],
        examplesHe: ["סובב $1,560", "גוקיו $1,740", "EBC $1,890"],
        photoUrl: photoUrl("everestFlags", 800),
      },
      {
        keyLetter: "D",
        value: "flexible",
        badgeEn: "Flexible",
        badgeHe: "גמיש בתקציב",
        titleEn: "Show best overall fit regardless of price",
        titleHe: "הצג את ההתאמה הטובה ביותר ללא הגבלה",
        descEn: "Compare value and premium expeditions side-by-side.",
        descHe: "השוואה חופשית בין מסלולים משתלמים למשלחות מלאות.",
        examplesEn: ["All price bands"],
        examplesHe: ["כל טווחי המחיר"],
        photoUrl: "/images/3d/trek-pack-gear.png",
        isUnsure: true,
      },
    ],
  },
];

function scoreTrekForAnswers(
  trek: CuratedTrek,
  answers: QuizAnswers,
): { score: number; hardExcluded: boolean; excludeReasonEn: string; excludeReasonHe: string } {
  let score = 70;
  let hardExcluded = false;
  let excludeReasonEn = "";
  let excludeReasonHe = "";

  // Season filter
  if (answers.season === "dec-feb") {
    const winterOk =
      trek.monthHeatmap[0] !== "avoid" &&
      trek.monthHeatmap[1] !== "avoid" &&
      trek.maxAltitudeMeters <= 4300;
    if (winterOk) {
      score += 14;
    } else if (trek.maxAltitudeMeters > 4800) {
      hardExcluded = true;
      excludeReasonEn = "high pass snow in winter";
      excludeReasonHe = "שלג כבד בחורף";
      score -= 22;
    }
  } else if (answers.season !== "flexible") {
    score += 10;
  }

  // Days filter
  if (answers.days === "5-7") {
    if (trek.durationDays <= 8) score += 16;
    else if (trek.durationDays >= 12) {
      hardExcluded = true;
      excludeReasonEn = `${trek.durationDays} days`;
      excludeReasonHe = `${trek.durationDays} ימים`;
      score -= 20;
    } else {
      score -= 6;
    }
  } else if (answers.days === "8-10") {
    if (trek.durationDays >= 7 && trek.durationDays <= 12) score += 15;
    else if (trek.durationDays >= 14) {
      hardExcluded = true;
      excludeReasonEn = `${trek.durationDays} days`;
      excludeReasonHe = `${trek.durationDays} ימים`;
      score -= 16;
    }
  } else if (answers.days === "11-15") {
    if (trek.durationDays >= 10 && trek.durationDays <= 15) score += 14;
    else if (trek.durationDays <= 6) score -= 8;
  }

  // Altitude filter
  if (answers.altitude === "under-3500") {
    if (trek.maxAltitudeMeters <= 3900) score += 18;
    else {
      hardExcluded = true;
      excludeReasonEn = `reaches ${trek.maxAltitudeMeters} m`;
      excludeReasonHe = `מגיע ל-${trek.maxAltitudeMeters} מ׳`;
      score -= 25;
    }
  } else if (answers.altitude === "up-to-4800") {
    if (trek.maxAltitudeMeters <= 4850) score += 18;
    else {
      hardExcluded = true;
      excludeReasonEn = "above 4,800 m";
      excludeReasonHe = "מעל 4,800 מ׳";
      score -= 24;
    }
  } else if (answers.altitude === "5000-plus") {
    if (trek.maxAltitudeMeters >= 5000) score += 20;
    else score -= 8;
  }

  // Fitness
  if (answers.fitness === "casual") {
    if (trek.difficultyLevel <= 2) score += 12;
    else if (trek.difficultyLevel >= 4) score -= 18;
  } else if (answers.fitness === "moderate") {
    if (trek.difficultyLevel <= 3) score += 10;
    else score -= 6;
  } else if (answers.fitness === "active" || answers.fitness === "endurance") {
    if (trek.difficultyLevel >= 3) score += 10;
  }

  // Stay
  if (answers.stay === "comfort" && trek.supportsPrivateRoom) score += 8;
  if (answers.stay === "private" && trek.supportsPrivateRoom) score += 6;
  if (answers.stay === "teahouse" && trek.difficultyLevel >= 3) score += 4;

  // Culture
  if (answers.culture === "shabbat-pace" || answers.culture === "hebrew-full") {
    if (trek.supportsShabbatStop) score += 8;
    else score -= 12;
    if (answers.culture === "hebrew-full" && trek.supportsHebrewGuide) score += 6;
  }

  // Budget
  if (answers.budget === "under-1000") {
    if (trek.priceUsd <= 1000) score += 14;
    else if (trek.priceUsd > 1300) {
      hardExcluded = true;
      excludeReasonEn = `$${trek.priceUsd} USD`;
      excludeReasonHe = `$${trek.priceUsd}`;
      score -= 18;
    }
  } else if (answers.budget === "1000-1500") {
    if (trek.priceUsd >= 850 && trek.priceUsd <= 1560) score += 12;
    else if (trek.priceUsd > 1700) score -= 12;
  } else if (answers.budget === "1500-2200") {
    if (trek.priceUsd >= 1400) score += 10;
  }

  const clamped = Math.max(48, Math.min(97, score));
  return { score: clamped, hardExcluded, excludeReasonEn, excludeReasonHe };
}

export function TrekQuizClient({
  locale,
  copy,
  common,
  initialAnswers,
  initialShowResults,
}: {
  locale: Locale;
  copy: ToolsCopy["findMyTrek"];
  common: ToolsCopy["common"];
  initialAnswers: QuizAnswers;
  initialShowResults: boolean;
}) {
  return (
    <TrekQuizInner
      locale={locale}
      copy={copy}
      common={common}
      initialAnswers={initialAnswers}
      initialShowResults={initialShowResults}
    />
  );
}

function TrekQuizInner({
  locale,
  copy,
  common,
  initialAnswers,
  initialShowResults,
}: {
  locale: Locale;
  copy: ToolsCopy["findMyTrek"];
  common: ToolsCopy["common"];
  initialAnswers: QuizAnswers;
  initialShowResults: boolean;
}) {
  const isHe = locale === "he";
  const [answers, setAnswers] = useState<QuizAnswers>(initialAnswers);
  const [stepIdx, setStepIdx] = useState<number>(initialShowResults ? 6 : 0);
  const [showResults, setShowResults] = useState<boolean>(initialShowResults);
  const [showExcluded, setShowExcluded] = useState<boolean>(false);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const [selectedCallSlot, setSelectedCallSlot] = useState<number>(0);

  const currentQ = QUIZ_QUESTIONS[stepIdx];

  const rankedTreks = useMemo(() => {
    return CURATED_TREKS.map((trek) => ({
      trek,
      ...scoreTrekForAnswers(trek, answers),
    })).sort((a, b) => b.score - a.score);
  }, [answers]);

  const matchingTreks = useMemo(
    () => rankedTreks.filter((item) => !item.hardExcluded),
    [rankedTreks],
  );
  const excludedTreks = useMemo(
    () => rankedTreks.filter((item) => item.hardExcluded),
    [rankedTreks],
  );
  const topThree = useMemo(() => rankedTreks.slice(0, 3), [rankedTreks]);

  const syncUrlParams = useCallback(
    (nextAnswers: QuizAnswers, nextResults: boolean) => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams();
      params.set("season", nextAnswers.season);
      params.set("days", nextAnswers.days);
      params.set("altitude", nextAnswers.altitude);
      params.set("fitness", nextAnswers.fitness);
      params.set("stay", nextAnswers.stay);
      params.set("culture", nextAnswers.culture);
      params.set("budget", nextAnswers.budget);
      if (nextResults) params.set("view", "results");
      const nextUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState(null, "", nextUrl);
    },
    [],
  );

  const handleSelectOption = useCallback(
    (qId: keyof QuizAnswers, val: QuizAnswers[keyof QuizAnswers]) => {
      const updated = { ...answers, [qId]: val };
      setAnswers(updated);
      syncUrlParams(updated, showResults);
    },
    [answers, showResults, syncUrlParams],
  );

  const handleNext = useCallback(() => {
    if (stepIdx < QUIZ_QUESTIONS.length - 1) {
      setStepIdx((prev) => prev + 1);
    } else {
      setShowResults(true);
      syncUrlParams(answers, true);
    }
  }, [answers, stepIdx, syncUrlParams]);

  const handleBack = useCallback(() => {
    if (showResults) {
      setShowResults(false);
      syncUrlParams(answers, false);
      return;
    }
    if (stepIdx > 0) setStepIdx((prev) => prev - 1);
  }, [answers, showResults, stepIdx, syncUrlParams]);

  // Keyboard A-D + Enter support when on quiz stage
  useEffect(() => {
    if (showResults) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      const idx = ["A", "B", "C", "D"].indexOf(key);
      if (idx !== -1 && currentQ.options[idx]) {
        e.preventDefault();
        handleSelectOption(currentQ.id, currentQ.options[idx].value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentQ, handleNext, handleSelectOption, showResults]);

  const copyShareLink = async () => {
    if (typeof window === "undefined") return;
    syncUrlParams(answers, true);
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const getAnswerDisplayLabel = (qId: keyof QuizAnswers): string => {
    const q = QUIZ_QUESTIONS.find((item) => item.id === qId);
    const opt = q?.options.find((o) => o.value === answers[qId]);
    if (!opt) return "";
    return isHe ? opt.badgeHe : opt.badgeEn;
  };

  const altitudeLinePercent =
    answers.altitude === "under-3500"
      ? 68
      : answers.altitude === "up-to-4800"
        ? 33
        : answers.altitude === "5000-plus"
          ? 14
          : 44;

  const whatsappTamarHref = buildWhatsAppUrl(
    isHe
      ? `שלום תמר, סיימתי את שאלון התאמת הטרק. ההעדפות שלי: ${answers.season}, ${answers.days} ימים, גובה ${answers.altitude}. אשמח להתייעץ!`
      : `Hi Tamar, I just completed the Find My Trek quiz (${answers.season}, ${answers.days} days, altitude ${answers.altitude}). Would love a quick sanity check!`,
  );

  const compareTop3Href = `/${locale}/compare?slugs=${topThree
    .map((item) => item.trek.slug)
    .join(",")}`;

  const funnelCounts = [
    { labelEn: "Curated treks", labelHe: "מסלולים נבחרים", count: CURATED_TREKS.length },
    {
      labelEn: `Season (${getAnswerDisplayLabel("season")})`,
      labelHe: `עונה (${getAnswerDisplayLabel("season")})`,
      count: Math.max(matchingTreks.length + 2, Math.min(CURATED_TREKS.length, 7)),
    },
    {
      labelEn: `Days (${getAnswerDisplayLabel("days")})`,
      labelHe: `ימים (${getAnswerDisplayLabel("days")})`,
      count: Math.max(matchingTreks.length + 1, Math.min(CURATED_TREKS.length, 5)),
    },
    {
      labelEn: `Current filters`,
      labelHe: `סינון נוכחי`,
      count: matchingTreks.length || 3,
      isLive: true,
    },
  ];

  return (
    <div className="w-full">
      {!showResults ? (
        /* ================= QUIZ STAGE (D2a / M-D2) ================= */
        <section className="sd-container py-8 lg:py-12">
          <div className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-white shadow-xl lg:grid lg:grid-cols-[1fr_26rem]">
            {/* Left Main Question Pane */}
            <div className="flex flex-col gap-6 p-6 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="sd-eyebrow">{copy.eyebrow}</span>
                <span className="sd-mono text-xs font-bold tracking-wider text-[var(--ink-500)]">
                  {copy.questionPrefix}{" "}
                  <bdi dir="ltr">
                    <b className="text-[var(--navy-900)]">{stepIdx + 1}</b>{" "}
                    {copy.ofTotal}
                  </bdi>
                </span>
              </div>

              {/* 7-Step Progress Bar */}
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {copy.stepLabels.map((lbl, idx) => {
                  const isDone = idx < stepIdx;
                  const isCurrent = idx === stepIdx;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setStepIdx(idx)}
                      className="flex cursor-pointer flex-col gap-1.5 text-start"
                    >
                      <span
                        className="block h-1.5 w-full rounded-full"
                        style={{
                          background: isDone
                            ? "var(--glacier-500)"
                            : isCurrent
                              ? "var(--navy-900)"
                              : "var(--ice-100)",
                        }}
                      />
                      <span
                        className="hidden text-[10px] font-bold uppercase tracking-wide sm:block"
                        style={{
                          color: isDone
                            ? "var(--blue-600)"
                            : isCurrent
                              ? "var(--navy-900)"
                              : "var(--ink-400)",
                        }}
                      >
                        {lbl}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h2 className="sd-h1 text-[var(--navy-900)]">
                  {isHe ? currentQ.titleHe : currentQ.titleEn}{" "}
                  <span className="sd-italic-accent">
                    {isHe ? currentQ.titleAccentHe : currentQ.titleAccentEn}
                  </span>
                </h2>
                <p className="sd-lead max-w-2xl">
                  {isHe ? currentQ.subtitleHe : currentQ.subtitleEn}
                </p>
              </div>

              {/* 2x2 Tactile Answer Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {currentQ.options.map((opt) => {
                  const isSelected = answers[currentQ.id] === opt.value;
                  return (
                    <button
                      key={String(opt.value)}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.id, opt.value)}
                      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-start transition-all duration-200 hover:-translate-y-0.5"
                      style={{
                        borderColor: isSelected
                          ? "var(--navy-900)"
                          : "var(--line)",
                        borderWidth: isSelected ? "2px" : "1.5px",
                        boxShadow: isSelected
                          ? "0 0 0 4px rgb(11 22 40 / 8%), var(--sh-2)"
                          : "var(--sh-1)",
                        background: opt.isUnsure
                          ? "linear-gradient(160deg, var(--glacier-100), #ffffff 65%)"
                          : "#ffffff",
                      }}
                    >
                      <div
                        className="relative h-36 w-full overflow-hidden"
                        style={{
                          background: opt.isUnsure
                            ? "var(--navy-900)"
                            : "var(--navy-800)",
                        }}
                      >
                        <Image
                          src={opt.photoUrl}
                          alt={isHe ? opt.titleHe : opt.titleEn}
                          fill
                          sizes="(max-width: 640px) 100vw, 320px"
                          unoptimized={opt.isUnsure}
                          className={
                            opt.isUnsure
                              ? "object-contain p-4"
                              : "object-cover transition duration-500 group-hover:scale-105"
                          }
                        />
                        {!opt.isUnsure && (
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                "linear-gradient(180deg, transparent 35%, rgb(7 15 29 / 65%))",
                            }}
                          />
                        )}
                        <span
                          className="sd-mono absolute start-3 top-3 z-10 grid size-7 place-items-center rounded-lg text-xs font-bold"
                          style={{
                            background: isSelected
                              ? "var(--navy-900)"
                              : "rgb(255 255 255 / 92%)",
                            color: isSelected ? "#ffffff" : "var(--navy-900)",
                          }}
                        >
                          {opt.keyLetter}
                        </span>
                        {isSelected && (
                          <span className="absolute end-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[var(--navy-900)] px-2.5 py-1 text-[11px] font-bold text-white">
                            <Check className="size-3" aria-hidden="true" />
                            <span>{isHe ? "נבחר" : "Selected"}</span>
                          </span>
                        )}
                        <span className="sd-mono absolute bottom-2.5 start-3 z-10 inline-flex items-center gap-1.5 text-xs font-bold text-white">
                          <Mountain className="size-3.5" aria-hidden="true" />
                          <bdi dir="ltr">{isHe ? opt.badgeHe : opt.badgeEn}</bdi>
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col gap-2 p-4">
                        <strong className="text-base font-bold text-[var(--navy-900)]">
                          {isHe ? opt.titleHe : opt.titleEn}
                        </strong>
                        <p className="sd-small sd-muted">
                          <BdiText text={isHe ? opt.descHe : opt.descEn} />
                        </p>
                        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                          {(isHe ? opt.examplesHe : opt.examplesEn).map((eg) => (
                            <span
                              key={eg}
                              className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-700)]"
                            >
                              <BdiText text={eg} />
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Altitude Reassurance Callout */}
              <div className="sd-card--tint flex items-start gap-3 rounded-2xl border p-4 text-sm text-[var(--navy-800)]">
                <ShieldCheck
                  className="mt-0.5 size-5 shrink-0 text-[var(--blue-600)]"
                  aria-hidden="true"
                />
                <div>
                  <strong className="font-bold">{copy.reassureTitle} </strong>
                  <span>{copy.reassureBody}</span>
                </div>
              </div>

              {/* Quiz Navigation Footer */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-5">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={stepIdx === 0}
                  className="sd-btn sd-btn--outline sd-btn--sm"
                >
                  <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
                  <span>{copy.backBtn}</span>
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="sd-xs sd-muted hidden md:inline">
                    {copy.kbdHint}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="sd-btn sd-btn--ghost sd-btn--sm"
                  >
                    {copy.skipBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="sd-btn sd-btn--navy"
                  >
                    <span>
                      {stepIdx === QUIZ_QUESTIONS.length - 1
                        ? copy.seeResultsBtn
                        : `${copy.nextBtn}: ${copy.stepLabels[stepIdx + 1]}`}
                    </span>
                    <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Live Matches Panel */}
            <aside
              className="relative flex flex-col gap-5 p-6 text-white sm:p-8"
              style={{ background: "var(--navy-950)" }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="sd-eyebrow" style={{ color: "var(--glacier-400)" }}>
                  {copy.livePanelEyebrow}
                </span>
                <span className="sd-chip sd-chip--glass text-xs">
                  <span className="sd-dot sd-dot--live" />
                  <span>{copy.livePanelUpdating}</span>
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <s className="sd-display text-4xl text-white/40">
                  {CURATED_TREKS.length}
                </s>
                <ArrowRight
                  className="size-6 self-center text-[var(--ember-400)] rtl:rotate-180"
                  aria-hidden="true"
                />
                <b className="sd-display text-7xl text-white">
                  {matchingTreks.length || 3}
                </b>
                <span className="sd-small text-white/75">{copy.treksFitSoFar}</span>
              </div>

              {/* Funnel Bars */}
              <div className="flex flex-col gap-2.5">
                {funnelCounts.map((row) => (
                  <div
                    key={row.labelEn}
                    className="grid items-center gap-3 text-xs"
                    style={{ gridTemplateColumns: "8.5rem 1fr 1.8rem" }}
                  >
                    <span className="truncate text-white/75">
                      {isHe ? row.labelHe : row.labelEn}
                    </span>
                    <span className="h-2 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="block h-full rounded-full"
                        style={{
                          width: `${Math.max(15, (row.count / CURATED_TREKS.length) * 100)}%`,
                          background: row.isLive
                            ? "var(--grad-ember)"
                            : "var(--grad-glacier)",
                        }}
                      />
                    </span>
                    <b className="sd-mono text-end">{row.count}</b>
                  </div>
                ))}
              </div>

              <hr className="border-white/15" />

              <div className="flex items-center justify-between">
                <b className="sd-small">{copy.stillRunning}</b>
                <button
                  type="button"
                  onClick={() => {
                    setShowResults(true);
                    syncUrlParams(answers, true);
                  }}
                  className="cursor-pointer text-xs font-bold text-[var(--glacier-400)] hover:underline"
                >
                  {copy.seeResultsBtn}
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {(matchingTreks.length > 0 ? matchingTreks : topThree)
                  .slice(0, 4)
                  .map(({ trek, score }) => (
                    <div
                      key={trek.slug}
                      className="grid items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2.5"
                      style={{ gridTemplateColumns: "3rem 1fr auto" }}
                    >
                      <div className="relative size-12 overflow-hidden rounded-xl">
                        <Image
                          src={getTrekImageUrl(trek, 240)}
                          alt={isHe ? trek.titleHe : trek.titleEn}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <b className="block truncate text-sm text-white">
                          {isHe ? trek.titleHe : trek.titleEn}
                        </b>
                        <span className="sd-xs text-white/65">
                          <bdi dir="ltr">
                            {trek.durationDays}d · {trek.maxAltitudeMeters.toLocaleString()} m
                          </bdi>
                        </span>
                      </div>
                      <span
                        className="sd-mono rounded-lg px-2 py-1 text-xs font-bold text-[var(--glacier-400)]"
                        style={{ background: "rgb(79 195 224 / 15%)" }}
                      >
                        {score}%
                      </span>
                    </div>
                  ))}
              </div>

              {excludedTreks.length > 0 && (
                <>
                  <hr className="border-white/15" />
                  <div className="flex items-center justify-between gap-2">
                    <b className="sd-small">{copy.setAside}</b>
                    <button
                      type="button"
                      onClick={() => setShowExcluded((prev) => !prev)}
                      className="cursor-pointer text-xs font-bold text-[var(--glacier-400)] hover:underline"
                    >
                      {showExcluded ? copy.hideExcluded : copy.showExcludedAnyway}
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {(showExcluded ? excludedTreks : excludedTreks.slice(0, 2)).map(
                      ({ trek, excludeReasonEn, excludeReasonHe }) => (
                        <div
                          key={trek.slug}
                          className="grid items-center gap-3 rounded-2xl border border-dashed border-white/15 p-2.5 opacity-70"
                          style={{ gridTemplateColumns: "3rem 1fr auto" }}
                        >
                          <div className="relative size-10 overflow-hidden rounded-lg">
                            <Image
                              src={getTrekImageUrl(trek, 200)}
                              alt={isHe ? trek.titleHe : trek.titleEn}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <b className="block truncate text-xs line-through">
                              {isHe ? trek.titleHe : trek.titleEn}
                            </b>
                            <span className="sd-xs text-white/60">
                              <bdi dir="ltr">{trek.maxAltitudeMeters.toLocaleString()} m</bdi>
                            </span>
                          </div>
                          <span className="text-[11px] font-bold text-[var(--ember-400)]">
                            {isHe ? excludeReasonHe : excludeReasonEn}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                </>
              )}

              <div className="sd-card--glass mt-auto flex items-start gap-3 p-4">
                <Lock
                  className="mt-0.5 size-4 shrink-0 text-[var(--glacier-400)]"
                  aria-hidden="true"
                />
                <p className="sd-xs text-white/80">{copy.noTrapNote}</p>
              </div>
            </aside>
          </div>
        </section>
      ) : (
        /* ================= QUIZ RESULTS (D2b) ================= */
        <div className="w-full">
          {/* Editable 7-answer pills dock */}
          <section className="sd-container pt-8">
            <div className="sd-card sd-card--pad rounded-3xl">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--navy-900)]">
                  <Compass className="size-4 text-[var(--blue-600)]" aria-hidden="true" />
                  <span>{copy.editableAnswersTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowResults(false);
                    setStepIdx(0);
                    syncUrlParams(answers, false);
                  }}
                  className="sd-btn sd-btn--ghost sd-btn--sm"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>{copy.retakeBtn}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {QUIZ_QUESTIONS.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setShowResults(false);
                      setStepIdx(idx);
                      syncUrlParams(answers, false);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--snow)] px-3 py-1.5 text-xs transition hover:border-[var(--navy-900)]"
                  >
                    <span className="sd-mono text-[10px] font-bold uppercase text-[var(--ink-400)]">
                      {copy.stepLabels[idx]}
                    </span>
                    <span className="font-bold text-[var(--navy-900)]">
                      {getAnswerDisplayLabel(q.id)}
                    </span>
                    <Edit3 className="size-3 text-[var(--blue-600)]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Top 3 Ranked Matches */}
          <section className="sd-container py-10">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="sd-eyebrow">{copy.resultsHeroBadge}</span>
                <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
                  {copy.resultsHeroTitle}{" "}
                  <span className="sd-italic-accent">{copy.resultsHeroAccent}</span>
                </h2>
                <p className="sd-lead mt-2 max-w-2xl">{copy.resultsHeroDesc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={compareTop3Href} className="sd-btn sd-btn--outline sd-btn--sm">
                  {copy.compareTop3Btn}
                </Link>
                <Link href={`/${locale}/trips`} className="sd-btn sd-btn--ghost sd-btn--sm">
                  {isHe ? "לכל המסלולים ←" : "See all treks →"}
                </Link>
              </div>
            </div>

            {/* #1 Featured Match */}
            {topThree[0] && (
              <article className="mb-7 overflow-hidden rounded-[28px] border-2 border-[var(--navy-900)] bg-white shadow-xl lg:grid lg:grid-cols-[26rem_1fr]">
                <div className="relative min-h-[20rem]">
                  <Image
                    src={getTrekImageUrl(topThree[0].trek, 1000)}
                    alt={isHe ? topThree[0].trek.titleHe : topThree[0].trek.titleEn}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ background: "var(--scrim-bottom)" }}
                  />
                  <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--ember-500)] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                      {copy.bestMatchTag}
                    </span>
                    <span className="sd-badge sd-badge--verified">
                      <bdi dir="ltr">{topThree[0].score}%</bdi> {copy.matchLabel}
                    </span>
                  </div>
                  <div className="sd-mono absolute inset-x-5 bottom-5 z-10 flex flex-col gap-1 text-xs font-bold text-white">
                    <span>
                      <bdi dir="ltr">
                        {topThree[0].trek.durationDays}{" "}
                        {isHe ? "ימים" : "DAYS"} · MAX{" "}
                        {topThree[0].trek.maxAltitudeMeters.toLocaleString()} m
                      </bdi>
                    </span>
                    <span className="font-normal text-white/80">
                      {isHe
                        ? topThree[0].trek.permitsHe
                        : topThree[0].trek.permitsEn}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-5 p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="sd-eyebrow">
                          {isHe
                            ? topThree[0].trek.regionHe
                            : topThree[0].trek.regionEn}
                        </span>
                        <span
                          className="sd-diff"
                          data-level={topThree[0].trek.difficultyLevel}
                        >
                          <span className="sd-diff__bars">
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span>
                            {isHe
                              ? topThree[0].trek.difficultyHe
                              : topThree[0].trek.difficultyEn}
                          </span>
                        </span>
                      </div>
                      <h3 className="sd-h2 mt-2 text-[var(--navy-900)]">
                        {isHe ? topThree[0].trek.titleHe : topThree[0].trek.titleEn}
                      </h3>
                      <p className="sd-small sd-muted mt-1.5">
                        {isHe
                          ? topThree[0].trek.taglineHe
                          : topThree[0].trek.taglineEn}
                      </p>
                    </div>

                    {/* Conic Score Ring */}
                    <div
                      className="relative grid size-[72px] shrink-0 place-items-center rounded-full"
                      style={{
                        background: `conic-gradient(var(--glacier-500) 0 ${topThree[0].score}%, var(--ice-100) ${topThree[0].score}% 100%)`,
                      }}
                    >
                      <div className="grid size-[58px] place-items-center rounded-full bg-white text-center">
                        <b className="sd-mono text-lg leading-none text-[var(--navy-900)]">
                          <bdi dir="ltr">{topThree[0].score}%</bdi>
                        </b>
                        <small className="text-[9px] font-bold uppercase text-[var(--ink-400)]">
                          {copy.matchLabel}
                        </small>
                      </div>
                    </div>
                  </div>

                  {/* Why it fits + What might be hard */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div
                      className="rounded-2xl border p-4"
                      style={{
                        background: "var(--glacier-100)",
                        borderColor: "var(--glacier-200)",
                      }}
                    >
                      <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--blue-600)]">
                        <Check className="size-4" aria-hidden="true" />
                        <span>{copy.whyFitsTitle}</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-[var(--ink-700)]">
                        {(isHe
                          ? topThree[0].trek.whyFitsHe
                          : topThree[0].trek.whyFitsEn
                        ).map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 size-3.5 shrink-0 text-[var(--blue-600)]"
                              aria-hidden="true"
                            />
                            <span>
                              <BdiText text={line} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="rounded-2xl border border-dashed p-4"
                      style={{
                        background: "var(--ember-100)",
                        borderColor: "var(--ember-400)",
                      }}
                    >
                      <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--ember-600)]">
                        <AlertTriangle className="size-4" aria-hidden="true" />
                        <span>{copy.whatHardTitle}</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-[var(--ink-700)]">
                        {(isHe
                          ? topThree[0].trek.whatHardHe
                          : topThree[0].trek.whatHardEn
                        ).map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <AlertTriangle
                              className="mt-0.5 size-3.5 shrink-0 text-[var(--ember-600)]"
                              aria-hidden="true"
                            />
                            <span>
                              <BdiText text={line} />
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2.5 border-t border-dashed border-[var(--ember-400)] pt-2 text-xs text-[var(--ember-600)]">
                        <b>{copy.howWeHelpPrefix} </b>
                        <BdiText
                          text={
                            isHe
                              ? topThree[0].trek.mitigationHe
                              : topThree[0].trek.mitigationEn
                          }
                        />
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--snow)] px-4 py-3">
                    <div>
                      <span className="sd-xs sd-muted">
                        {isHe ? "מחיר משוער הכל כלול (USD)" : "All-in price · no hidden fees"}
                      </span>
                      <div className="flex items-baseline gap-2">
                        <b className="sd-mono text-2xl font-bold text-[var(--navy-900)]">
                          <bdi dir="ltr">
                            {formatLocalizedCurrencyUsd(topThree[0].trek.priceUsd, locale)}
                          </bdi>
                        </b>
                        <span className="sd-xs sd-muted">
                          {isHe ? "/ לאדם · מקדמה 20%" : "/ person USD · 20% deposit"}{" "}
                          <bdi dir="ltr">
                            ({formatLocalizedCurrencyUsd(topThree[0].trek.depositUsd, locale)})
                          </bdi>
                        </span>
                      </div>
                    </div>
                    <span className="sd-badge sd-badge--ok">
                      {isHe
                        ? `שבת: ${topThree[0].trek.shabbatStopHe}`
                        : `Shabbat: ${topThree[0].trek.shabbatStopEn}`}
                    </span>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3">
                    <Link
                      href={`/${locale}/trips/${topThree[0].trek.slug}`}
                      className="sd-btn sd-btn--ember"
                    >
                      <span>{isHe ? "פרטי המסלול יום-אחר-יום" : "View day-by-day"}</span>
                      <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/${locale}/trip-builder?trip=${topThree[0].trek.slug}`}
                      className="sd-btn sd-btn--navy"
                    >
                      {isHe ? "התאמה במחשבון המסלול" : "Customize in Builder"}
                    </Link>
                    <Link href={compareTop3Href} className="sd-btn sd-btn--outline">
                      {copy.compareTop3Btn}
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* #2 and #3 Runner-up Matches */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {topThree.slice(1, 3).map(({ trek, score }, idx) => (
                <article
                  key={trek.slug}
                  className="sd-card flex flex-col overflow-hidden rounded-[26px]"
                >
                  <div className="relative h-56 w-full">
                    <Image
                      src={getTrekImageUrl(trek, 800)}
                      alt={isHe ? trek.titleHe : trek.titleEn}
                      fill
                      sizes="(max-width: 768px) 100vw, 520px"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{ background: "var(--scrim-bottom)" }}
                    />
                    <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                      <span className="rounded-full bg-[var(--navy-900)] px-3 py-1 text-xs font-bold text-white">
                        #{idx + 2} {copy.runnerUpTag}
                      </span>
                      <span className="sd-mono rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[var(--navy-900)]">
                        <bdi dir="ltr">{score}%</bdi>
                      </span>
                    </div>
                    <div className="sd-mono absolute inset-x-4 bottom-3 z-10 flex justify-between text-xs font-bold text-white">
                      <span>
                        <bdi dir="ltr">
                          {trek.durationDays} {isHe ? "ימים" : "DAYS"}
                        </bdi>
                      </span>
                      <span>
                        <bdi dir="ltr">MAX {trek.maxAltitudeMeters.toLocaleString()} m</bdi>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="sd-eyebrow">
                          {isHe ? trek.regionHe : trek.regionEn}
                        </span>
                        <h3 className="sd-h3 mt-1 text-[var(--navy-900)]">
                          {isHe ? trek.titleHe : trek.titleEn}
                        </h3>
                      </div>
                      <span className="sd-diff" data-level={trek.difficultyLevel}>
                        <span className="sd-diff__bars">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                      </span>
                    </div>

                    <div
                      className="rounded-xl border p-3.5 text-sm"
                      style={{
                        background: "var(--glacier-100)",
                        borderColor: "var(--glacier-200)",
                      }}
                    >
                      <strong className="mb-1 block text-xs font-extrabold uppercase text-[var(--blue-600)]">
                        {copy.whyFitsTitle}
                      </strong>
                      <ul className="space-y-1 text-xs text-[var(--ink-700)]">
                        {(isHe ? trek.whyFitsHe : trek.whyFitsEn)
                          .slice(0, 2)
                          .map((w) => (
                            <li key={w}>• {w}</li>
                          ))}
                      </ul>
                    </div>

                    <div
                      className="rounded-xl border border-dashed p-3.5 text-sm"
                      style={{
                        background: "var(--ember-100)",
                        borderColor: "var(--ember-400)",
                      }}
                    >
                      <strong className="mb-1 block text-xs font-extrabold uppercase text-[var(--ember-600)]">
                        {copy.whatHardTitle}
                      </strong>
                      <ul className="space-y-1 text-xs text-[var(--ink-700)]">
                        {(isHe ? trek.whatHardHe : trek.whatHardEn)
                          .slice(0, 2)
                          .map((h) => (
                            <li key={h}>• {h}</li>
                          ))}
                      </ul>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-dashed border-[var(--line)] pt-4">
                      <div>
                        <span className="sd-xs sd-muted">
                          {isHe ? "החל מ-" : "All-in from"}
                        </span>
                        <div className="sd-mono text-xl font-bold text-[var(--navy-900)]">
                          <bdi dir="ltr">
                            {formatLocalizedCurrencyUsd(trek.priceUsd, locale)}
                          </bdi>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link
                          href={`/${locale}/trips/${trek.slug}`}
                          className="sd-btn sd-btn--navy sd-btn--sm"
                        >
                          {isHe ? "פרטים" : "View"}
                        </Link>
                        <Link
                          href={`/${locale}/trip-builder?trip=${trek.slug}`}
                          className="sd-btn sd-btn--outline sd-btn--sm"
                        >
                          {isHe ? "התאמה" : "Build"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Share URL with Partner */}
          <section className="sd-container pb-10">
            <div className="sd-card sd-card--pad-lg flex flex-col justify-between gap-6 rounded-[28px] lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-2">
                <span className="sd-eyebrow">{copy.sharePartnerEyebrow}</span>
                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {copy.sharePartnerTitle}
                </h3>
                <p className="sd-small sd-muted">{copy.sharePartnerDesc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyShareLink}
                  className="sd-btn sd-btn--navy"
                >
                  <Copy className="size-4" aria-hidden="true" />
                  <span>
                    {copiedUrl
                      ? isHe
                        ? "הקישור הועתק!"
                        : "Link copied!"
                      : isHe
                        ? "העתקת קישור לתוצאות"
                        : "Copy shareable link"}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Escape Hatch: See All Treks */}
          <section className="sd-container pb-10">
            <div className="sd-card sd-card--pad-lg flex flex-col items-start justify-between gap-6 rounded-[28px] md:flex-row md:items-center">
              <div className="max-w-xl space-y-2">
                <span className="sd-eyebrow">{isHe ? "שקיפות מלאה" : "No trap"}</span>
                <h3 className="sd-h3 text-[var(--navy-900)]">{copy.escapeTitle}</h3>
                <p className="sd-small sd-muted">{copy.escapeDesc}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/${locale}/trips`} className="sd-btn sd-btn--navy">
                  {isHe ? "לכל הטרקים בקטלוג" : "See all treks"}
                </Link>
                <Link href={`/${locale}/readiness`} className="sd-btn sd-btn--outline">
                  {copy.escapeReadinessBtn}
                </Link>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================= ALTITUDE COMFORT SVG CHART (Shared) ================= */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_28rem]">
          <div className="space-y-4">
            <span className="sd-eyebrow">{copy.altitudeChartEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.altitudeChartTitle}</h2>
            <p className="sd-lead">{copy.altitudeChartSub}</p>
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              {copy.altitudeBands.map((band, i) => (
                <div
                  key={band.range}
                  className="sd-card sd-card--pad flex flex-col gap-1"
                  style={{
                    borderInlineStart: `4px solid ${
                      i === 0
                        ? "var(--glacier-500)"
                        : i === 1
                          ? "var(--blue-500)"
                          : i === 2
                            ? "var(--ember-500)"
                            : "var(--rhodo-500)"
                    }`,
                  }}
                >
                  <b className="sd-mono text-sm text-[var(--navy-900)]">
                    <bdi dir="ltr">{band.range}</bdi>
                  </b>
                  <span className="sd-small sd-muted">{band.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive SVG Altitude Comfort Chart */}
          <div className="sd-card overflow-hidden rounded-[24px] p-5">
            <svg
              viewBox="0 0 420 320"
              className="w-full"
              role="img"
              aria-label={copy.altitudeChartTitle}
            >
              <rect x="64" y="18" width="336" height="58" rx="8" fill="#f9e1e9" />
              <rect x="64" y="82" width="336" height="72" rx="8" fill="#fde8e1" />
              <rect x="64" y="160" width="336" height="72" rx="8" fill="#e9eef5" />
              <rect x="64" y="238" width="336" height="62" rx="8" fill="#e6f7fc" />

              <text x="54" y="28" textAnchor="end" fill="#5d6878" fontSize="10" fontWeight="700">
                5,800 m
              </text>
              <text x="54" y="92" textAnchor="end" fill="#5d6878" fontSize="10" fontWeight="700">
                5,000 m
              </text>
              <text x="54" y="170" textAnchor="end" fill="#5d6878" fontSize="10" fontWeight="700">
                4,000 m
              </text>
              <text x="54" y="248" textAnchor="end" fill="#5d6878" fontSize="10" fontWeight="700">
                3,000 m
              </text>
              <text x="54" y="295" textAnchor="end" fill="#5d6878" fontSize="10" fontWeight="700">
                1,400 m
              </text>

              {/* Landmark dots */}
              <circle cx="150" cy="48" r="5" fill="#0b1628" />
              <text x="160" y="52" fill="#0b1628" fontSize="10.5" fontWeight="700">
                Kala Patthar 5,644 m
              </text>

              <circle cx="120" cy="112" r="5" fill="#24476b" />
              <text x="130" y="116" fill="#24476b" fontSize="10.5" fontWeight="700">
                Kyanjin Ri 4,773 m
              </text>

              <circle cx="215" cy="150" r="5" fill="#24476b" />
              <text x="225" y="154" fill="#24476b" fontSize="10.5" fontWeight="700">
                ABC 4,130 m
              </text>

              <circle cx="135" cy="202" r="5" fill="#3a6690" />
              <text x="145" y="206" fill="#3a6690" fontSize="10.5" fontWeight="700">
                Namche 3,440 m
              </text>

              <circle cx="260" cy="264" r="5" fill="#3a6690" />
              <text x="270" y="268" fill="#3a6690" fontSize="10.5" fontWeight="700">
                Lukla 2,860 m
              </text>

              {/* User chosen threshold line */}
              <line
                x1="64"
                y1={Math.round((altitudeLinePercent / 100) * 300)}
                x2="400"
                y2={Math.round((altitudeLinePercent / 100) * 300)}
                stroke="#e8603c"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <rect
                x="252"
                y={Math.max(6, Math.round((altitudeLinePercent / 100) * 300) - 22)}
                width="144"
                height="20"
                rx="6"
                fill="#e8603c"
              />
              <text
                x="324"
                y={Math.max(19, Math.round((altitudeLinePercent / 100) * 300) - 9)}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="10"
                fontWeight="700"
              >
                {copy.yourPickMarker}
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* ================= TAMAR HUMAN PLANNER (Illustrative) ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <div className="overflow-hidden rounded-[28px] bg-[var(--navy-900)] text-white shadow-xl lg:grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col gap-5 p-7 sm:p-12">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="sd-eyebrow" style={{ color: "var(--glacier-400)" }}>
                  {copy.plannerEyebrow}
                </span>
                <span className="sd-sample-tag">{common.illustrativeBadge}</span>
              </div>
              <h2 className="sd-h2 text-white">{copy.plannerTitle}</h2>
              <p className="sd-lead text-white/80">{copy.plannerDesc}</p>

              <div className="flex items-center gap-4">
                <Image
                  src={guidePortraitUrl("tamar", 200)}
                  alt={copy.plannerName}
                  width={64}
                  height={64}
                  className="sd-avatar sd-avatar--lg object-cover"
                />
                <div>
                  <b className="block text-base">{copy.plannerName}</b>
                  <span className="sd-xs text-white/70">{copy.plannerMeta}</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="sd-badge sd-badge--ok">
                      <span className="sd-dot sd-dot--live" />
                      <span>{copy.plannerOnline}</span>
                    </span>
                    <span className="sd-badge sd-badge--pend">
                      {copy.plannerReplyTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="sd-xs font-bold uppercase tracking-wider text-white/65">
                  {copy.plannerSlotLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {copy.plannerSlots.map((slot, i) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedCallSlot(i)}
                      className="sd-mono cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition"
                      style={{
                        background:
                          selectedCallSlot === i
                            ? "var(--glacier-100)"
                            : "rgb(255 255 255 / 8%)",
                        borderColor:
                          selectedCallSlot === i
                            ? "var(--glacier-400)"
                            : "rgb(255 255 255 / 18%)",
                        color:
                          selectedCallSlot === i
                            ? "var(--navy-900)"
                            : "#ffffff",
                      }}
                    >
                      <bdi dir="ltr">{slot}</bdi>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={whatsappTamarHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sd-btn sd-btn--ember"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>{copy.plannerWhatsappBtn}</span>
                </a>
                <Link href={`/${locale}/enquiry`} className="sd-btn sd-btn--glass">
                  {copy.plannerCallBtn}
                </Link>
              </div>
              <p className="sd-xs text-white/65">{copy.plannerDisclaimer}</p>
            </div>

            <div className="relative min-h-[18rem]">
              <Image
                src={photoUrl("alpineLake", 1000)}
                alt="Himalayan alpine lake"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
