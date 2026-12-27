import type { Locale } from "@/lib/i18n/config";
import { photoUrl, type PhotoKey } from "@/features/home/home-images";

export type SeasonSuitability = "peak" | "good" | "fair" | "cold" | "avoid";
export type TrekRegionSlug = "everest" | "annapurna" | "langtang" | "manaslu";
export type QuizSeasonChoice = "oct-nov" | "mar-may" | "dec-feb" | "flexible";
export type QuizDaysChoice = "5-7" | "8-10" | "11-15" | "16+";
export type QuizAltitudeChoice = "under-3500" | "up-to-4800" | "5000-plus" | "unsure";
export type QuizFitnessChoice = "casual" | "moderate" | "active" | "endurance";
export type QuizStayChoice = "teahouse" | "private" | "comfort" | "flexible";
export type QuizCultureChoice = "none" | "kosher-veg" | "shabbat-pace" | "hebrew-full";
export type QuizBudgetChoice = "under-1000" | "1000-1500" | "1500-2200" | "flexible";

export interface QuizAnswers {
  season: QuizSeasonChoice;
  days: QuizDaysChoice;
  altitude: QuizAltitudeChoice;
  fitness: QuizFitnessChoice;
  stay: QuizStayChoice;
  culture: QuizCultureChoice;
  budget: QuizBudgetChoice;
}

export const DEFAULT_QUIZ_ANSWERS: QuizAnswers = {
  season: "oct-nov",
  days: "8-10",
  altitude: "up-to-4800",
  fitness: "moderate",
  stay: "private",
  culture: "shabbat-pace",
  budget: "1000-1500",
};

export interface CuratedTrek {
  slug: string;
  region: TrekRegionSlug;
  regionEn: string;
  regionHe: string;
  titleEn: string;
  titleHe: string;
  taglineEn: string;
  taglineHe: string;
  photoKey: PhotoKey;
  durationDays: number;
  maxAltitudeMeters: number;
  maxAltitudeLabelEn: string;
  maxAltitudeLabelHe: string;
  sleepMaxMeters: number;
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  difficultyEn: string;
  difficultyHe: string;
  priceUsd: number;
  depositUsd: number;
  suggestedTipUsd: number;
  accessModeEn: string;
  accessModeHe: string;
  walkingHoursEn: string;
  walkingHoursHe: string;
  flightDelayRisk: "high" | "low";
  flightDelayEn: string;
  flightDelayHe: string;
  permitsEn: string;
  permitsHe: string;
  teahouseComfortEn: string;
  teahouseComfortHe: string;
  crowdLevel: "high" | "moderate" | "low";
  crowdPct: number;
  crowdNoteEn: string;
  crowdNoteHe: string;
  kosherFit: "strong" | "good" | "moderate";
  kosherFitEn: string;
  kosherFitHe: string;
  shabbatStopEn: string;
  shabbatStopHe: string;
  hardestPartEn: string;
  hardestPartHe: string;
  gainEn: string;
  gainHe: string;
  giveUpEn: string;
  giveUpHe: string;
  bestForEn: string[];
  bestForHe: string[];
  whyFitsEn: string[];
  whyFitsHe: string[];
  whatHardEn: string[];
  whatHardHe: string[];
  mitigationEn: string;
  mitigationHe: string;
  altitudeCurveMeters: number[];
  monthHeatmap: SeasonSuitability[]; // 12 months Jan..Dec
  bestMonthsEn: string;
  bestMonthsHe: string;
  sampleDepartureDateEn: string;
  sampleDepartureDateHe: string;
  sampleSeatsLeft: number;
  sampleSeatsTotal: number;
  hasFlights: boolean;
  supportsHebrewGuide: boolean;
  supportsShabbatStop: boolean;
  supportsPrivateRoom: boolean;
}

export const CURATED_TREKS: CuratedTrek[] = [
  {
    slug: "everest-base-camp",
    region: "everest",
    regionEn: "Everest · Khumbu",
    regionHe: "אוורסט · חומבו",
    titleEn: "Everest Base Camp Classic",
    titleHe: "מחנה הבסיס של האוורסט קלאסי",
    taglineEn:
      "The iconic Khumbu trail through Sherpa villages, Tengboche Monastery, and Kala Patthar dawn.",
    taglineHe:
      "המסלול האיקוני בחומבו דרך כפרי השרפה, מנזר טנגבוצ׳ה וזריחה מקאלה פאתאר.",
    photoKey: "everestFlags",
    durationDays: 14,
    maxAltitudeMeters: 5644,
    maxAltitudeLabelEn: "5,644 m Kala Patthar (EBC 5,364 m)",
    maxAltitudeLabelHe: "5,644 מ׳ קאלה פאתאר (בייס קמפ 5,364 מ׳)",
    sleepMaxMeters: 5164,
    difficultyLevel: 4,
    difficultyEn: "Strenuous",
    difficultyHe: "מאתגר מאוד",
    priceUsd: 1890,
    depositUsd: 378,
    suggestedTipUsd: 150,
    accessModeEn: "14 days · Lukla flight (35 min)",
    accessModeHe: "14 ימים · טיסה ללוקלה (35 דק׳)",
    walkingHoursEn: "4–7 hrs / day (up to 8 hrs at EBC)",
    walkingHoursHe: "4–7 שעות/יום (עד 8 שעות בשיא)",
    flightDelayRisk: "high",
    flightDelayEn: "High · Mountain weather pauses ~15–20% of AM Lukla flights; buffer day included",
    flightDelayHe: "גבוה · ערפל הרים מעכב ~15–20% מטיסות הבוקר ללוקלה; יום מרווח כלול",
    permitsEn: "Sagarmatha NP + Khumbu Municipality (no TIMS required)",
    permitsHe: "שמורת סאגארמאטה + היתר חומבו מקומי (ללא צורך ב-TIMS)",
    teahouseComfortEn: "Basic–comfort lodges; heated dining rooms; hot showers to Namche ($4–6)",
    teahouseComfortHe: "בתי תה עם חדר אוכל מחומם; מקלחות חמות עד נאמצ׳ה ($4–6)",
    crowdLevel: "high",
    crowdPct: 86,
    crowdNoteEn: "Busy suspension bridges & Namche; quieter early mornings",
    crowdNoteHe: "שבילים עמוסים בנמצ׳ה ובגשרים באוקטובר; שקט יותר ביציאה מוקדמת",
    kosherFit: "strong",
    kosherFitEn: "Strong fit · Namche 2-night Shabbat base + veg Dal Bhat & sealed dry packs",
    kosherFitHe: "התאמה חזקה · עצירת שבת טבעית בנאמצ׳ה + אוכל צמחוני ומארזים יבשים",
    shabbatStopEn: "Namche Bazaar (3,440 m) on Day 3–4",
    shabbatStopHe: "נאמצ׳ה באזאר (3,440 מ׳) ביום 3–4",
    hardestPartEn: "Sustained cold nights above 4,400 m & Lukla flight buffer",
    hardestPartHe: "לילות קרים מעל 4,400 מ׳ ותלות בטיסת לוקלה",
    gainEn:
      "The world's most iconic Himalayan skyline, Sherpa culture in Namche & Tengboche, and a 5,644 m Kala Patthar dawn.",
    gainHe:
      "קו הרקיע המפורסם בעולם, תרבות השרפה בנאמצ׳ה וטנגבוצ׳ה, וזריחה בגובה 5,644 מ׳.",
    giveUpEn:
      "Busy peak-season teahouses, cold nights at Lobuche/Gorak Shep, and weather sensitivity on Lukla flights.",
    giveUpHe:
      "עומס מטיילים בשיא העונה, קור לילי בלובוצ׳ה וגוראק שפ, ותלות במזג האוויר בלוקלה.",
    bestForEn: ["Bucket-list", "Experienced hikers", "Big-peak lovers", "Israeli groups"],
    bestForHe: ["חלום חיים", "מיטיבי לכת", "חובבי פסגות", "קבוצות ישראליות"],
    whyFitsEn: [
      "Two structured acclimatisation days in Namche (3,440 m) and Dingboche (4,410 m).",
      "Natural Shabbat pause in Namche with bakeries, lodges, and mobile signal.",
      "Includes Kathmandu–Lukla flights, permits, porter (1:2), and evening SpO₂ checks.",
    ],
    whyFitsHe: [
      "שני ימי התאקלמות מובנים בנאמצ׳ה (3,440 מ׳) ובדינגבוצ׳ה (4,410 מ׳).",
      "עצירת שבת טבעית בנאמצ׳ה באזאר עם מאפיות, לודג׳ים וקליטה סלולרית.",
      "כולל טיסות פנים ללוקלה, היתרים, סבל (1:2) ובדיקת סטורציה בכל ערב.",
    ],
    whatHardEn: [
      "Sleeps at 5,164 m (Gorak Shep) where nights drop below −10°C and pipes freeze.",
      "Lukla weather can delay flights 1–2 days; keep international return buffer free.",
      "Higher daily budget because of domestic flights and remote Khumbu logistics.",
    ],
    whatHardHe: [
      "לינה בגובה 5,164 מ׳ (גוראק שפ) בלילות קרים מתחת ל-10°C- ללא חימום בחדר.",
      "מזג האוויר בלוקלה עלול לעכב טיסות ב-1–2 ימים; יש להשאיר יום מרווח.",
      "עלות גבוהה יותר עקב טיסות פנים ולוגיסטיקת שטח מבודדת.",
    ],
    mitigationEn:
      "14-day schedule builds in a Kathmandu buffer day and strict ~300–500 m sleeping-gain pacing.",
    mitigationHe:
      "לו״ז בן 14 יום כולל יום גיבוי בקטמנדו ועלייה מבוקרת של ~300–500 מ׳ שינה ליום.",
    altitudeCurveMeters: [1400, 2860, 3440, 3440, 3860, 4410, 4410, 4940, 5164, 5644, 4280, 3440, 2860, 1400],
    monthHeatmap: ["cold", "cold", "peak", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "cold"],
    bestMonthsEn: "Late Sep–Nov & Mar–May",
    bestMonthsHe: "סוף ספט׳–נוב׳ ומרץ–מאי",
    sampleDepartureDateEn: "12 Oct 2027",
    sampleDepartureDateHe: "12 באוק׳ 2027",
    sampleSeatsLeft: 4,
    sampleSeatsTotal: 12,
    hasFlights: true,
    supportsHebrewGuide: true,
    supportsShabbatStop: true,
    supportsPrivateRoom: true,
  },
  {
    slug: "annapurna-base-camp",
    region: "annapurna",
    regionEn: "Annapurna · Sanctuary",
    regionHe: "אנפורנה · המקדש",
    titleEn: "Annapurna Base Camp",
    titleHe: "מחנה הבסיס של האנפורנה (ABC)",
    taglineEn:
      "A 360° amphitheatre of 7,000 m peaks reached overland with Jhinu natural hot springs.",
    taglineHe:
      "אמפיתיאטרון 360° של פסגות 7,000 מ׳ בהגעה יבשתית ועם מעיינות חמים בג׳ינו דנדה.",
    photoKey: "annapurnaFlags",
    durationDays: 10,
    maxAltitudeMeters: 4130,
    maxAltitudeLabelEn: "4,130 m ABC Sanctuary",
    maxAltitudeLabelHe: "4,130 מ׳ מחנה הבסיס",
    sleepMaxMeters: 4130,
    difficultyLevel: 2,
    difficultyEn: "Moderate",
    difficultyHe: "בינוני",
    priceUsd: 1140,
    depositUsd: 228,
    suggestedTipUsd: 110,
    accessModeEn: "10 days · jeep / flight to Pokhara",
    accessModeHe: "10 ימים · ג׳יפ / טיסה לפוקהרה",
    walkingHoursEn: "4–6 hrs / day (stone staircases)",
    walkingHoursHe: "4–6 שעות/יום (מדרגות אבן)",
    flightDelayRisk: "low",
    flightDelayEn: "Low · Overland private jeep from Pokhara (optional 25-min KTM–PKR flight)",
    flightDelayHe: "נמוך · ג׳יפ פרטי מפוקהרה (אפשרות לטיסת פנים של 25 דק׳)",
    permitsEn: "ACAP Conservation Permit + e-TIMS (included)",
    permitsHe: "היתר שמורת ACAP + e-TIMS (כלול במחיר)",
    teahouseComfortEn: "Warm lodges + reliable solar/gas showers + Jhinu hot springs",
    teahouseComfortHe: "בתי תה חמימים, מקלחות חמות רוב הלילות ומעיינות חמים בג׳ינו",
    crowdLevel: "moderate",
    crowdPct: 62,
    crowdNoteEn: "Lively Oct & Apr trails; spacious Sanctuary amphitheatre",
    crowdNoteHe: "שביל חי באוקטובר ובאפריל; רחבה פתוחה במחנה הבסיס",
    kosherFit: "strong",
    kosherFitEn: "Strong fit · Pokhara Chabad nearby before start + Chhomrong Shabbat stop",
    kosherFitHe: "התאמה חזקה · קרבה לבית חב״ד פוקהרה + עצירת שבת נוחה בצ׳ומרונג",
    shabbatStopEn: "Chhomrong (2,170 m) or Pokhara",
    shabbatStopHe: "צ׳ומרונג (2,170 מ׳) או פוקהרה",
    hardestPartEn: "~3,200 stone steps on knees & busy October lodges",
    hardestPartHe: "~3,200 מדרגות אבן בירידה ועומס לודג׳ים באוקטובר",
    gainEn:
      "Immediate 7,000 m+ amphitheatre views, warm hot springs at Jhinu Danda, and no mountain flight delays.",
    gainHe:
      "נוף פנורמי מיידי של פסגות 7,000 מ׳, מעיינות חמים בג׳ינו וללא סיכון ביטול טיסות.",
    giveUpEn:
      "Long stone staircases at Ulleri and Chhomrong that load knees on the descent.",
    giveUpHe:
      "מדרגות אבן מרובות בעלייה ובירידה באולרי וצ׳ומרונג שדורשות עבודת ברכיים.",
    bestForEn: ["First-timers", "50+ trekkers", "Short PTO", "Couples"],
    bestForHe: ["טרק ראשון", "גילאי 50+", "חופשה קצרה", "זוגות"],
    whyFitsEn: [
      "Tops out at 4,130 m with a single night above 4,000 m — gentler altitude curve.",
      "Zero Lukla flight risk; overland exit to Pokhara keeps schedules predictable.",
      "Easy Chhomrong Shabbat pause and Chabad Pokhara proximity pre/post trek.",
    ],
    whyFitsHe: [
      "גובה שיא של 4,130 מ׳ עם לילה אחד בלבד מעל 4,000 מ׳ — עקומת גובה מתונה.",
      "ללא תלות בטיסות לוקלה; גישה יבשתית אמינה מפוקהרה.",
      "עצירת שבת נוחה בצ׳ומרונג וגישה נוחה לבית חב״ד פוקהרה.",
    ],
    whatHardEn: [
      "~3,200 stone steps on the Ulleri & Chhomrong sections test knees coming down.",
      "Peak October dining halls fill early; private rooms must be reserved ahead.",
      "Cold nights above 3,200 m (~−4°C) with unheated bedrooms.",
    ],
    whatHardHe: [
      "כ-3,200 מדרגות אבן באולרי ובצ׳ומרונג מאמצות את הברכיים בירידה.",
      "באוקטובר חדרי האוכל מתמלאים מוקדם; חדרים פרטיים דורשים הזמנה מראש.",
      "לילות קרים מעל 3,200 מ׳ (~4°C-) בחדרים לא מחוממים.",
    ],
    mitigationEn:
      "Trekking poles included, steady knee-saving pacing, and lodges pre-booked before you land.",
    mitigationHe:
      "מקלות הליכה כלולים, קצב מותאם לשמירת ברכיים והזמנת לינות מראש לפני הנחיתה.",
    altitudeCurveMeters: [1400, 1940, 2170, 2600, 3230, 3700, 4130, 2900, 1780, 1400],
    monthHeatmap: ["cold", "good", "peak", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "good"],
    bestMonthsEn: "Oct–Nov & Mar–May (mild Feb/Dec)",
    bestMonthsHe: "אוק׳–נוב׳ ומרץ–מאי (נוח גם בפבר׳/דצמ׳)",
    sampleDepartureDateEn: "05 Oct 2027",
    sampleDepartureDateHe: "5 באוק׳ 2027",
    sampleSeatsLeft: 6,
    sampleSeatsTotal: 12,
    hasFlights: false,
    supportsHebrewGuide: true,
    supportsShabbatStop: true,
    supportsPrivateRoom: true,
  },
  {
    slug: "langtang-valley",
    region: "langtang",
    regionEn: "Langtang Valley",
    regionHe: "עמק לנגטנג",
    titleEn: "Langtang Valley & Kyanjin Ri",
    titleHe: "עמק לנגטנג וקינג׳ין רי",
    taglineEn:
      "Glacial valley north of Kathmandu with Tamang hospitality, yak cheese, and quiet ridges.",
    taglineHe:
      "עמק קרחוני מצפון לקטמנדו עם אירוח טאמאנג אותנטי, מחלבת יאק ורכסים שקטים.",
    photoKey: "cairnFlags",
    durationDays: 8,
    maxAltitudeMeters: 4773,
    maxAltitudeLabelEn: "4,773 m Kyanjin Ri (sleep 3,870 m)",
    maxAltitudeLabelHe: "4,773 מ׳ קינג׳ין רי (לינה 3,870 מ׳)",
    sleepMaxMeters: 3870,
    difficultyLevel: 3,
    difficultyEn: "Challenging",
    difficultyHe: "מאתגר",
    priceUsd: 860,
    depositUsd: 172,
    suggestedTipUsd: 90,
    accessModeEn: "8 days · overland jeep from KTM (7 hrs)",
    accessModeHe: "8 ימים · ג׳יפ ישיר מקטמנדו (7 שעות)",
    walkingHoursEn: "5–6 hrs / day (steady valley climb)",
    walkingHoursHe: "5–6 שעות/יום (טיפוס רציף בעמק)",
    flightDelayRisk: "low",
    flightDelayEn: "Low · Direct road access from Kathmandu (winding mountain highway)",
    flightDelayHe: "נמוך · גישה יבשתית ישירה מקטמנדו (כביש הררי מפותל)",
    permitsEn: "Langtang NP Permit + e-TIMS (included)",
    permitsHe: "היתר פארק לנגטנג + e-TIMS (כלול במחיר)",
    teahouseComfortEn: "Cozy family-run Tamang lodges; Kyanjin bakery & yak cheese",
    teahouseComfortHe: "בתי תה משפחתיים של בני טאמאנג; מאפייה וגבינת יאק בקינג׳ין",
    crowdLevel: "low",
    crowdPct: 28,
    crowdNoteEn: "Far fewer trekkers than Everest or Annapurna",
    crowdNoteHe: "פחות מטיילים משמעותית מאוורסט ומאנפורנה",
    kosherFit: "moderate",
    kosherFitEn: "Moderate · Smaller menus; bring sealed dry packs for strict kosher",
    kosherFitHe: "התאמה בינונית · תפריטים מצומצמים יותר; מומלץ לצרף מארזים יבשים",
    shabbatStopEn: "Kyanjin Gompa (3,870 m)",
    shabbatStopHe: "קינג׳ין גומפה (3,870 מ׳)",
    hardestPartEn: "Bumpy 7-hr jeep road & steep Kyanjin Ri day hike",
    hardestPartHe: "נסיעת ג׳יפ מטלטלת (7 שעות) ועלייה תלולה לקינג׳ין רי",
    gainEn:
      "Quietest classic trail, sleep low at 3,870 m while day-hiking 4,773 m, and the best all-in value.",
    gainHe:
      "השביל השקט מבין הקלאסיים, לינה נמוכה יחסית (3,870 מ׳) עם פסגה של 4,773 מ׳ ומחיר משתלם.",
    giveUpEn:
      "7-hour bumpy mountain road each way and simpler teahouse rooms above Lama Hotel.",
    giveUpHe:
      "נסיעה של 7 שעות לכל כיוון בדרך הררית וחדרי לינה בסיסיים יותר מעל לאמה הוטל.",
    bestForEn: ["Post-army value", "Solo travellers", "Quiet trails", "No flights"],
    bestForHe: ["אחרי צבא / משתלם", "מטיילי סולו", "שקט וטבע", "ללא טיסות"],
    whyFitsEn: [
      "Sleeps no higher than 3,870 m (Kyanjin Gompa) while letting you summit 4,773 m.",
      "Zero domestic flights — fits cleanly inside a 10–12 day Nepal window.",
      "Strongest budget fit ($860 all-in including permits, jeep & porter 1:2).",
    ],
    whyFitsHe: [
      "לינה מקסימלית בגובה 3,870 מ׳ (קינג׳ין גומפה) עם תצפית יומית ב-4,773 מ׳.",
      "ללא טיסות פנים — משתלב מצוין בחופשה של 10–12 ימים בנפאל.",
      "התמורה הטובה ביותר לתקציב ($860 כולל היתרים, ג׳יפ וסבל 1:2).",
    ],
    whatHardEn: [
      "7–8 hr mountain road drive each way can be dusty and winding.",
      "Simpler lodges above Lama Hotel with fewer private-bath rooms in October.",
      "Exposed, windy dawn ascent on Kyanjin Ri (4–5 hrs round trip).",
    ],
    whatHardHe: [
      "נסיעה בת 7–8 שעות לכל כיוון בכביש הררי מפותל ומאובק.",
      "לודג׳ים פשוטים יותר מעל לאמה הוטל עם פחות חדרים עם מקלחת צמודה.",
      "טיפוס חשוף לרוח בשעות הבוקר אל קינג׳ין רי (4–5 שעות הלוך-חזור).",
    ],
    mitigationEn:
      "Private 4×4 jeep included and optional lower viewpoint (Tserko Ri base / glacier walk).",
    mitigationHe:
      "ג׳יפ 4×4 פרטי כלול ואפשרות לנקודת תצפית מתונה יותר לפי התחושה ביום הפסגה.",
    altitudeCurveMeters: [1400, 1550, 2470, 3430, 3870, 4773, 2470, 1400],
    monthHeatmap: ["cold", "cold", "peak", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "cold"],
    bestMonthsEn: "Oct–early Nov & Mar–May",
    bestMonthsHe: "אוק׳–תחילת נוב׳ ומרץ–מאי",
    sampleDepartureDateEn: "19 Oct 2027",
    sampleDepartureDateHe: "19 באוק׳ 2027",
    sampleSeatsLeft: 8,
    sampleSeatsTotal: 12,
    hasFlights: false,
    supportsHebrewGuide: true,
    supportsShabbatStop: true,
    supportsPrivateRoom: false,
  },
  {
    slug: "everest-view-khumjung",
    region: "everest",
    regionEn: "Everest · Khumbu",
    regionHe: "אוורסט · חומבו",
    titleEn: "Everest View & Khumjung",
    titleHe: "תצפית אוורסט וחומג׳ונג",
    taglineEn:
      "Everest & Ama Dablam panoramas with warm comfort lodges and zero nights above 3,880 m.",
    taglineHe:
      "פנורמות של האוורסט ואמה דבלאם בלודג׳ים נוחים וללא לינה מעל 3,880 מ׳.",
    photoKey: "himalayaSnowPeak",
    durationDays: 12,
    maxAltitudeMeters: 3880,
    maxAltitudeLabelEn: "3,880 m Everest View Hotel",
    maxAltitudeLabelHe: "3,880 מ׳ תצפית אוורסט",
    sleepMaxMeters: 3780,
    difficultyLevel: 2,
    difficultyEn: "Moderate",
    difficultyHe: "בינוני",
    priceUsd: 1480,
    depositUsd: 296,
    suggestedTipUsd: 130,
    accessModeEn: "12 days · Lukla flight (35 min)",
    accessModeHe: "12 ימים · טיסה ללוקלה (35 דק׳)",
    walkingHoursEn: "3.5–5 hrs / day (relaxed pace)",
    walkingHoursHe: "3.5–5 שעות/יום (קצב רגוע)",
    flightDelayRisk: "high",
    flightDelayEn: "Moderate · Lukla weather sensitive (buffer day included)",
    flightDelayHe: "בינוני-גבוה · תלות במזג האוויר בלוקלה (יום מרווח כלול)",
    permitsEn: "Sagarmatha NP + Khumbu Municipality",
    permitsHe: "שמורת סאגארמאטה + היתר חומבו",
    teahouseComfortEn: "Comfort lodges available; hot showers & electric blankets in Namche",
    teahouseComfortHe: "אפשרות ללודג׳ים נוחים, מקלחות חמות ושמיכות חשמליות בנאמצ׳ה",
    crowdLevel: "moderate",
    crowdPct: 68,
    crowdNoteEn: "Busy lower Khumbu trail; quiet side loops in Khumjung & Thame",
    crowdNoteHe: "תנועה ערה בציר הראשי; שקט ונעים בכפרי חומג׳ונג ותאמה",
    kosherFit: "strong",
    kosherFitEn: "Best Shabbat base · 2 nights in Namche Bazaar (3,440 m)",
    kosherFitHe: "בסיס השבת הנוח בנפאל · 2 לילות בנאמצ׳ה באזאר (3,440 מ׳)",
    shabbatStopEn: "Namche Bazaar (3,440 m)",
    shabbatStopHe: "נאמצ׳ה באזאר (3,440 מ׳)",
    hardestPartEn: "Namche suspension bridge climb & Lukla flight cost",
    hardestPartHe: "העלייה הארוכה לנאמצ׳ה ועלות טיסות הפנים",
    gainEn:
      "Close-up Everest & Ama Dablam vistas, warmest Khumbu lodges, and minimal altitude stress.",
    gainHe:
      "תצפיות קרובות לאוורסט ולאמה דבלאם, לודג׳ים חמים וסיכון גובה נמוך משמעותית.",
    giveUpEn:
      "Stops short of Base Camp itself (5,364 m) while still needing Lukla flights.",
    giveUpHe:
      "אינו מגיע פיזית לשלט מחנה הבסיס (5,364 מ׳) ועדיין תלוי בטיסות ללוקלה.",
    bestForEn: ["50+ trekkers", "Comfort seekers", "Families", "Shabbat focus"],
    bestForHe: ["גילאי 50+", "נוחות גבוהה", "משפחות", "שומרי שבת"],
    whyFitsEn: [
      "Full Everest skyline without sleeping in freezing 5,000 m lodges.",
      "Warmest comfort tier in Nepal with reliable en-suite rooms in Lukla & Namche.",
      "Ideal 2-night Shabbat stop in Namche Bazaar.",
    ],
    whyFitsHe: [
      "נוף מלא של האוורסט מבלי לישון בבקתות קפואות מעל 5,000 מ׳.",
      "רמת הנוחות הגבוהה ביותר בחומבו עם חדרים צמודים בלוקלה ובנאמצ׳ה.",
      "אידיאלי לעצירת שבת של 2 לילות בנאמצ׳ה באזאר.",
    ],
    whatHardEn: [
      "Steep 2-hour climb up Namche Hill after crossing the Hillary Suspension Bridge.",
      "Lukla weather delays require 1–2 Kathmandu buffer days.",
      "Higher cost per day compared to road-access Annapurna routes.",
    ],
    whatHardHe: [
      "טיפוס תלול של כשעתיים מגשר הילארי אל נאמצ׳ה.",
      "עיכובי מזג אוויר בלוקלה דורשים 1–2 ימי גיבוי בקטמנדו.",
      "עלות יומית גבוהה יותר ממסלולי אנאפורנה היבשתיים.",
    ],
    mitigationEn:
      "Flexible pace between Phakding, Monjo, and Khumjung with comfort lodge upgrades.",
    mitigationHe:
      "קצב נינוח בין פאקדינג, מונג׳ו וחומג׳ונג עם אפשרות שדרוג ללודג׳ים מפנקים.",
    altitudeCurveMeters: [1400, 2860, 2610, 3440, 3440, 3880, 3780, 3440, 2610, 2860, 1400, 1400],
    monthHeatmap: ["cold", "good", "peak", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "good"],
    bestMonthsEn: "Mar–May & Sep–Nov (Dec/Feb possible)",
    bestMonthsHe: "מרץ–מאי וספט׳–נוב׳ (אפשרי בדצמ׳/פבר׳)",
    sampleDepartureDateEn: "11 Oct 2027",
    sampleDepartureDateHe: "11 באוק׳ 2027",
    sampleSeatsLeft: 3,
    sampleSeatsTotal: 10,
    hasFlights: true,
    supportsHebrewGuide: true,
    supportsShabbatStop: true,
    supportsPrivateRoom: true,
  },
  {
    slug: "poon-hill-sunrise",
    region: "annapurna",
    regionEn: "Annapurna · Foothills",
    regionHe: "אנפורנה · גבעות ירוקות",
    titleEn: "Poon Hill & Ghorepani",
    titleHe: "פון היל וגורפאני",
    taglineEn:
      "Beginner-friendly rhododendron ridge walk with golden Dhaulagiri and Annapurna sunrises.",
    taglineHe:
      "מסלול ידידותי למתחילים ביערות רודודנדרון עם זריחות על דהאולגירי ואנאפורנה.",
    photoKey: "alpineLake",
    durationDays: 5,
    maxAltitudeMeters: 3210,
    maxAltitudeLabelEn: "3,210 m Poon Hill",
    maxAltitudeLabelHe: "3,210 מ׳ פסגת פון היל",
    sleepMaxMeters: 2860,
    difficultyLevel: 1,
    difficultyEn: "Easy",
    difficultyHe: "קל",
    priceUsd: 640,
    depositUsd: 128,
    suggestedTipUsd: 65,
    accessModeEn: "5 days · Pokhara jeep transfer",
    accessModeHe: "5 ימים · נסיעה מפוקהרה",
    walkingHoursEn: "3.5–5 hrs / day",
    walkingHoursHe: "3.5–5 שעות/יום",
    flightDelayRisk: "low",
    flightDelayEn: "Low · Paved & jeep access from Pokhara",
    flightDelayHe: "נמוך · נסיעה יבשתית קצרה מפוקהרה",
    permitsEn: "ACAP + e-TIMS (included)",
    permitsHe: "ACAP + e-TIMS (כלול)",
    teahouseComfortEn: "Comfortable lodges, private rooms & warm dining halls",
    teahouseComfortHe: "בתי תה נוחים, חדרים פרטיים וחדרי אוכל חמימים",
    crowdLevel: "moderate",
    crowdPct: 58,
    crowdNoteEn: "Popular sunrise lookout at 05:30; peaceful afternoon trails",
    crowdNoteHe: "נקודת תצפית פופולרית בזריחה; שבילים נעימים בשעות היום",
    kosherFit: "strong",
    kosherFitEn: "Strong fit · Quick return to Pokhara before Shabbat",
    kosherFitHe: "התאמה חזקה · חזרה קלה לפוקהרה לפני שבת",
    shabbatStopEn: "Pokhara (Chabad nearby) or Ghandruk",
    shabbatStopHe: "פוקהרה (סמוך לבית חב״ד) או גנדרוק",
    hardestPartEn: "Ulleri stone stairs on Day 1–2",
    hardestPartHe: "מדרגות האבן באולרי ביום הראשון והשני",
    gainEn:
      "Big-mountain 8,000 m views in just 5 days with zero altitude stress.",
    gainHe:
      "נוף לפסגות 8,000 מ׳ בתוך 5 ימים בלבד וכמעט ללא סיכון גובה.",
    giveUpEn:
      "Short expedition feel — you won't reach alpine glaciers or snow basins.",
    giveUpHe:
      "אינו מגיע לאזורים קרחוניים גבוהים או למחנות בסיס אלפיניים.",
    bestForEn: ["First-timers", "Families", "Short trips", "Spring blooms"],
    bestForHe: ["פעם ראשונה", "משפחות", "זמן קצר", "פריחת אביב"],
    whyFitsEn: [
      "Sleeps under 2,900 m — minimal risk of Acute Mountain Sickness.",
      "Perfect 5-day loop leaving time for Pokhara, Chitwan, or Kathmandu.",
      "Unbeatable spring rhododendron blooms (March–April).",
    ],
    whyFitsHe: [
      "לינה מתחת ל-2,900 מ׳ — סיכון מינימלי למחלת גבהים.",
      "מעגל מושלם של 5 ימים שמשאיר זמן לפוקהרה, צ׳יטוואן או קטמנדו.",
      "פריחת רודודנדרון מרהיבה באביב (מרץ–אפריל).",
    ],
    whatHardEn: [
      "Early 04:45 AM wake-up for the Poon Hill sunrise climb (45 mins).",
      "Steep stone steps between Tikhedhunga and Ulleri.",
      "Monsoon clouds (Jun–Aug) frequently block the sunrise panorama.",
    ],
    whatHardHe: [
      "השכמה מוקדמת ב-04:45 לטיפוס הזריחה (כ-45 דק׳).",
      "מדרגות אבן תלולות בעלייה מטיקדחונגה לאולרי.",
      "עננות המונסון (יוני–אוג׳) מסתירה לרוב את נוף הזריחה.",
    ],
    mitigationEn:
      "Jeep shortcut past Ulleri steps available on request for sensitive knees.",
    mitigationHe:
      "אפשרות לקיצור חלק מהמדרגות בג׳יפ לפי בקשה עבור מטיילים עם רגישות בברכיים.",
    altitudeCurveMeters: [1400, 1540, 2860, 3210, 1940],
    monthHeatmap: ["good", "good", "peak", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "good"],
    bestMonthsEn: "Sep–May (great year-round except monsoon)",
    bestMonthsHe: "ספט׳–מאי (מצוין כמעט כל השנה למעט מונסון)",
    sampleDepartureDateEn: "09 Oct 2027",
    sampleDepartureDateHe: "9 באוק׳ 2027",
    sampleSeatsLeft: 7,
    sampleSeatsTotal: 12,
    hasFlights: false,
    supportsHebrewGuide: true,
    supportsShabbatStop: true,
    supportsPrivateRoom: true,
  },
  {
    slug: "annapurna-circuit",
    region: "annapurna",
    regionEn: "Annapurna · High Pass",
    regionHe: "אנפורנה · מעבר הרים",
    titleEn: "Annapurna Circuit",
    titleHe: "סובב אנפורנה (Thorong La)",
    taglineEn:
      "River gorges to high-desert Mustang villages across the 5,416 m Thorong La pass.",
    taglineHe:
      "מערוצי נהר ירוקים אל מדבר מוסטאנג דרך מעבר ת׳ורונג לה בגובה 5,416 מ׳.",
    photoKey: "annapurnaPeaks",
    durationDays: 15,
    maxAltitudeMeters: 5416,
    maxAltitudeLabelEn: "5,416 m Thorong La Pass",
    maxAltitudeLabelHe: "5,416 מ׳ מעבר ת׳ורונג לה",
    sleepMaxMeters: 4850,
    difficultyLevel: 4,
    difficultyEn: "Strenuous",
    difficultyHe: "מאתגר מאוד",
    priceUsd: 1560,
    depositUsd: 312,
    suggestedTipUsd: 145,
    accessModeEn: "15 days · overland jeep + optional Jomsom flight",
    accessModeHe: "15 ימים · ג׳יפ + אפשרות טיסה מג׳ומסום",
    walkingHoursEn: "5–7 hrs / day (10 hrs on pass day)",
    walkingHoursHe: "5–7 שעות/יום (10 שעות ביום המעבר)",
    flightDelayRisk: "low",
    flightDelayEn: "Low · Overland jeep to Besisahar & out via Pokhara",
    flightDelayHe: "נמוך · גישה יבשתית הלוך וחזור דרך פוקהרה",
    permitsEn: "ACAP + e-TIMS (included)",
    permitsHe: "ACAP + e-TIMS (כלול)",
    teahouseComfortEn: "Great bakeries in Manang; basic stone lodges at High Camp",
    teahouseComfortHe: "מאפיות נהדרות במנאנג; בקתות בסיסיות וקרות בהיי קמפ",
    crowdLevel: "moderate",
    crowdPct: 60,
    crowdNoteEn: "Spread-out valleys; busy High Camp before 05:00 pass start",
    crowdNoteHe: "עמקים רחבים ומרווחים; עמוס יותר בהיי קמפ לפנות בוקר",
    kosherFit: "strong",
    kosherFitEn: "Strong fit · Manang (3,540 m) makes an ideal 2-night Shabbat base",
    kosherFitHe: "התאמה חזקה · מנאנג (3,540 מ׳) אידיאלית לעצירת שבת בת 2 לילות",
    shabbatStopEn: "Manang (3,540 m)",
    shabbatStopHe: "מנאנג (3,540 מ׳)",
    hardestPartEn: "Long pre-dawn Thorong La pass crossing (5,416 m) & cold descent",
    hardestPartHe: "יום החצייה הארוך של ת׳ורונג לה (5,416 מ׳) בירידה תלולה",
    gainEn:
      "Unmatched landscape diversity from subtropical rice terraces to Tibetan-influenced Manang.",
    gainHe:
      "גיוון נופי אדיר — מטרסות אורז ירוקות ועד תרבות טיבטית גבוהה במנאנג.",
    giveUpEn:
      "Road dust on lower sections and a demanding 1,600 m descent to Muktinath.",
    giveUpHe:
      "קטעי דרך עפר בחלקים הנמוכים וירידה תלולה של 1,600 מ׳ למוקטינאת.",
    bestForEn: ["Experienced hikers", "Pass crossers", "Culture lovers", "2+ weeks"],
    bestForHe: ["מיטיבי לכת", "חובבי פאסים", "תרבות ונוף", "שבועיים+"],
    whyFitsEn: [
      "Gradual overland ascent with a crucial rest day in Manang (3,540 m).",
      "No Lukla flight dependency; jeep connections on both sides.",
      "Celebrated bakery & cinema rooms in Manang for Shabbat rest.",
    ],
    whyFitsHe: [
      "עלייה הדרגתית מהכביש עם יום התאקלמות חיוני במנאנג (3,540 מ׳).",
      "ללא תלות בטיסות לוקלה; גישת ג׳יפים משני הצדדים.",
      "מאפיות וחדרי אירוח חמימים במנאנג לעצירת שבת.",
    ],
    whatHardEn: [
      "Pass day starts ~04:30 AM at −12°C and descends 1,600 m to Muktinath.",
      "Winter snow (Dec–Feb) frequently closes Thorong La.",
      "Requires 14–16 days minimum — tough for tight schedules.",
    ],
    whatHardHe: [
      "יום הפאס מתחיל ב-04:30 בבוקר בקור של ~12°C- ויורד 1,600 מ׳.",
      "שלגי חורף (דצמ׳–פבר׳) סוגרים לעיתים את המעבר.",
      "דורש לפחות 14–16 ימים — פחות מתאים ללו״ז צפוף.",
    ],
    mitigationEn:
      "Alternative side treks (Ice Lake / Tilicho option) and strict morning cutoff rule at High Camp.",
    mitigationHe:
      "מסלולי התאקלמות ייעודיים במנאנג וכלל שעת גג קשיח לחצייה.",
    altitudeCurveMeters: [1400, 1750, 2670, 3300, 3540, 3540, 4050, 4850, 5416, 3800, 2720, 1400],
    monthHeatmap: ["cold", "cold", "good", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "cold"],
    bestMonthsEn: "Oct–Nov & late Mar–May",
    bestMonthsHe: "אוק׳–נוב׳ וסוף מרץ–מאי",
    sampleDepartureDateEn: "24 Oct 2027",
    sampleDepartureDateHe: "24 באוק׳ 2027",
    sampleSeatsLeft: 0,
    sampleSeatsTotal: 12,
    hasFlights: false,
    supportsHebrewGuide: true,
    supportsShabbatStop: true,
    supportsPrivateRoom: true,
  },
  {
    slug: "gokyo-lakes",
    region: "everest",
    regionEn: "Everest · Gokyo",
    regionHe: "אוורסט · גוקיו",
    titleEn: "Gokyo Lakes & Gokyo Ri",
    titleHe: "אגמי גוקיו וגוקיו רי",
    taglineEn:
      "Turquoise glacial lakes and arguably a wider Everest panorama than Base Camp — with half the crowds.",
    taglineHe:
      "אגמים טורקיז קרחוניים ותצפית רחבה אל האוורסט עם מחצית מכמות המטיילים.",
    photoKey: "alpineLake",
    durationDays: 12,
    maxAltitudeMeters: 5357,
    maxAltitudeLabelEn: "5,357 m Gokyo Ri",
    maxAltitudeLabelHe: "5,357 מ׳ גוקיו רי",
    sleepMaxMeters: 4790,
    difficultyLevel: 4,
    difficultyEn: "Strenuous",
    difficultyHe: "מאתגר מאוד",
    priceUsd: 1740,
    depositUsd: 348,
    suggestedTipUsd: 140,
    accessModeEn: "12 days · Lukla flight (35 min)",
    accessModeHe: "12 ימים · טיסה ללוקלה",
    walkingHoursEn: "5–7 hrs / day",
    walkingHoursHe: "5–7 שעות/יום",
    flightDelayRisk: "high",
    flightDelayEn: "High · Lukla Twin Otter flights (buffer day recommended)",
    flightDelayHe: "גבוה · טיסות לוקלה רגישות למזג אוויר",
    permitsEn: "Sagarmatha NP + Khumbu Municipality",
    permitsHe: "שמורת סאגארמאטה + היתר חומבו",
    teahouseComfortEn: "Cozy stone lodges beside 3rd Lake (4,790 m); lower sleeping alt than EBC",
    teahouseComfortHe: "בתי תה מול האגם השלישי (4,790 מ׳); לינה נמוכה מ-EBC",
    crowdLevel: "low",
    crowdPct: 36,
    crowdNoteEn: "Significantly quieter than the main Everest Base Camp highway",
    crowdNoteHe: "שקט משמעותית מהציר הראשי למחנה הבסיס",
    kosherFit: "strong",
    kosherFitEn: "Strong fit · Namche Bazaar Shabbat stop + veg lodges at Gokyo",
    kosherFitHe: "התאמה חזקה · עצירת שבת בנאמצ׳ה + אוכל צמחוני בגוקיו",
    shabbatStopEn: "Namche Bazaar (3,440 m)",
    shabbatStopHe: "נאמצ׳ה באזאר (3,440 מ׳)",
    hardestPartEn: "Steep Gokyo Ri ascent at 5,357 m & Lukla flight buffer",
    hardestPartHe: "הטיפוס התלול לגוקיו רי (5,357 מ׳) וטיסות לוקלה",
    gainEn:
      "Views of four 8,000 m peaks at once plus turquoise lakes without EBC traffic.",
    gainHe:
      "מבט לארבע פסגות 8,000 מ׳ בבת אחת מעל אגמי טורקיז שקטים.",
    giveUpEn:
      "You skip the Everest Base Camp rock monument unless combining Cho La pass.",
    giveUpHe:
      "אינו עובר בשלט מחנה הבסיס של האוורסט (אלא אם מוסיפים את מעבר צ׳ו לה).",
    bestForEn: ["Photographers", "Quiet Khumbu", "Second-time Nepal", "Solo travellers"],
    bestForHe: ["צלמים", "חומבו שקט", "פעם שנייה בנפאל", "סולו"],
    whyFitsEn: [
      "Sleeps at 4,790 m (nearly 400 m lower than EBC's Gorak Shep).",
      "12 days fits a two-week holiday with Lukla buffer.",
      "Unforgettable Ngozumpa glacier and 4× 8,000 m skyline.",
    ],
    whyFitsHe: [
      "לינה מקסימלית בגובה 4,790 מ׳ — כמעט 400 מ׳ נמוך יותר מגוראק שפ.",
      "12 ימים משתלבים בנוחות בחופשה של שבועיים כולל יום גיבוי.",
      "מראות בלתי נשכחים של קרחון נגוזומפה וארבע פסגות 8,000 מ׳.",
    ],
    whatHardEn: [
      "Steep, breathless 2.5-hr dawn climb up Gokyo Ri.",
      "Lukla weather variability.",
      "Very cold evenings beside the frozen lake.",
    ],
    whatHardHe: [
      "טיפוס תלול של כשעתיים וחצי בשעות הבוקר לפסגת גוקיו רי.",
      "אי-ודאות מזג אוויר בטיסות לוקלה.",
      "קור לילי עז ליד האגם בגובה 4,790 מ׳.",
    ],
    mitigationEn:
      "Two rest nights in Namche & Dole/Machhermo for steady acclimatisation.",
    mitigationHe:
      "שני לילות מנוחה בנאמצ׳ה ובדולה/מאצ׳רמו להתאקלמות הדרגתית.",
    altitudeCurveMeters: [1400, 2860, 3440, 3440, 4110, 4470, 4790, 5357, 4470, 3440, 2860, 1400],
    monthHeatmap: ["cold", "cold", "peak", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "cold"],
    bestMonthsEn: "Oct–Nov & Mar–May",
    bestMonthsHe: "אוק׳–נוב׳ ומרץ–מאי",
    sampleDepartureDateEn: "21 Oct 2027",
    sampleDepartureDateHe: "21 באוק׳ 2027",
    sampleSeatsLeft: 10,
    sampleSeatsTotal: 12,
    hasFlights: true,
    supportsHebrewGuide: true,
    supportsShabbatStop: true,
    supportsPrivateRoom: true,
  },
  {
    slug: "mardi-himal-ridge",
    region: "annapurna",
    regionEn: "Annapurna · Ridge",
    regionHe: "אנפורנה · רכס מרדי",
    titleEn: "Mardi Himal Ridge",
    titleHe: "רכס מרדי הימאל",
    taglineEn:
      "High ridge walking directly below Machapuchare with misty forests and intimate teahouses.",
    taglineHe:
      "הליכה על קו רכס גבוה למרגלות מאצ׳פוצ׳רה ביערות עננים ובקתות אינטימיות.",
    photoKey: "mountainRidgeHike",
    durationDays: 7,
    maxAltitudeMeters: 4500,
    maxAltitudeLabelEn: "4,500 m Upper Viewpoint",
    maxAltitudeLabelHe: "4,500 מ׳ נקודת התצפית העליונה",
    sleepMaxMeters: 3580,
    difficultyLevel: 3,
    difficultyEn: "Challenging",
    difficultyHe: "מאתגר",
    priceUsd: 790,
    depositUsd: 158,
    suggestedTipUsd: 80,
    accessModeEn: "7 days · Pokhara jeep transfer",
    accessModeHe: "7 ימים · ג׳יפ מפוקהרה",
    walkingHoursEn: "4.5–6 hrs / day",
    walkingHoursHe: "4.5–6 שעות/יום",
    flightDelayRisk: "low",
    flightDelayEn: "Low · 1-hr jeep from Pokhara",
    flightDelayHe: "נמוך · נסיעה של שעה מפוקהרה",
    permitsEn: "ACAP + e-TIMS (included)",
    permitsHe: "ACAP + e-TIMS (כלול)",
    teahouseComfortEn: "Simple ridge teahouses at High Camp (3,580 m); warm Pokhara return",
    teahouseComfortHe: "בתי תה פשוטים בהיי קמפ (3,580 מ׳); חזרה נוחה לפוקהרה",
    crowdLevel: "low",
    crowdPct: 38,
    crowdNoteEn: "Quieter than ABC; single ridge trail with dramatic drop-offs",
    crowdNoteHe: "שקט משמעותית מ-ABC; שביל רכס יחיד ומרשים",
    kosherFit: "good",
    kosherFitEn: "Good fit · Short 7-day loop returns easily to Pokhara",
    kosherFitHe: "התאמה טובה · מסלול קצר בן 7 ימים עם חזרה קלה לפוקהרה",
    shabbatStopEn: "Pokhara or Forest Camp",
    shabbatStopHe: "פוקהרה או פורסט קמפ",
    hardestPartEn: "Steep continuous ridge climb from Forest Camp to High Camp",
    hardestPartHe: "עלייה רציפה ותלולה מפורסט קמפ להיי קמפ",
    gainEn:
      "Closest possible view of Machapuchare (Fishtail) in just 7 days without flights.",
    gainHe:
      "המבט הקרוב ביותר לפסגת מאצ׳פוצ׳רה בתוך שבוע אחד בלבד וללא טיסות.",
    giveUpEn:
      "Simple lodges above 3,000 m and steep ridge ascent.",
    giveUpHe:
      "תנאי לינה בסיסיים מעל 3,000 מ׳ ועלייה תלולה יחסית.",
    bestForEn: ["Short PTO", "Post-army", "Photographers", "No flights"],
    bestForHe: ["שבוע חופש", "משוחררים", "צלמים", "ללא טיסות"],
    whyFitsEn: [
      "Reaches 4,500 m viewpoints while sleeping at 3,580 m.",
      "Under $800 all-in from Pokhara.",
      "Zero mountain flights needed.",
    ],
    whyFitsHe: [
      "מגיע לתצפית בגובה 4,500 מ׳ עם לינה בגובה 3,580 מ׳.",
      "מתחת ל-$800 כולל הכל מפוקהרה.",
      "ללא תלות בטיסות הרים.",
    ],
    whatHardEn: [
      "Steep forest & ridge stairs gain elevation quickly over days 2–4.",
      "Limited lodge capacity at High Camp in peak October.",
      "Chilly pre-dawn ridge wind.",
    ],
    whatHardHe: [
      "מדרגות וטיפוס מהיר ביער בין ימים 2–4.",
      "קיבולת בקתות מוגבלת בהיי קמפ בשיא אוקטובר.",
      "רוח קרה ברכס לפני הזריחה.",
    ],
    mitigationEn:
      "Flexible 7–8 day pacing with rest afternoon at Badal Danda (3,210 m).",
    mitigationHe:
      "אפשרות ללילה נינוח בבאדאל דאנדה (3,210 מ׳) לוויסות הקצב.",
    altitudeCurveMeters: [1400, 2100, 2550, 3580, 4500, 2000, 1400],
    monthHeatmap: ["good", "good", "peak", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "good"],
    bestMonthsEn: "Mar–May & Sep–Dec",
    bestMonthsHe: "מרץ–מאי וספט׳–דצמ׳",
    sampleDepartureDateEn: "14 Oct 2027",
    sampleDepartureDateHe: "14 באוק׳ 2027",
    sampleSeatsLeft: 5,
    sampleSeatsTotal: 10,
    hasFlights: false,
    supportsHebrewGuide: true,
    supportsShabbatStop: false,
    supportsPrivateRoom: false,
  },
  {
    slug: "manaslu-circuit",
    region: "manaslu",
    regionEn: "Manaslu · Restricted",
    regionHe: "מנסאלו · אזור מוגבל",
    titleEn: "Manaslu Circuit",
    titleHe: "סובב מנסאלו (Larkya La)",
    taglineEn:
      "Wild Tibetan-border valley crossing 5,106 m Larkya La — requires 2+ trekkers & licensed guide.",
    taglineHe:
      "עמק פראי סמוך לגבול הטיבטי עם חציית לארקיה לה (5,106 מ׳) — מחייב מדריך ו-2+ מטיילים.",
    photoKey: "snowPeaksDramatic",
    durationDays: 14,
    maxAltitudeMeters: 5106,
    maxAltitudeLabelEn: "5,106 m Larkya La Pass",
    maxAltitudeLabelHe: "5,106 מ׳ מעבר לארקיה לה",
    sleepMaxMeters: 4460,
    difficultyLevel: 5,
    difficultyEn: "Expedition",
    difficultyHe: "קשה מאוד",
    priceUsd: 1680,
    depositUsd: 336,
    suggestedTipUsd: 145,
    accessModeEn: "14 days · overland jeep from KTM (8–9 hrs)",
    accessModeHe: "14 ימים · ג׳יפ מקטמנדו (8–9 שעות)",
    walkingHoursEn: "6–8 hrs / day",
    walkingHoursHe: "6–8 שעות/יום",
    flightDelayRisk: "low",
    flightDelayEn: "Low · Overland jeep via Arughat / Machha Khola",
    flightDelayHe: "נמוך · גישה יבשתית בלבד",
    permitsEn: "Manaslu RAP + MCAP + ACAP (2+ trekkers required by Nepal law)",
    permitsHe: "היתר אזור מוגבל RAP + MCAP + ACAP (חובה זוג ומעלה לפי החוק)",
    teahouseComfortEn: "Remote stone teahouses; basic facilities above Samagaon",
    teahouseComfortHe: "בתי תה מרוחקים; תנאים בסיסיים מעל סמגאון",
    crowdLevel: "low",
    crowdPct: 24,
    crowdNoteEn: "Wild & quiet; restricted permit keeps group numbers low",
    crowdNoteHe: "פראי ושקט; ההיתר המוגבל שומר על קבוצות קטנות",
    kosherFit: "moderate",
    kosherFitEn: "Moderate · Samagaon (3,530 m) rest stop + carry sealed dry food",
    kosherFitHe: "בינונית · מנוחה בסמגאון (3,530 מ׳) + ציוד מזון יבש מראש",
    shabbatStopEn: "Samagaon (3,530 m)",
    shabbatStopHe: "סמגאון (3,530 מ׳)",
    hardestPartEn: "Long remote jeep road, restricted permit rules & 5,106 m pass",
    hardestPartHe: "נסיעה ארוכה, דרישת היתר מיוחד ומעבר 5,106 מ׳",
    gainEn:
      "Untamed Himalayan wilderness with authentic Nubri culture and far fewer trekkers.",
    gainHe:
      "טבע הימאלי פראי, תרבות נוברי אותנטית ומעט מאוד מטיילים.",
    giveUpEn:
      "Basic lodges, long jeep transfer, and Nepal law requiring at least 2 trekkers for the RAP.",
    giveUpHe:
      "בתי תה פשוטים, נסיעת ג׳יפ ארוכה ודרישת מינימום 2 מטיילים להיתר RAP.",
    bestForEn: ["Seasoned hikers", "Off-beat trails", "Small groups"],
    bestForHe: ["מנוסים", "שבילים שקטים", "קבוצות קטנות"],
    whyFitsEn: [
      "No Lukla flights — pure overland mountain adventure.",
      "Unspoiled villages and dramatic glacier pass at 5,106 m.",
      "Ideal second trek after ABC or EBC.",
    ],
    whyFitsHe: [
      "ללא טיסות לוקלה — הרפתקה הררית יבשתית.",
      "כפרים אותנטיים ומעבר קרחונים בגובה 5,106 מ׳.",
      "המשך טבעי מצוין לאחר ABC או EBC.",
    ],
    whatHardEn: [
      "Restricted Area Permit (RAP) legally requires 2+ foreign trekkers + licensed guide.",
      "Rough 8–9 hr mountain road from Kathmandu.",
      "Long pass day across Larkya La (5,106 m) in sub-zero dawn.",
    ],
    whatHardHe: [
      "היתר RAP מחייב לפי החוק הנפאלי לפחות 2 מטיילים ומדריך מורשה.",
      "נסיעה ארוכה ומאתגרת מקטמנדו (8–9 שעות).",
      "יום חצייה ארוך בלארקיה לה בקור של תת-אפס.",
    ],
    mitigationEn:
      "We pair solo travellers into small groups to satisfy the 2-person RAP rule.",
    mitigationHe:
      "חיבור מטיילי סולו לקבוצה קטנה לצורך עמידה בחוק 2 מטיילים להיתר.",
    altitudeCurveMeters: [1400, 930, 1860, 2660, 3530, 3530, 3860, 4460, 5106, 3590, 2300, 1400],
    monthHeatmap: ["avoid", "cold", "good", "peak", "good", "avoid", "avoid", "avoid", "good", "peak", "peak", "cold"],
    bestMonthsEn: "Sep–Nov & Mar–May",
    bestMonthsHe: "ספט׳–נוב׳ ומרץ–מאי",
    sampleDepartureDateEn: "17 Oct 2027",
    sampleDepartureDateHe: "17 באוק׳ 2027",
    sampleSeatsLeft: 4,
    sampleSeatsTotal: 8,
    hasFlights: false,
    supportsHebrewGuide: false,
    supportsShabbatStop: true,
    supportsPrivateRoom: false,
  },
];

export function getTrekImageUrl(trek: CuratedTrek, width = 900): string {
  return photoUrl(trek.photoKey, width);
}

export interface SampleDepartureRow {
  id: string;
  trekSlug: string;
  regionEn: string;
  regionHe: string;
  titleEn: string;
  titleHe: string;
  dayShortEn: string;
  dayShortHe: string;
  dayNum: string;
  monthIndex: number; // 0=Jan .. 11=Dec
  monthYearEn: string;
  monthYearHe: string;
  durationDays: number;
  maxAltitudeMeters: number;
  difficultyEn: string;
  difficultyHe: string;
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  style: "mixed" | "hebrew" | "gentle" | "women-only";
  status: "guaranteed" | "needs-more" | "full";
  statusLabelEn: string;
  statusLabelHe: string;
  guideName: string;
  guideLangEn: string;
  guideLangHe: string;
  guidePortrait: "pemba" | "ang" | "ram" | "sita" | "bikash";
  mixTagsEn: string[];
  mixTagsHe: string[];
  bookedCount: number;
  holdCount: number;
  totalSeats: number;
  priceUsd: number;
  roomShareOpen: boolean;
  isLiveRecord: boolean;
}

export const SAMPLE_DEPARTURES: SampleDepartureRow[] = [
  {
    id: "dep-oct-12-ebc",
    trekSlug: "everest-base-camp",
    regionEn: "Everest · Khumbu",
    regionHe: "אוורסט · חומבו",
    titleEn: "Everest Base Camp Classic",
    titleHe: "מחנה הבסיס של האוורסט קלאסי",
    dayShortEn: "Tue",
    dayShortHe: "שלישי",
    dayNum: "12",
    monthIndex: 9,
    monthYearEn: "Oct 2027",
    monthYearHe: "אוק׳ 2027",
    durationDays: 14,
    maxAltitudeMeters: 5364,
    difficultyEn: "Strenuous",
    difficultyHe: "מאתגר מאוד",
    difficultyLevel: 4,
    style: "mixed",
    status: "guaranteed",
    statusLabelEn: "Guaranteed",
    statusLabelHe: "יציאה מובטחת",
    guideName: "Pemba S.",
    guideLangEn: "EN / HE basics",
    guideLangHe: "אנגלית / עברית בסיסית",
    guidePortrait: "pemba",
    mixTagsEn: ["Ages 24–41", "4 solo", "2 couples", "IL · UK · DE · CA"],
    mixTagsHe: ["גילאי 24–41", "4 סולו", "2 זוגות", "IL · UK · DE · CA"],
    bookedCount: 7,
    holdCount: 1,
    totalSeats: 12,
    priceUsd: 1890,
    roomShareOpen: true,
    isLiveRecord: false,
  },
  {
    id: "dep-oct-16-abc",
    trekSlug: "annapurna-base-camp",
    regionEn: "Annapurna",
    regionHe: "אנפורנה",
    titleEn: "Annapurna Base Camp · Sukkot Group",
    titleHe: "מחנה הבסיס אנפורנה · קבוצת סוכות",
    dayShortEn: "Sat",
    dayShortHe: "שבת",
    dayNum: "16",
    monthIndex: 9,
    monthYearEn: "Oct 2027",
    monthYearHe: "אוק׳ 2027",
    durationDays: 10,
    maxAltitudeMeters: 4130,
    difficultyEn: "Moderate",
    difficultyHe: "בינוני",
    difficultyLevel: 2,
    style: "hebrew",
    status: "needs-more",
    statusLabelEn: "Needs 1 more to run",
    statusLabelHe: "חסר מטייל 1 להבטחה",
    guideName: "Ang D.",
    guideLangEn: "Fluent Hebrew & EN",
    guideLangHe: "עברית שוטפת ואנגלית",
    guidePortrait: "ang",
    mixTagsEn: ["Ages 22–26", "3 friends", "IL · עברית", "Hebrew briefing"],
    mixTagsHe: ["גילאי 22–26", "3 חברים", "ישראל · עברית", "תדריך בעברית"],
    bookedCount: 3,
    holdCount: 0,
    totalSeats: 12,
    priceUsd: 1140,
    roomShareOpen: true,
    isLiveRecord: false,
  },
  {
    id: "dep-oct-18-langtang",
    trekSlug: "langtang-valley",
    regionEn: "Langtang",
    regionHe: "לנגטנג",
    titleEn: "Langtang Valley & Kyanjin Ri",
    titleHe: "עמק לנגטנג וקינג׳ין רי",
    dayShortEn: "Mon",
    dayShortHe: "שני",
    dayNum: "18",
    monthIndex: 9,
    monthYearEn: "Oct 2027",
    monthYearHe: "אוק׳ 2027",
    durationDays: 8,
    maxAltitudeMeters: 4773,
    difficultyEn: "Challenging",
    difficultyHe: "מאתגר",
    difficultyLevel: 3,
    style: "gentle",
    status: "guaranteed",
    statusLabelEn: "Guaranteed",
    statusLabelHe: "יציאה מובטחת",
    guideName: "Ram T.",
    guideLangEn: "English · 50+ pace",
    guideLangHe: "אנגלית · קצב 50+",
    guidePortrait: "ram",
    mixTagsEn: ["Ages 48–63", "3 couples", "UK · AU · US", "Gentle pace"],
    mixTagsHe: ["גילאי 48–63", "3 זוגות", "UK · AU · US", "קצב מתון"],
    bookedCount: 6,
    holdCount: 0,
    totalSeats: 12,
    priceUsd: 860,
    roomShareOpen: false,
    isLiveRecord: false,
  },
  {
    id: "dep-oct-21-gokyo",
    trekSlug: "gokyo-lakes",
    regionEn: "Everest · Gokyo",
    regionHe: "אוורסט · גוקיו",
    titleEn: "Gokyo Lakes & Gokyo Ri",
    titleHe: "אגמי גוקיו וגוקיו רי",
    dayShortEn: "Thu",
    dayShortHe: "חמישי",
    dayNum: "21",
    monthIndex: 9,
    monthYearEn: "Oct 2027",
    monthYearHe: "אוק׳ 2027",
    durationDays: 12,
    maxAltitudeMeters: 5357,
    difficultyEn: "Strenuous",
    difficultyHe: "מאתגר מאוד",
    difficultyLevel: 4,
    style: "mixed",
    status: "needs-more",
    statusLabelEn: "Needs 2 more",
    statusLabelHe: "חסרים 2 להבטחה",
    guideName: "Sita G.",
    guideLangEn: "English",
    guideLangHe: "אנגלית",
    guidePortrait: "sita",
    mixTagsEn: ["Ages 29–34", "2 solo", "NL · IL", "Room-share open"],
    mixTagsHe: ["גילאי 29–34", "2 סולו", "NL · IL", "שותפות לחדר פתוחה"],
    bookedCount: 2,
    holdCount: 0,
    totalSeats: 12,
    priceUsd: 1740,
    roomShareOpen: true,
    isLiveRecord: false,
  },
  {
    id: "dep-oct-24-circuit",
    trekSlug: "annapurna-circuit",
    regionEn: "Annapurna",
    regionHe: "אנפורנה",
    titleEn: "Annapurna Circuit & Thorong La",
    titleHe: "סובב אנפורנה ות׳ורונג לה",
    dayShortEn: "Sun",
    dayShortHe: "ראשון",
    dayNum: "24",
    monthIndex: 9,
    monthYearEn: "Oct 2027",
    monthYearHe: "אוק׳ 2027",
    durationDays: 15,
    maxAltitudeMeters: 5416,
    difficultyEn: "Strenuous",
    difficultyHe: "מאתגר מאוד",
    difficultyLevel: 4,
    style: "mixed",
    status: "full",
    statusLabelEn: "Full · waitlist 3",
    statusLabelHe: "מלא · רשימת המתנה",
    guideName: "Bikash R.",
    guideLangEn: "English",
    guideLangHe: "אנגלית",
    guidePortrait: "bikash",
    mixTagsEn: ["Ages 26–52", "12 travellers"],
    mixTagsHe: ["גילאי 26–52", "12 מטיילים"],
    bookedCount: 12,
    holdCount: 0,
    totalSeats: 12,
    priceUsd: 1560,
    roomShareOpen: false,
    isLiveRecord: false,
  },
  {
    id: "dep-nov-04-abc",
    trekSlug: "annapurna-base-camp",
    regionEn: "Annapurna",
    regionHe: "אנפורנה",
    titleEn: "Annapurna Base Camp · Autumn Quiet",
    titleHe: "מחנה הבסיס אנפורנה · נובמבר שקט",
    dayShortEn: "Thu",
    dayShortHe: "חמישי",
    dayNum: "04",
    monthIndex: 10,
    monthYearEn: "Nov 2027",
    monthYearHe: "נוב׳ 2027",
    durationDays: 10,
    maxAltitudeMeters: 4130,
    difficultyEn: "Moderate",
    difficultyHe: "בינוני",
    difficultyLevel: 2,
    style: "mixed",
    status: "guaranteed",
    statusLabelEn: "Guaranteed",
    statusLabelHe: "יציאה מובטחת",
    guideName: "Sita G.",
    guideLangEn: "English",
    guideLangHe: "אנגלית",
    guidePortrait: "sita",
    mixTagsEn: ["Ages 31–45", "5 booked", "Room-share open"],
    mixTagsHe: ["גילאי 31–45", "5 רשומים", "שותפות לחדר פתוחה"],
    bookedCount: 5,
    holdCount: 1,
    totalSeats: 12,
    priceUsd: 1140,
    roomShareOpen: true,
    isLiveRecord: false,
  },
  {
    id: "dep-sep-20-langtang",
    trekSlug: "langtang-valley",
    regionEn: "Langtang",
    regionHe: "לנגטנג",
    titleEn: "Langtang Post-Monsoon Ridge",
    titleHe: "לנגטנג אחרי המונסון",
    dayShortEn: "Mon",
    dayShortHe: "שני",
    dayNum: "20",
    monthIndex: 8,
    monthYearEn: "Sep 2027",
    monthYearHe: "ספט׳ 2027",
    durationDays: 8,
    maxAltitudeMeters: 4773,
    difficultyEn: "Challenging",
    difficultyHe: "מאתגר",
    difficultyLevel: 3,
    style: "hebrew",
    status: "needs-more",
    statusLabelEn: "Needs 2 more",
    statusLabelHe: "חסרים 2 להבטחה",
    guideName: "Ang D.",
    guideLangEn: "Hebrew & English",
    guideLangHe: "עברית ואנגלית",
    guidePortrait: "ang",
    mixTagsEn: ["Ages 23–35", "2 solo", "IL"],
    mixTagsHe: ["גילאי 23–35", "2 סולו", "ישראל"],
    bookedCount: 2,
    holdCount: 0,
    totalSeats: 12,
    priceUsd: 860,
    roomShareOpen: true,
    isLiveRecord: false,
  },
];

export interface PackingItem {
  id: string;
  category:
    | "clothing"
    | "footwear"
    | "sleeping"
    | "gear"
    | "electronics"
    | "toiletries"
    | "documents";
  nameEn: string;
  nameHe: string;
  noteEn: string;
  noteHe: string;
  qtyEn: string;
  qtyHe: string;
  weightGrams: number;
  location: "duffel" | "daypack" | "worn";
  rentable: boolean;
  rentRatePerDayUsd?: number;
  rentEstTotalUsd?: number;
  buyEstUsd?: number;
  includedFree?: boolean;
  defaultChecked: boolean;
  defaultRent?: boolean;
  seasons?: Array<"autumn" | "spring" | "winter" | "monsoon">;
}

export const PACKING_ITEMS: PackingItem[] = [
  // 1. Clothing & Layering
  {
    id: "merino-tops",
    category: "clothing",
    nameEn: "Merino wool base layer tops (200 gsm)",
    nameHe: "חולצות בסיס מצמר מרינו (200 גרם)",
    noteEn: "Long sleeve · odour-resistant",
    noteHe: "שרוול ארוך · דוחה ריחות",
    qtyEn: "×3",
    qtyHe: "×3",
    weightGrams: 600,
    location: "duffel",
    rentable: false,
    defaultChecked: true,
  },
  {
    id: "thermal-leggings",
    category: "clothing",
    nameEn: "Thermal base leggings (merino / synthetic)",
    nameHe: "מכנסיים תרמיים (מרינו / סינתטי)",
    noteEn: "1 trail pair + 1 clean sleep pair",
    noteHe: "זוג להליכה + זוג נקי לשינה",
    qtyEn: "×2",
    qtyHe: "×2",
    weightGrams: 360,
    location: "duffel",
    rentable: false,
    defaultChecked: true,
  },
  {
    id: "grid-fleece",
    category: "clothing",
    nameEn: "Mid-layer grid fleece / hoodie",
    nameHe: "פליז שכבת ביניים",
    noteEn: "Active warmth above 3,000 m",
    noteHe: "חימום בהליכה מעל 3,000 מ׳",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 340,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 1.5,
    rentEstTotalUsd: 21,
    defaultChecked: true,
  },
  {
    id: "puffer-vest",
    category: "clothing",
    nameEn: "Synthetic insulated puffer jacket / vest",
    nameHe: "מעיל פוך קל / וסט מבודד",
    noteEn: "Packs small for breezy ridges",
    noteHe: "נדחס בקלות לרכסים עם רוח",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 420,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 2,
    rentEstTotalUsd: 28,
    defaultChecked: true,
  },
  {
    id: "down-jacket",
    category: "clothing",
    nameEn: "Heavy down jacket (−15°C rated, 800-fill)",
    nameHe: "מעיל פוך חם (−15°C, מילוי 800)",
    noteEn: "Essential at Lobuche, Gorak Shep & high passes",
    noteHe: "חיוני בלובוצ׳ה, גוראק שפ ובפאסים גבוהים",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 850,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 3,
    rentEstTotalUsd: 42,
    defaultChecked: false,
    defaultRent: true,
  },
  {
    id: "hardshell",
    category: "clothing",
    nameEn: "Waterproof breathable hardshell jacket",
    nameHe: "מעיל גשם ורוח נושם (Hardshell)",
    noteEn: "Wind-block & afternoon squall cover (extra key in Monsoon)",
    noteHe: "הגנה מרוח וגשם פתאומי (חיוני במונסון)",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 410,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 2.5,
    rentEstTotalUsd: 35,
    defaultChecked: true,
  },
  {
    id: "trek-trousers",
    category: "clothing",
    nameEn: "Softshell trekking trousers",
    nameHe: "מכנסי טיולים סופטשל",
    noteEn: "Quick-dry stretch · zero cotton",
    noteHe: "ייבוש מהיר · ללא כותנה",
    qtyEn: "×2",
    qtyHe: "×2",
    weightGrams: 580,
    location: "duffel",
    rentable: false,
    buyEstUsd: 22,
    defaultChecked: false,
  },
  {
    id: "beanie-gloves",
    category: "clothing",
    nameEn: "Warm beanie, neck buff & insulated gloves",
    nameHe: "כובע צמר, באף לצוואר וכפפות מבודדות",
    noteEn: "Add thin liner gloves for camera use",
    noteHe: "כדאי לשלב כפפות פנימיות דקות לצילום",
    qtyEn: "×1 set",
    qtyHe: "סט 1",
    weightGrams: 240,
    location: "duffel",
    rentable: false,
    buyEstUsd: 18,
    defaultChecked: false,
  },

  // 2. Footwear
  {
    id: "trek-boots",
    category: "footwear",
    nameEn: "Mid-cut waterproof trekking boots (broken in)",
    nameHe: "נעלי הרים אטומות למים (משופשפות מראש)",
    noteEn: "Don't rent stiff boots — bring your own worn-in pair",
    noteHe: "מומלץ להביא נעליים שכבר צעדתם איתן מהבית",
    qtyEn: "×1 pr",
    qtyHe: "זוג 1",
    weightGrams: 1100,
    location: "worn",
    rentable: true,
    rentRatePerDayUsd: 3,
    rentEstTotalUsd: 42,
    defaultChecked: true,
  },
  {
    id: "merino-socks",
    category: "footwear",
    nameEn: "Cushioned merino hiking socks",
    nameHe: "גרבי הליכה מרינו מרופדים",
    noteEn: "3 trail pairs + 1 warm sleep pair",
    noteHe: "3 זוגות להליכה + זוג עבה לשינה",
    qtyEn: "×4 pr",
    qtyHe: "4 זוגות",
    weightGrams: 320,
    location: "duffel",
    rentable: false,
    defaultChecked: true,
  },
  {
    id: "camp-shoes",
    category: "footwear",
    nameEn: "Camp shoes / insulated down booties",
    nameHe: "נעלי ערב / נעלי פוך לבקתה",
    noteEn: "Huge relief in teahouse dining halls",
    noteHe: "הקלה גדולה בסוף יום ההליכה בבתי התה",
    qtyEn: "×1 pr",
    qtyHe: "זוג 1",
    weightGrams: 380,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 1,
    rentEstTotalUsd: 14,
    defaultChecked: true,
  },
  {
    id: "gaiters",
    category: "footwear",
    nameEn: "Low ankle gaiters",
    nameHe: "קרסוליות (גייטרס)",
    noteEn: "Blocks yak dust, early snow & monsoon mud",
    noteHe: "מונע כניסת אבק, שלג ובוץ מונסון לנעליים",
    qtyEn: "×1 pr",
    qtyHe: "זוג 1",
    weightGrams: 160,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 1,
    rentEstTotalUsd: 14,
    defaultChecked: false,
  },

  // 3. Sleeping & Shelter
  {
    id: "sleeping-bag",
    category: "sleeping",
    nameEn: "Four-season down sleeping bag (−15°C comfort)",
    nameHe: "שק שינה פוך 4 עונות (נוחות −15°C)",
    noteEn: "Sanitized & loft-checked in Thamel",
    noteHe: "מחוטא ובדוק נפח בתאמל",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 1450,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 3.5,
    rentEstTotalUsd: 49,
    defaultChecked: false,
    defaultRent: true,
  },
  {
    id: "bag-liner",
    category: "sleeping",
    nameEn: "Silk / microfleece sleeping bag liner",
    nameHe: "פנימית לשק שינה (משי / מיקרו-פליז)",
    noteEn: "Adds ~3°C warmth & extra hygiene",
    noteHe: "מוסיפה ~3°C חום ושומרת על היגיינה",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 160,
    location: "duffel",
    rentable: false,
    buyEstUsd: 12,
    defaultChecked: true,
  },
  {
    id: "pillow-earplugs",
    category: "sleeping",
    nameEn: "Inflatable camp pillow + foam earplugs",
    nameHe: "כרית טיולים מתנפחת + אטמי אוזניים",
    noteEn: "Thin teahouse walls · yak bells at dawn",
    noteHe: "קירות דקים בבתי תה · פעמוני יאק לפנות בוקר",
    qtyEn: "×1 set",
    qtyHe: "סט 1",
    weightGrams: 120,
    location: "duffel",
    rentable: false,
    defaultChecked: false,
  },

  // 4. Gear & Trekking Poles
  {
    id: "duffel-bag",
    category: "gear",
    nameEn: "65–80L waterproof expedition duffel",
    nameHe: "תיק דאפל עמיד למים 65–80 ליטר",
    noteEn: "Provided at Day 1 briefing (returned after trek)",
    noteHe: "מסופק בתדריך יום 1 (מוחזר בסיום הטרק)",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 0,
    location: "duffel",
    rentable: false,
    includedFree: true,
    defaultChecked: true,
  },
  {
    id: "daypack",
    category: "gear",
    nameEn: "Daypack (28–32L) with waterproof rain cover",
    nameHe: "תרמיל יום (28–32 ליטר) כולל כיסוי גשם",
    noteEn: "Carried by you: layers, water & docs",
    noteHe: "נישא על ידכם: שכבות ביגוד, מים ומסמכים",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 950,
    location: "daypack",
    rentable: true,
    rentRatePerDayUsd: 2,
    rentEstTotalUsd: 28,
    defaultChecked: true,
  },
  {
    id: "trek-poles",
    category: "gear",
    nameEn: "Adjustable trekking poles (pair)",
    nameHe: "מקלות הליכה טלסקופיים (זוג)",
    noteEn: "Saves ~25% knee strain on descents",
    noteHe: "מפחית ~25% מעומס הברכיים בירידות",
    qtyEn: "×1 pr",
    qtyHe: "זוג 1",
    weightGrams: 520,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 1.5,
    rentEstTotalUsd: 21,
    defaultChecked: false,
    defaultRent: true,
  },
  {
    id: "water-bottles",
    category: "gear",
    nameEn: "Wide-mouth water bottles (1L, heat-safe)",
    nameHe: "בקבוקי מים רחבים (1 ליטר, עמידים לחום)",
    noteEn: "Doubles as bedtime hot-water bottle",
    noteHe: "משמשים גם כבקבוק חם לשק השינה בלילה",
    qtyEn: "×2",
    qtyHe: "×2",
    weightGrams: 360,
    location: "daypack",
    rentable: false,
    buyEstUsd: 10,
    defaultChecked: true,
  },
  {
    id: "microspikes",
    category: "gear",
    nameEn: "Light microspikes (traction cleats)",
    nameHe: "קרמפונים קלים לנעליים (מיקרו-ספייקס)",
    noteEn: "Essential in Winter / early Spring frosty passes",
    noteHe: "חיוני בחורף ובמעברי הרים קפואים",
    qtyEn: "×1 pr",
    qtyHe: "זוג 1",
    weightGrams: 340,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 1.5,
    rentEstTotalUsd: 21,
    defaultChecked: false,
    defaultRent: true,
  },

  // 5. Electronics & Power
  {
    id: "headlamp",
    category: "electronics",
    nameEn: "Headlamp (300+ lumens) + spare batteries",
    nameHe: "פנס ראש (300+ לומן) + סוללות רזרביות",
    noteEn: "Essential for pre-dawn pass or sunrise starts",
    noteHe: "חובה ליציאות לפנות בוקר אל הפסגות",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 110,
    location: "daypack",
    rentable: true,
    rentRatePerDayUsd: 1,
    rentEstTotalUsd: 14,
    defaultChecked: true,
  },
  {
    id: "power-bank",
    category: "electronics",
    nameEn: "Power bank (20,000 mAh, carry-on only)",
    nameHe: "סוללת גיבוי (20,000 mAh, בתיק יד בלבד)",
    noteEn: "Sleep with it inside your bag to hold charge",
    noteHe: "לישון איתה בתוך שק השינה לשמירת טעינה",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 380,
    location: "daypack",
    rentable: false,
    buyEstUsd: 32,
    defaultChecked: true,
  },
  {
    id: "power-adapter",
    category: "electronics",
    nameEn: "Universal adapter (Type C / D / M) + cables",
    nameHe: "מתאם שקע אוניברסלי + כבלים",
    noteEn: "Teahouse charging costs ~NPR 300–600",
    noteHe: "טעינה בבתי תה עולה כ-300–600 רופי",
    qtyEn: "×1 set",
    qtyHe: "סט 1",
    weightGrams: 190,
    location: "duffel",
    rentable: false,
    buyEstUsd: 8,
    defaultChecked: false,
  },
  {
    id: "phone-maps",
    category: "electronics",
    nameEn: "Phone + offline trail maps + compact camera",
    nameHe: "טלפון + מפות אופליין + מצלמה קומפקטית",
    noteEn: "Download maps before leaving Kathmandu",
    noteHe: "מומלץ להוריד מפות לפני היציאה מקטמנדו",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 420,
    location: "daypack",
    rentable: false,
    defaultChecked: false,
  },
  {
    id: "solar-panel",
    category: "electronics",
    nameEn: "Foldable solar trickle panel (optional)",
    nameHe: "פאנל סולארי מתקפל לתרמיל (אופציונלי)",
    noteEn: "Clips onto daypack for sunny climbs",
    noteHe: "נתלה על התרמיל בימי שמש",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 210,
    location: "duffel",
    rentable: true,
    rentRatePerDayUsd: 1,
    rentEstTotalUsd: 14,
    defaultChecked: false,
  },

  // 6. Toiletries, First-Aid & Meds
  {
    id: "first-aid",
    category: "toiletries",
    nameEn: "Personal blister & first-aid pouch",
    nameHe: "ערכת עזרה ראשונה אישית ופלסטרים ליבלות",
    noteEn: "Leukotape, Compeed, pain relief, antiseptic",
    noteHe: "פלסטרים ליבלות, משככי כאבים, חיטוי",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 240,
    location: "duffel",
    rentable: false,
    defaultChecked: true,
  },
  {
    id: "sunscreen-lip",
    category: "toiletries",
    nameEn: "High-altitude sunscreen SPF 50+ & lip balm",
    nameHe: "קרם הגנה SPF 50+ ושפתון לחות עם הגנה",
    noteEn: "UV radiation spikes fast above 3,500 m",
    noteHe: "קרינת השמש מתגברת משמעותית מעל 3,500 מ׳",
    qtyEn: "×1 set",
    qtyHe: "סט 1",
    weightGrams: 110,
    location: "daypack",
    rentable: false,
    defaultChecked: true,
  },
  {
    id: "water-tabs",
    category: "toiletries",
    nameEn: "Water purification tablets / UV purifier",
    nameHe: "טבליות טיהור מים / מטהר UV",
    noteEn: "Avoids single-use plastic bottles on trail",
    noteHe: "חוסך בקבוקי פלסטיק חד-פעמיים בשביל",
    qtyEn: "×1 pack",
    qtyHe: "חבילה 1",
    weightGrams: 90,
    location: "daypack",
    rentable: false,
    defaultChecked: false,
  },
  {
    id: "toiletries-kit",
    category: "toiletries",
    nameEn: "Biodegradable soap, wipes, TP roll & sanitizer",
    nameHe: "סבון מתכלה, מגבונים, נייר טואלט וג׳ל חיטוי",
    noteEn: "Teahouses rarely supply toilet paper",
    noteHe: "בתי התה אינם מספקים נייר טואלט לרוב",
    qtyEn: "×1 kit",
    qtyHe: "ערכה 1",
    weightGrams: 360,
    location: "duffel",
    rentable: false,
    defaultChecked: false,
  },
  {
    id: "personal-meds",
    category: "toiletries",
    nameEn: "Doctor-consulted altitude / personal meds",
    nameHe: "תרופות אישיות / תרופות גובה בהתייעצות רופא",
    noteEn: "Keep prescriptions in original packaging",
    noteHe: "יש לשמור מרשמים באריזה מקורית",
    qtyEn: "×1 pouch",
    qtyHe: "תיק 1",
    weightGrams: 150,
    location: "daypack",
    rentable: false,
    defaultChecked: false,
  },

  // 7. Documents & Cash
  {
    id: "passport-photos",
    category: "documents",
    nameEn: "Passport + 4 passport photos + visa copy",
    nameHe: "דרכון בתוקף + 4 תמונות פספורט + צילום ויזה",
    noteEn: "Needed for Nepal permits & hotel check-ins",
    noteHe: "נדרש להיתרי טרקים ולבתי מלון",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 80,
    location: "daypack",
    rentable: false,
    defaultChecked: true,
  },
  {
    id: "insurance-pdf",
    category: "documents",
    nameEn: "Printed high-altitude evacuation insurance policy",
    nameHe: "פוליסת ביטוח חילוץ בגובה מודפסת",
    noteEn: "Must explicitly cover heli-evacuation above max trek altitude",
    noteHe: "חובה כיסוי מפורש לחילוץ מסוק מעל גובה השיא",
    qtyEn: "×2 copies",
    qtyHe: "2 עותקים",
    weightGrams: 40,
    location: "daypack",
    rentable: false,
    defaultChecked: true,
  },
  {
    id: "npr-cash",
    category: "documents",
    nameEn: "Nepali Rupees (NPR) in small notes",
    nameHe: "רופי נפאלי (NPR) בשטרות קטנים",
    noteEn: "No working ATMs above Namche / Pokhara trailheads",
    noteHe: "אין כספומטים פעילים מעל נאמצ׳ה / פוקהרה",
    qtyEn: "~NPR 25k",
    qtyHe: "~25 אלף NPR",
    weightGrams: 50,
    location: "daypack",
    rentable: false,
    defaultChecked: false,
  },
  {
    id: "emergency-card",
    category: "documents",
    nameEn: "Emergency contact & blood-type wallet card",
    nameHe: "כרטיס חירום עם פרטי קשר וסוג דם",
    noteEn: "Keep inside top pocket of daypack",
    noteHe: "לשמור בכיס העליון של תרמיל היום",
    qtyEn: "×1",
    qtyHe: "×1",
    weightGrams: 10,
    location: "daypack",
    rentable: false,
    defaultChecked: false,
  },
];

export interface TrackerDayPreview {
  day: number;
  dateLabelEn: string;
  dateLabelHe: string;
  statusEn: string;
  statusHe: string;
  statusTone: "warn" | "ok" | "pend";
  routeTitleEn: string;
  routeTitleHe: string;
  descriptionEn: string;
  descriptionHe: string;
  distanceKm: string;
  doneKm: string;
  ascentLabelEn: string;
  ascentLabelHe: string;
  etaNpt: string;
  sleepAltMeters: number;
  spo2Pct: number;
  llsScore: string;
  checkInTime: string;
  teahouseNameEn: string;
  teahouseNameHe: string;
  lunchStopEn: string;
  lunchStopHe: string;
  heaterNoteEn: string;
  heaterNoteHe: string;
  chargingNoteEn: string;
  chargingNoteHe: string;
  showerNoteEn: string;
  showerNoteHe: string;
  wifiNoteEn: string;
  wifiNoteHe: string;
  weatherTempC: string;
  weatherNightC: string;
  weatherDescEn: string;
  weatherDescHe: string;
  guideQuoteEn: string;
  guideQuoteHe: string;
  mapCoord: { x: number; y: number };
}

export const TRACKER_DAYS_PREVIEW: TrackerDayPreview[] = [
  {
    day: 4,
    dateLabelEn: "14 OCT 2027 · 09:42 NPT",
    dateLabelHe: "14 אוק׳ 2027 · 09:42 NPT",
    statusEn: "Day 4 · Today",
    statusHe: "יום 4 · היום",
    statusTone: "warn",
    routeTitleEn: "Namche Bazaar → Tengboche",
    routeTitleHe: "נאמצ׳ה באזאר ← טנגבוצ׳ה",
    descriptionEn:
      "Leaving the Sherpa capital along a contoured cliff trail above the Dudh Koshi, descending to Phunki Tenga bridge for lunch, then climbing steadily through pine forest to Tengboche Monastery.",
    descriptionHe:
      "יציאה מבירת השרפה לאורך שביל מצוק מעל נהר הדוד קושי, ירידה לארוחת צהריים בפונקי טנגה וטיפוס הדרגתי דרך יער האורנים אל מנזר טנגבוצ׳ה.",
    distanceKm: "9.2 km",
    doneKm: "3.4 km done",
    ascentLabelEn: "+420 m",
    ascentLabelHe: "+420 מ׳",
    etaNpt: "15:30",
    sleepAltMeters: 3860,
    spo2Pct: 92,
    llsScore: "1/12",
    checkInTime: "07:20 NPT",
    teahouseNameEn: "Tengboche Monastery Lodge",
    teahouseNameHe: "לודג׳ מנזר טנגבוצ׳ה",
    lunchStopEn: "Phunki Tenga (3,250 m)",
    lunchStopHe: "פונקי טנגה (3,250 מ׳)",
    heaterNoteEn: "Dining 18–21h (~2°C room)",
    heaterNoteHe: "אח בחדר האוכל 18–21 (~2°C בחדר)",
    chargingNoteEn: "NPR 500 · solar outlet",
    chargingNoteHe: "NPR 500 · שקע סולארי",
    showerNoteEn: "NPR 600 · before 17:00",
    showerNoteHe: "NPR 600 · לפני 17:00",
    wifiNoteEn: "Patchy prepaid card",
    wifiNoteHe: "כרטיס Wi-Fi מקוטע",
    weatherTempC: "8°C",
    weatherNightC: "Clear / −3°C tonight",
    weatherDescEn: "Clear · Wind 14 km/h WNW",
    weatherDescHe: "בהיר · רוח 14 קמ״ש",
    guideQuoteEn:
      "Crisp skies over Kangtega. Keeping a calm, steady pace toward Tengboche.",
    guideQuoteHe:
      "שמיים בהירים מעל קנגטגה. שומרים על קצב רגוע ואחיד לכיוון טנגבוצ׳ה.",
    mapCoord: { x: 329, y: 212 },
  },
  {
    day: 3,
    dateLabelEn: "13 OCT 2027 · 17:45 NPT",
    dateLabelHe: "13 אוק׳ 2027 · 17:45 NPT",
    statusEn: "Day 3 · Rest",
    statusHe: "יום 3 · התאקלמות",
    statusTone: "ok",
    routeTitleEn: "Everest View Loop (Acclimatisation)",
    routeTitleHe: "לולאת תצפית אוורסט (יום התאקלמות)",
    descriptionEn:
      "Acclimatisation morning hike above Namche to Everest View Hotel (3,880 m) and Khumjung village, returning to sleep lower at Namche.",
    descriptionHe:
      "הליכת התאקלמות לתצפית אוורסט (3,880 מ׳) ולכפר חומג׳ונג, וחזרה ללינה נמוכה יותר בנאמצ׳ה.",
    distanceKm: "6.4 km",
    doneKm: "6.4 km done",
    ascentLabelEn: "+440 m (sleep +0 m)",
    ascentLabelHe: "+440 מ׳ (לינה ללא שינוי)",
    etaNpt: "14:15",
    sleepAltMeters: 3440,
    spo2Pct: 94,
    llsScore: "0/12",
    checkInTime: "17:45 NPT",
    teahouseNameEn: "Namche Panorama Lodge",
    teahouseNameHe: "פנורמה לודג׳ נאמצ׳ה",
    lunchStopEn: "Khumjung (3,780 m)",
    lunchStopHe: "חומג׳ונג (3,780 מ׳)",
    heaterNoteEn: "Dining stove 17–21h",
    heaterNoteHe: "תנור בחדר אוכל 17–21",
    chargingNoteEn: "NPR 300 · wall socket",
    chargingNoteHe: "NPR 300 · שקע בקיר",
    showerNoteEn: "Gas hot shower included",
    showerNoteHe: "מקלחת חמה (גז) זמינה",
    wifiNoteEn: "Ncell 4G / lodge Wi-Fi",
    wifiNoteHe: "קליטת 4G / Wi-Fi טוב",
    weatherTempC: "11°C",
    weatherNightC: "Clear / +1°C tonight",
    weatherDescEn: "Sunny morning · light valley clouds",
    weatherDescHe: "בוקר שמשי · עננות קלה אחה״צ",
    guideQuoteEn:
      "First clear view of Everest & Ama Dablam. Everyone hydrated well and rested.",
    guideQuoteHe:
      "תצפית ראשונה וברורה של האוורסט ואמה דבלאם. כולם שתו היטב ונחו.",
    mapCoord: { x: 278, y: 210 },
  },
  {
    day: 2,
    dateLabelEn: "12 OCT 2027 · 18:10 NPT",
    dateLabelHe: "12 אוק׳ 2027 · 18:10 NPT",
    statusEn: "Day 2 · Completed",
    statusHe: "יום 2 · הושלם",
    statusTone: "pend",
    routeTitleEn: "Phakding → Namche Bazaar",
    routeTitleHe: "פאקדינג ← נאמצ׳ה באזאר",
    descriptionEn:
      "Suspension bridges along the Dudh Koshi, Sagarmatha National Park permit gate at Monjo, and the steady climb up Namche Hill.",
    descriptionHe:
      "גשרים תלויים מעל הדוד קושי, בדיקת היתרים בשער מונג׳ו ועלייה איטית לנאמצ׳ה.",
    distanceKm: "10.8 km",
    doneKm: "10.8 km done",
    ascentLabelEn: "+830 m",
    ascentLabelHe: "+830 מ׳",
    etaNpt: "16:20",
    sleepAltMeters: 3440,
    spo2Pct: 95,
    llsScore: "0/12",
    checkInTime: "18:10 NPT",
    teahouseNameEn: "Namche Panorama Lodge",
    teahouseNameHe: "פנורמה לודג׳ נאמצ׳ה",
    lunchStopEn: "Jorsalle (2,740 m)",
    lunchStopHe: "ג׳ורסלה (2,740 מ׳)",
    heaterNoteEn: "Dining stove 17–21h",
    heaterNoteHe: "תנור בחדר אוכל 17–21",
    chargingNoteEn: "NPR 300 · wall socket",
    chargingNoteHe: "NPR 300 · שקע בקיר",
    showerNoteEn: "NPR 500 · gas hot shower",
    showerNoteHe: "NPR 500 · מקלחת גז חמה",
    wifiNoteEn: "Good mobile signal in town",
    wifiNoteHe: "קליטה סלולרית טובה בעיירה",
    weatherTempC: "12°C",
    weatherNightC: "Clear / +2°C tonight",
    weatherDescEn: "Breezy on bridges · clear dusk",
    weatherDescHe: "רוח נעימה בגשרים · ערב בהיר",
    guideQuoteEn:
      "Slow steady steps up the Hillary bridge climb. All 6 arrived smiling.",
    guideQuoteHe:
      "עלייה איטית ויציבה אחרי גשר הילארי. כל 6 המטיילים הגיעו עם חיוך.",
    mapCoord: { x: 226, y: 226 },
  },
  {
    day: 1,
    dateLabelEn: "11 OCT 2027 · 16:30 NPT",
    dateLabelHe: "11 אוק׳ 2027 · 16:30 NPT",
    statusEn: "Day 1 · Completed",
    statusHe: "יום 1 · הושלם",
    statusTone: "pend",
    routeTitleEn: "Lukla Flight → Phakding",
    routeTitleHe: "טיסה ללוקלה ← פאקדינג",
    descriptionEn:
      "Early morning Twin Otter flight from Kathmandu/Ramechhap to Lukla (2,860 m) followed by an easy gentle walk down to Phakding beside the river.",
    descriptionHe:
      "טיסת בוקר ללוקלה (2,860 מ׳) והליכה קלה ונעימה בירידה מתונה אל פאקדינג.",
    distanceKm: "7.8 km",
    doneKm: "7.8 km done",
    ascentLabelEn: "−250 m net",
    ascentLabelHe: "250− מ׳ נטו",
    etaNpt: "13:45",
    sleepAltMeters: 2610,
    spo2Pct: 97,
    llsScore: "0/12",
    checkInTime: "16:30 NPT",
    teahouseNameEn: "Phakding Riverside Teahouse",
    teahouseNameHe: "בית התה על הנהר, פאקדינג",
    lunchStopEn: "Thado Koshi (2,580 m)",
    lunchStopHe: "טאדו קושי (2,580 מ׳)",
    heaterNoteEn: "Wood stove in dining hall",
    heaterNoteHe: "אח עצים בחדר האוכל",
    chargingNoteEn: "NPR 200 · hydro power",
    chargingNoteHe: "NPR 200 · חשמל הידרואלקטרי",
    showerNoteEn: "NPR 400 · hot shower",
    showerNoteHe: "NPR 400 · מקלחת חמה",
    wifiNoteEn: "Reliable 4G & lodge Wi-Fi",
    wifiNoteHe: "4G ו-Wi-Fi יציבים",
    weatherTempC: "16°C",
    weatherNightC: "Mild / +7°C tonight",
    weatherDescEn: "Clear Lukla landing · sunny afternoon",
    weatherDescHe: "נחיתה בהירה בלוקלה · שמשי אחה״צ",
    guideQuoteEn:
      "Smooth early flight into Lukla, duffel bags weighed under 10 kg, easy river walk.",
    guideQuoteHe:
      "טיסה חלקה ללוקלה, תיקים נשקלו מתחת ל-10 ק״ג והליכה רגועה לאורך הנהר.",
    mapCoord: { x: 164, y: 274 },
  },
];

export interface StoryItem {
  id: string;
  titleEn: string;
  titleHe: string;
  excerptEn: string;
  excerptHe: string;
  category:
    | "everest"
    | "annapurna"
    | "langtang"
    | "first-timers"
    | "shabbat"
    | "photo"
    | "porter"
    | "video";
  tagEn: string;
  tagHe: string;
  creditEn: string;
  creditHe: string;
  dateEn: string;
  dateHe: string;
  photoKey: PhotoKey;
  heightClass: "tall" | "med" | "short";
}

export const STORY_GALLERY_ITEMS: StoryItem[] = [
  {
    id: "st-namche-shabbat",
    titleEn: "A quiet Shabbat afternoon in Namche",
    titleHe: "שבת שקטה אחר הצהריים בנאמצ׳ה",
    excerptEn:
      "Zero packs, hot ginger tea in the dining room, and cloud shadows drifting off Kongde Ri.",
    excerptHe:
      "בלי תרמילים על הגב, תה ג׳ינג׳ר חם בחדר האוכל ועננים שטים מול קונגדה רי.",
    category: "shabbat",
    tagEn: "Shabbat on trail",
    tagHe: "שבת על השביל",
    creditEn: "Noa B. · Namche, 3,440 m",
    creditHe: "נעה ב. · נאמצ׳ה, 3,440 מ׳",
    dateEn: "Nov 2026",
    dateHe: "נוב׳ 2026",
    photoKey: "nepalPrayerFlags",
    heightClass: "tall",
  },
  {
    id: "st-kyanjin-ridge",
    titleEn: "Above the cloud deck past Kyanjin",
    titleHe: "מעל שמיכת העננים ליד קינג׳ין",
    excerptEn:
      "We passed four trekkers all morning — complete alpine silence.",
    excerptHe:
      "פגשנו ארבעה מטיילים בלבד כל הבוקר — שקט אלפיני מוחלט.",
    category: "langtang",
    tagEn: "Langtang",
    tagHe: "לנגטנג",
    creditEn: "Eli & Tamar · 4,120 m",
    creditHe: "אלי ותמר · 4,120 מ׳",
    dateEn: "Oct 2026",
    dateHe: "אוק׳ 2026",
    photoKey: "mountainRidgeHike",
    heightClass: "short",
  },
  {
    id: "st-machapuchare-dawn",
    titleEn: "First light on Machapuchare",
    titleHe: "אור ראשון על מאצ׳פוצ׳רה",
    excerptEn:
      "Worth every shivering step at 5:30 am outside the lodge porch.",
    excerptHe:
      "שווה כל צעד קר ב-5:30 בבוקר במרפסת בית התה.",
    category: "annapurna",
    tagEn: "Annapurna",
    tagHe: "אנפורנה",
    creditEn: "Hannah S. · ABC, 4,130 m",
    creditHe: "חנה ש. · ABC, 4,130 מ׳",
    dateEn: "Nov 2026",
    dateHe: "נוב׳ 2026",
    photoKey: "annapurnaPeaks",
    heightClass: "med",
  },
  {
    id: "st-ulleri-steps",
    titleEn: "Stone staircases & steady breathing",
    titleHe: "מדרגות אבן ונשימה קצובה",
    excerptEn: "The pace slowed once we stopped racing the clock.",
    excerptHe: "הקצב הפך רגוע ברגע שהפסקנו למדוד שעות.",
    category: "first-timers",
    tagEn: "First-timers",
    tagHe: "טרק ראשון",
    creditEn: "Maya K. · Ulleri, 2,050 m",
    creditHe: "מאיה ק. · אולרי, 2,050 מ׳",
    dateEn: "Mar 2026",
    dateHe: "מרץ 2026",
    photoKey: "hikersTrail",
    heightClass: "short",
  },
  {
    id: "st-dingboche-dawn",
    titleEn: "Day 8 dawn approaching Dingboche",
    titleHe: "זריחה של יום 8 בדרך לדינגבוצ׳ה",
    excerptEn:
      "Cold fingers, clear sky, and the crispest horizon any of us had ever seen.",
    excerptHe:
      "אצבעות קרות, שמיים צלולים והאופק החד ביותר שראינו.",
    category: "photo",
    tagEn: "Everest · Photo essay",
    tagHe: "אוורסט · מסע צילום",
    creditEn: "Daniel R. · 4,410 m",
    creditHe: "דניאל ר. · 4,410 מ׳",
    dateEn: "Apr 2026",
    dateHe: "אפר׳ 2026",
    photoKey: "snowPeaksDramatic",
    heightClass: "tall",
  },
  {
    id: "st-valley-pause",
    titleEn: "Late-afternoon pause before the bridge",
    titleHe: "הפסקת אחר הצהריים לפני הגשר",
    excerptEn: "Our guide reminded us: the valley isn't going anywhere.",
    excerptHe: "המדריך הזכיר לנו: העמק לא בורח לשום מקום.",
    category: "first-timers",
    tagEn: "First-timers",
    tagHe: "טרק ראשון",
    creditEn: "Ruth L. · 3,860 m",
    creditHe: "רות ל. · 3,860 מ׳",
    dateEn: "Oct 2026",
    dateHe: "אוק׳ 2026",
    photoKey: "alpineValleyTrekker",
    heightClass: "med",
  },
  {
    id: "st-gokyo-crest",
    titleEn: "Wind-swept crest above Gokyo Ri",
    titleHe: "רכס סחוף רוח מעל גוקיו רי",
    excerptEn:
      "Turquoise glacier lakes far below — worth every acclimatization day.",
    excerptHe:
      "אגמי טורקיז רחוק למטה — שווה כל יום התאקלמות.",
    category: "everest",
    tagEn: "Everest",
    tagHe: "אוורסט",
    creditEn: "Arjun P. · 5,357 m",
    creditHe: "ארג׳ון פ. · 5,357 מ׳",
    dateEn: "Apr 2026",
    dateHe: "אפר׳ 2026",
    photoKey: "snowRidge",
    heightClass: "med",
  },
  {
    id: "st-kathmandu-dusk",
    titleEn: "Pre-trek dusk above Kathmandu",
    titleHe: "דמדומים בקטמנדו ערב היציאה",
    excerptEn:
      "One last quiet evening in the valley before morning bags hit the Lukla tarmac.",
    excerptHe:
      "ערב שקט אחרון בעמק לפני שהתיקים עולים על המסלול ללוקלה.",
    category: "photo",
    tagEn: "Photo essays",
    tagHe: "צילומים",
    creditEn: "Shalom Ops · 1,400 m",
    creditHe: "צוות קטמנדו · 1,400 מ׳",
    dateEn: "Sep 2026",
    dateHe: "ספט׳ 2026",
    photoKey: "kathmanduStupa",
    heightClass: "short",
  },
  {
    id: "st-lobuche-wall",
    titleEn: "Thin-air stillness above 5,000 m",
    titleHe: "דממת אוויר דליל מעל 5,000 מ׳",
    excerptEn:
      "Every breath slowed into rhythm with the crunch of gravel underfoot.",
    excerptHe:
      "כל נשימה הסתנכרנה עם קצב הצעדים על החצץ הקפוא.",
    category: "everest",
    tagEn: "Everest",
    tagHe: "אוורסט",
    creditEn: "Omer D. · Lobuche, 5,164 m",
    creditHe: "עומר ד. · לובוצ׳ה, 5,164 מ׳",
    dateEn: "Apr 2026",
    dateHe: "אפר׳ 2026",
    photoKey: "himalayaSnowPeak",
    heightClass: "tall",
  },
];

export function formatLocalizedCurrencyUsd(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "he" ? "he-IL" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

const LTR_PROSE_TOKEN_RE =
  /(\d{1,2}:\d{2}(?:[–-]\d{1,2}:\d{2})?|\d{1,3}(?:,\d{3})+(?:\.\d+)?(?:\s?(?:m|M|km|kg|mm|ft|%|מ׳|ק״ג|ק״מ))?|\d+(?:\.\d+)?(?:[–-]\d+(?:\.\d+)?)?\s?(?:m|M|km|kg|mm|ft|%|מ׳|ק״ג|ק״מ)|NPR\s?\d+(?:,\d{3})*)/;

export function splitBdiSegments(
  text: string,
): Array<{ text: string; isLtr: boolean }> {
  if (!text) return [];
  const parts = text.split(new RegExp(LTR_PROSE_TOKEN_RE.source, "g"));
  const out: Array<{ text: string; isLtr: boolean }> = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    out.push({ text: part, isLtr: i % 2 === 1 });
  }
  return out;
}
