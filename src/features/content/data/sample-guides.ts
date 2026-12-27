import type { Locale } from "@/lib/i18n/config";
import type { GuidePortraitKey } from "@/features/home/home-images";

export interface SampleGuideDeparture {
  tripSlug: string;
  titleEn: string;
  titleHe: string;
  metaEn: string;
  metaHe: string;
  dates: string;
  styleEn: string;
  styleHe: string;
  priceUsd: number;
  seatsLeft: number;
  seatsTotal: number;
}

export interface SampleGuideReview {
  id: string;
  rating: number;
  tripTag: string;
  persona: "first-trek" | "israeli" | "solo";
  quoteEn: string;
  quoteHe: string;
  authorEn: string;
  authorHe: string;
  contextEn: string;
  contextHe: string;
  mentionsEn: string;
  mentionsHe: string;
}

export interface SampleGuideCertification {
  nameEn: string;
  nameHe: string;
  issuerEn: string;
  issuerHe: string;
  refPlaceholder: string;
  refreshEn: string;
  refreshHe: string;
  statusEn: string;
  statusHe: string;
  tone: "ok" | "pend";
}

export interface SampleGuideProfile {
  slug: string;
  portraitKey: GuidePortraitKey;
  nameEn: string;
  nameHe: string;
  roleBadgeEn: string;
  roleBadgeHe: string;
  isFemaleGuide?: boolean;
  isProposedMatch?: boolean;
  baseEn: string;
  baseHe: string;
  regions: Array<"everest" | "annapurna" | "langtang" | "manaslu">;
  regionsLabelEn: string;
  regionsLabelHe: string;
  yearsExp: number;
  treksLed: number;
  maxAltMeters: number;
  regionsCount: number;
  ratingSample: string;
  reviewsCountSample: number;
  languages: Array<{
    code: "en" | "he" | "ne" | "hi" | "tamang" | "sherpa";
    labelEn: string;
    labelHe: string;
    isHebrew?: boolean;
  }>;
  certTags: Array<"nma" | "govt" | "wfr" | "rescue" | "lnt">;
  certLabelsEn: string[];
  certLabelsHe: string[];
  shortBioEn: string;
  shortBioHe: string;
  heroQuoteEn: string;
  heroQuoteHe: string;
  philosophyTitleEn: string;
  philosophyTitleHe: string;
  pullQuoteEn: string;
  pullQuoteHe: string;
  bioParagraphsEn: string[];
  bioParagraphsHe: string[];
  traits: Array<{
    labelEn: string;
    labelHe: string;
    valueEn: string;
    valueHe: string;
  }>;
  videoMeta: {
    locationEn: string;
    locationHe: string;
    duration: string;
    titleEn: string;
    titleHe: string;
    subtitleEn: string;
    subtitleHe: string;
  };
  certifications: SampleGuideCertification[];
  departures: SampleGuideDeparture[];
  reviews: SampleGuideReview[];
}

export const SAMPLE_GUIDES: SampleGuideProfile[] = [
  {
    slug: "pemba-s",
    portraitKey: "pemba",
    nameEn: "Pemba S.",
    nameHe: "פמבה ס. (Pemba S.)",
    roleBadgeEn: "Lead Guide",
    roleBadgeHe: "מדריך מוביל",
    baseEn: "Namche / Kathmandu",
    baseHe: "נמצ׳ה / קטמנדו",
    regions: ["everest", "langtang"],
    regionsLabelEn: "Everest · Gokyo · Three Passes",
    regionsLabelHe: "אוורסט · גוקיו · שלושה מעברים",
    yearsExp: 14,
    treksLed: 68,
    maxAltMeters: 5644,
    regionsCount: 4,
    ratingSample: "4.9",
    reviewsCountSample: 42,
    languages: [
      { code: "en", labelEn: "English (Fluent)", labelHe: "אנגלית (שוטפת)" },
      { code: "ne", labelEn: "Nepali (Native)", labelHe: "נפאלית (שפת אם)" },
      { code: "sherpa", labelEn: "Sherpa", labelHe: "שרפה" },
      { code: "he", labelEn: "עברית basics", labelHe: "עברית בסיסית", isHebrew: true },
    ],
    certTags: ["nma", "wfr", "rescue"],
    certLabelsEn: ["NMA Licensed", "WFR", "High-Alt FA"],
    certLabelsHe: ["רישיון NMA", "WFR", "עזרה ראשונה בגובה"],
    shortBioEn:
      "Calm acclimatisation calls, Shabbat-friendly pacing, and daily oximeter discipline between Lukla and Kala Patthar.",
    shortBioHe:
      "קבלת החלטות רגועה בהתאקלמות, קצב מותאם לשבת ומשמעת בדיקות SpO₂ יומיות בין לוקלה לקאלה פאתאר.",
    heroQuoteEn:
      "“Fourteen seasons between Lukla and Kala Patthar. Calm pacing, honest altitude calls, and a hot pot of ginger tea waiting when the wind turns.”",
    heroQuoteHe:
      "״ארבע-עשרה עונות בין לוקלה לקאלה פאתאר. קצב רגוע, שיפוט כן בגובה וקנקן תה ג׳ינג׳ר חם כשהרוח מתגברת.״",
    philosophyTitleEn: "Steady uphill. Zero ego above 4,000 m.",
    philosophyTitleHe: "עלייה יציבה. אפס אגו מעל 4,000 מ׳.",
    pullQuoteEn:
      "“The summit is optional. Coming down smiling—with every toe warm and every friendship intact—is mandatory.”",
    pullQuoteHe:
      "״הפסגה היא אופציה. לרדת למטה עם חיוך — ועם אצבעות חמות וחברות שלמה — זו חובה.״",
    bioParagraphsEn: [
      "Growing up along the Khumbu approach meant watching early morning planes dip between the ridges above Lukla before starting out with four seasons carrying equipment and learning teahouse logistics from the ground up.",
      "Over the last five seasons, adding conversational Hebrew phrases alongside English has helped post-army groups, families, and first-time trekkers feel comfortable speaking up the moment a mild headache or fatigue appears.",
    ],
    bioParagraphsHe: [
      "הדרך בשטח התחילה בארבע עונות של עבודת צוות והכרת בתי התה מקרוב, לפני ההסמכה המלאה כמדריך הרים מוסמך.",
      "בחמש השנים האחרונות שילוב ביטויים שימושיים בעברית לצד האנגלית עוזר לקבוצות אחרי צבא, למשפחות ולמטיילים בטרק ראשון להרגיש בנוח לשתף מיד בכל סימן גובה.",
    ],
    traits: [
      {
        labelEn: "Pacing style",
        labelHe: "סגנון קצב",
        valueEn: "Steady & conversational",
        valueHe: "יציב ובקצב דיבור",
      },
      {
        labelEn: "Safety ritual",
        labelHe: "נוהל ערב",
        valueEn: "Evening SpO₂ + LLS check",
        valueHe: "בדיקת SpO₂ + LLS כל ערב",
      },
      {
        labelEn: "Primary regions",
        labelHe: "אזורים מרכזיים",
        valueEn: "Everest · Gokyo · Langtang",
        valueHe: "אוורסט · גוקיו · לנגטנג",
      },
    ],
    videoMeta: {
      locationEn: "Recorded above Namche Bazaar · illustrative preview",
      locationHe: "צולם מעל נמצ׳ה בזאר · תצוגה להמחשה",
      duration: "01:42",
      titleEn: "Meet Pemba before you pack",
      titleHe: "הכירו את פמבה לפני האריזה",
      subtitleEn: "What Day 1 feels like, why we rest in Pangboche, and a quick Shalom.",
      subtitleHe: "איך נראה היום הראשון, למה עוצרים בפנגבוצ׳ה וקצת עברית מהשביל.",
    },
    certifications: [
      {
        nameEn: "Trekking Guide Licence",
        nameHe: "רישיון מדריך טרקים",
        issuerEn: "Govt. of Nepal / DoT",
        issuerHe: "משרד התיירות הנפאלי (DoT)",
        refPlaceholder: "[Licence No.]",
        refreshEn: "[to supply]",
        refreshHe: "[לאספקה]",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "NMA Climbing Permit / Guide",
        nameHe: "הסמכת NMA",
        issuerEn: "Nepal Mountaineering Assoc.",
        issuerHe: "איגוד המטפסים הנפאלי (NMA)",
        refPlaceholder: "[NMA ID]",
        refreshEn: "Annual renewal",
        refreshHe: "חידוש שנתי",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "Wilderness First Responder (WFR)",
        nameHe: "עזרה ראשונה בשטח (WFR)",
        issuerEn: "Wilderness Med. [provider]",
        issuerHe: "הכשרת רפואת שטח [ספק]",
        refPlaceholder: "[Cert ID]",
        refreshEn: "Mar 2028",
        refreshHe: "מרץ 2028",
        statusEn: "Current*",
        statusHe: "בתוקף*",
        tone: "ok",
      },
      {
        nameEn: "High-Altitude First Aid & AMS",
        nameHe: "רפואת גובה וזיהוי AMS",
        issuerEn: "Altitude Workshop [provider]",
        issuerHe: "סדנת גובה [ספק]",
        refPlaceholder: "[Ref. No.]",
        refreshEn: "Sep 2027",
        refreshHe: "ספטמבר 2027",
        statusEn: "Refreshed*",
        statusHe: "מרוענן*",
        tone: "ok",
      },
      {
        nameEn: "Leave No Trace (LNT)",
        nameHe: "אתיקת שבילים ושמירה על טבע",
        issuerEn: "Trail Ethics Program",
        issuerHe: "תוכנית Leave No Trace",
        refPlaceholder: "[Ref. No.]",
        refreshEn: "Ongoing",
        refreshHe: "מתמשך",
        statusEn: "Completed*",
        statusHe: "הושלם*",
        tone: "pend",
      },
    ],
    departures: [
      {
        tripSlug: "everest-base-camp",
        titleEn: "Everest Base Camp Classic",
        titleHe: "אוורסט בייס קמפ קלאסי",
        metaEn: "14 days · max 5,364 m · 3 acclimatisation / rest days",
        metaHe: "14 ימים · שיא 5,364 m · 3 ימי התאקלמות",
        dates: "12–25 Oct 2027",
        styleEn: "Group · EN / HE basics",
        styleHe: "קבוצה · אנגלית / עברית בסיסית",
        priceUsd: 1890,
        seatsLeft: 4,
        seatsTotal: 12,
      },
      {
        tripSlug: "langtang-valley",
        titleEn: "Langtang Valley (Winter Clear)",
        titleHe: "עמק לנגטנג (חורף צלול)",
        metaEn: "8 days · max 4,773 m · road access, no Lukla flight",
        metaHe: "8 ימים · שיא 4,773 m · גישה יבשתית ללא טיסה",
        dates: "10–17 Jan 2028",
        styleEn: "Small group · EN / HE basics",
        styleHe: "קבוצה קטנה · אנגלית / עברית",
        priceUsd: 860,
        seatsLeft: 9,
        seatsTotal: 10,
      },
    ],
    reviews: [
      {
        id: "pemba-rev-1",
        rating: 5,
        tripTag: "EBC · Oct 2026",
        persona: "first-trek",
        quoteEn:
          "“I was terrified of altitude above 4,000 m. Pemba checked my SpO₂ every evening, caught my mild headache in Dingboche early, and suggested an extra morning rest without making me feel like a burden.”",
        quoteHe:
          "״פחדתי מאוד מהגובה מעל 4,000 מ׳. פמבה בדק לי חמצן כל ערב, זיהה כאב ראש קל בדינגבוצ׳ה בזמן והציע בוקר מנוחה בלי שארגיש נטל על הקבוצה.״",
        authorEn: "Dana L., 52",
        authorHe: "דנה ל., 52",
        contextEn: "Haifa · first trek",
        contextHe: "חיפה · טרק ראשון",
        mentionsEn: "SpO₂ · pacing",
        mentionsHe: "בדיקת חמצן · קצב",
      },
      {
        id: "pemba-rev-2",
        rating: 5,
        tripTag: "Three Passes · Apr 2026",
        persona: "israeli",
        quoteEn:
          "“His Hebrew phrases broke the ice immediately. He knew when to crack a joke on the climb to Tengboche and when to go quiet and hold a steady rhythm. Real Shabbat flexibility too.”",
        quoteHe:
          "״המילים שלו בעברית שברו את הקרח מהרגע הראשון. הוא ידע מתי להצחיק בעלייה לטנגבוצ׳ה ומתי להחזיק קצב שקט. גמישות אמיתית לשבת.״",
        authorEn: "Oren R., 24",
        authorHe: "אורן ר., 24",
        contextEn: "Tel Aviv · post-army group",
        contextHe: "תל אביב · קבוצת אחרי צבא",
        mentionsEn: "Hebrew · Shabbat",
        mentionsHe: "עברית · שבת",
      },
    ],
  },
  {
    slug: "sita-g",
    portraitKey: "sita",
    nameEn: "Sita G.",
    nameHe: "סיטה ג. (Sita G.)",
    roleBadgeEn: "Female Guide",
    roleBadgeHe: "מדריכה מובילה",
    isFemaleGuide: true,
    isProposedMatch: true,
    baseEn: "Pokhara / Kathmandu",
    baseHe: "פוקרה / קטמנדו",
    regions: ["annapurna", "langtang"],
    regionsLabelEn: "Annapurna · ABC · Mardi Himal",
    regionsLabelHe: "אנאפורנה · ABC · מרדי הימאל",
    yearsExp: 9,
    treksLed: 52,
    maxAltMeters: 5416,
    regionsCount: 3,
    ratingSample: "4.9",
    reviewsCountSample: 31,
    languages: [
      { code: "en", labelEn: "English (Fluent)", labelHe: "אנגלית (שוטפת)" },
      { code: "ne", labelEn: "Nepali (Native)", labelHe: "נפאלית (שפת אם)" },
      { code: "hi", labelEn: "Hindi", labelHe: "הינדי" },
    ],
    certTags: ["govt", "wfr", "lnt"],
    certLabelsEn: ["Govt. Licensed", "WFR", "LNT Trainer"],
    certLabelsHe: ["רישיון ממשלתי", "WFR", "מדריכת LNT"],
    shortBioEn:
      "First-timer & solo-woman specialist focusing on steady pacing, teahouse comfort, and village cultural stories.",
    shortBioHe:
      "מתמחה בטרק ראשון ובמטיילות סולו, עם דגש על קצב רגוע, בחירת בתי תה נוחים וסיפורי כפרים מקומיים.",
    heroQuoteEn:
      "“The best Annapurna trek is one where your knees feel strong at Chhomrong and your curiosity stays awake all the way to Sanctuary sunrise.”",
    heroQuoteHe:
      "״טרק אנאפורנה מוצלח הוא כזה שבו הברכיים נשמרות חזקות בצ׳ומרונג והסקרנות נשארת ערה עד הזריחה במקדש ההרים.״",
    philosophyTitleEn: "Thoughtful pacing and welcoming lodges for every first-timer.",
    philosophyTitleHe: "קצב מתחשב ובתי תה נעימים לכל טרק ראשון.",
    pullQuoteEn:
      "“Good guiding is noticing who needs ten quiet minutes and a warm cup of ginger-lemon before they ever have to ask.”",
    pullQuoteHe:
      "״הדרכה טובה היא לשים לב מי צריך עשר דקות של שקט וכוס תה ג׳ינג׳ר-לימון עוד לפני שביקש.״",
    bioParagraphsEn: [
      "Born in the foothills north of Pokhara, Sita has spent nine seasons guiding the Annapurna Sanctuary, Poon Hill, and Langtang trails for solo women, multi-generational families, and first-time mountain hikers.",
      "Her briefings focus on realistic expectations for stone staircases, layering in humid lower valleys versus frosty high camps, and transparent room selection in busy seasons.",
    ],
    bioParagraphsHe: [
      "סיטה גדלה למרגלות ההרים מצפון לפוקרה ומובילה כבר תשע עונות מסלולים באנאפורנה ולנגטנג למטיילות סולו, למשפחות ולמטיילים בטרק ראשון.",
      "התדריכים שלה מתמקדים בהכנה כנה למדרגות האבן, לשיטת השכבות בין העמקים הלחים למחנות הקרים, ובחירת חדרים נוחה בעונות השיא.",
    ],
    traits: [
      {
        labelEn: "Pacing style",
        labelHe: "סגנון קצב",
        valueEn: "Unhurried & knee-smart",
        valueHe: "רגוע ושומר על הברכיים",
      },
      {
        labelEn: "Specialty",
        labelHe: "התמחות",
        valueEn: "First-timers & solo women",
        valueHe: "טרק ראשון ומטיילות סולו",
      },
      {
        labelEn: "Primary regions",
        labelHe: "אזורים מרכזיים",
        valueEn: "Annapurna · Poon Hill · Langtang",
        valueHe: "אנאפורנה · פון היל · לנגטנג",
      },
    ],
    videoMeta: {
      locationEn: "Recorded near Ghorepani · illustrative preview",
      locationHe: "צולם ליד גורפאני · תצוגה להמחשה",
      duration: "01:28",
      titleEn: "How Sita paces the Annapurna stairs",
      titleHe: "איך סיטה מנהלת את המדרגות באנאפורנה",
      subtitleEn: "Practical pacing tips for Ulleri, lodge comfort, and safe solo travel.",
      subtitleHe: "טיפים מעשיים למדרגות אולרי, בתי תה וביטחון למטיילות.",
    },
    certifications: [
      {
        nameEn: "Trekking Guide Licence",
        nameHe: "רישיון מדריכת טרקים",
        issuerEn: "Govt. of Nepal / DoT",
        issuerHe: "משרד התיירות הנפאלי (DoT)",
        refPlaceholder: "[Licence No.]",
        refreshEn: "[to supply]",
        refreshHe: "[לאספקה]",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "Wilderness First Responder (WFR)",
        nameHe: "עזרה ראשונה בשטח (WFR)",
        issuerEn: "Wilderness Med. [provider]",
        issuerHe: "הכשרת רפואת שטח [ספק]",
        refPlaceholder: "[Cert ID]",
        refreshEn: "May 2028",
        refreshHe: "מאי 2028",
        statusEn: "Current*",
        statusHe: "בתוקף*",
        tone: "ok",
      },
      {
        nameEn: "Leave No Trace Trainer",
        nameHe: "מדריכת Leave No Trace",
        issuerEn: "Trail Ethics Program",
        issuerHe: "תוכנית אתיקת שבילים",
        refPlaceholder: "[Ref. No.]",
        refreshEn: "Ongoing",
        refreshHe: "מתמשך",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "pend",
      },
    ],
    departures: [
      {
        tripSlug: "annapurna-circuit",
        titleEn: "Annapurna Circuit & Sanctuary",
        titleHe: "מעגל אנאפורנה והסנקטוארי",
        metaEn: "12 days · max 5,416 m · built-in Manang acclimatisation",
        metaHe: "12 ימים · שיא 5,416 m · יום התאקלמות במאנאנג",
        dates: "15–26 Oct 2027",
        styleEn: "Small group · EN",
        styleHe: "קבוצה קטנה · אנגלית",
        priceUsd: 1140,
        seatsLeft: 6,
        seatsTotal: 12,
      },
      {
        tripSlug: "poon-hill-sunrise",
        titleEn: "Poon Hill Sunrise",
        titleHe: "זריחה בפון היל",
        metaEn: "5 days · max 3,210 m · ideal gentle introduction",
        metaHe: "5 ימים · שיא 3,210 m · היכרות מתונה להרים",
        dates: "04–08 Nov 2027",
        styleEn: "Small group · EN",
        styleHe: "קבוצה קטנה · אנגלית",
        priceUsd: 550,
        seatsLeft: 8,
        seatsTotal: 10,
      },
    ],
    reviews: [
      {
        id: "sita-rev-1",
        rating: 5,
        tripTag: "ABC · Apr 2026",
        persona: "solo",
        quoteEn:
          "“Trekking solo, I wanted to feel safe without paying a huge single supplement. Being paired with Sita was the highlight of my year — smart pacing and zero surprise bills.”",
        quoteHe:
          "״כמטיילת סולו רציתי ביטחון בלי תוספת מחיר מוגזמת. הליווי של סיטה היה שיא השנה שלי — קצב חכם ואפס הפתעות בחשבון.״",
        authorEn: "Maya K., 31",
        authorHe: "מאיה ק., 31",
        contextEn: "London · solo woman",
        contextHe: "לונדון · מטיילת סולו",
        mentionsEn: "Safety · pacing",
        mentionsHe: "ביטחון · קצב",
      },
    ],
  },
  {
    slug: "ang-d",
    portraitKey: "ang",
    nameEn: "Ang D.",
    nameHe: "אנג ד. (Ang D.)",
    roleBadgeEn: "Expedition",
    roleBadgeHe: "מדריך משלחות",
    baseEn: "Kathmandu / Solukhumbu",
    baseHe: "קטמנדו / סולוחומבו",
    regions: ["everest", "manaslu"],
    regionsLabelEn: "High Passes · Manaslu · Island Peak",
    regionsLabelHe: "מעברים גבוהים · מנאסלו · איילנד פיק",
    yearsExp: 17,
    treksLed: 94,
    maxAltMeters: 6189,
    regionsCount: 5,
    ratingSample: "5.0",
    reviewsCountSample: 58,
    languages: [
      { code: "en", labelEn: "English (Fluent)", labelHe: "אנגלית (שוטפת)" },
      { code: "he", labelEn: "עברית fluent", labelHe: "עברית שוטפת", isHebrew: true },
      { code: "ne", labelEn: "Nepali (Native)", labelHe: "נפאלית (שפת אם)" },
    ],
    certTags: ["nma", "rescue", "wfr"],
    certLabelsEn: ["NMA Licensed", "Rescue Cert", "WFR"],
    certLabelsHe: ["רישיון NMA", "חילוץ בגובה", "WFR"],
    shortBioEn:
      "Leads technical high passes, post-army Israeli departures, and NMA trekking peaks with satellite check-in protocols.",
    shortBioHe:
      "מוביל מעברים גבוהים, קבוצות אחרי צבא מישראל וטיפוס פסגות NMA עם נהלי דיווח לווייניים.",
    heroQuoteEn:
      "“High passes demand respect for weather windows, not speed records. We move early, hydrate relentlessly, and leave no teammate behind.”",
    heroQuoteHe:
      "״מעברים גבוהים דורשים כבוד לחלונות מזג אוויר, לא שבירת שיאי מהירות. יוצאים מוקדם, שותים מספיק ולא משאירים אף אחד מאחור.״",
    philosophyTitleEn: "Alpine discipline with warm Israeli-trail familiarity.",
    philosophyTitleHe: "משמעת אלפינית עם היכרות עמוקה של המטייל הישראלי.",
    pullQuoteEn:
      "“When a group learns to respect a 5,400 m pass on day one, they enjoy every hour of the climb instead of fighting it.”",
    pullQuoteHe:
      "״כשקבוצה לומדת לכבד מעבר בגובה 5,400 מ׳ מהיום הראשון, נהנים מכל שעה על השביל במקום להילחם בו.״",
    bioParagraphsEn: [
      "With 17 seasons across Everest Three Passes, Manaslu Circuit, and 6,000 m NMA trekking peaks, Ang D. specializes in structured high-altitude crossings and post-army group coordination.",
      "Fluent in Hebrew after years working with Israeli trekkers, he coordinates kosher-conscious vegetarian teahouse menus and Friday-early Shabbat stops seamlessly.",
    ],
    bioParagraphsHe: [
      "עם 17 עונות בשלושת המעברים של האוורסט, סובב מנאסלו ופסגות 6,000 מ׳, אנג ד. מתמחה בחציות גובה מורכבות ובקבוצות אחרי צבא.",
      "כדובר עברית שוטפת מתוך שנות עבודה עם מטיילים ישראלים, הוא מתאם ארוחות צמחוניות מותאמות כשרות ועצירות שבת מוקדמות בשישי בצורה טבעית.",
    ],
    traits: [
      {
        labelEn: "Pacing style",
        labelHe: "סגנון קצב",
        valueEn: "Early alpine starts",
        valueHe: "יציאות בוקר מוקדמות",
      },
      {
        labelEn: "Languages",
        labelHe: "שפות",
        valueEn: "Hebrew · English · Nepali",
        valueHe: "עברית · אנגלית · נפאלית",
      },
      {
        labelEn: "Primary regions",
        labelHe: "אזורים מרכזיים",
        valueEn: "Everest · Manaslu · Peaks",
        valueHe: "אוורסט · מנאסלו · פסגות",
      },
    ],
    videoMeta: {
      locationEn: "Recorded at Kongma La approach · illustrative preview",
      locationHe: "צולם בגישה לקונגמה לה · תצוגה להמחשה",
      duration: "01:55",
      titleEn: "Prep for high passes in Hebrew & English",
      titleHe: "הכנה למעברים גבוהים בעברית ובאנגלית",
      subtitleEn: "Crampons, morning wind windows, and realistic Shabbat stops at altitude.",
      subtitleHe: "קרמפונים, חלונות רוח בבוקר ועצירות שבת מציאותיות בגובה.",
    },
    certifications: [
      {
        nameEn: "NMA Climbing Guide Licence",
        nameHe: "רישיון מדריך טיפוס NMA",
        issuerEn: "Nepal Mountaineering Assoc.",
        issuerHe: "איגוד המטפסים הנפאלי",
        refPlaceholder: "[NMA ID]",
        refreshEn: "Annual renewal",
        refreshHe: "חידוש שנתי",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "High-Altitude Rescue & Crevasse",
        nameHe: "חילוץ בגובה רב וקרחונים",
        issuerEn: "Mountain Safety [provider]",
        issuerHe: "הכשרת חילוץ [ספק]",
        refPlaceholder: "[Cert ID]",
        refreshEn: "Oct 2027",
        refreshHe: "אוקטובר 2027",
        statusEn: "Current*",
        statusHe: "בתוקף*",
        tone: "ok",
      },
      {
        nameEn: "Wilderness First Responder (WFR)",
        nameHe: "עזרה ראשונה בשטח (WFR)",
        issuerEn: "Wilderness Med. [provider]",
        issuerHe: "רפואת שטח [ספק]",
        refPlaceholder: "[Ref. No.]",
        refreshEn: "Feb 2028",
        refreshHe: "פברואר 2028",
        statusEn: "Current*",
        statusHe: "בתוקף*",
        tone: "ok",
      },
    ],
    departures: [
      {
        tripSlug: "everest-base-camp",
        titleEn: "Everest Base Camp — Passover Group",
        titleHe: "אוורסט בייס קמפ — קבוצת פסח",
        metaEn: "14 days · max 5,364 m · Shabbat-friendly pacing",
        metaHe: "14 ימים · שיא 5,364 m · קצב מותאם לשבת",
        dates: "18 Apr – 01 May 2027",
        styleEn: "Hebrew & English",
        styleHe: "עברית ואנגלית",
        priceUsd: 1940,
        seatsLeft: 4,
        seatsTotal: 12,
      },
    ],
    reviews: [
      {
        id: "ang-rev-1",
        rating: 5,
        tripTag: "Langtang · Nov 2026",
        persona: "israeli",
        quoteEn:
          "“Ang D. spoke fluent Hebrew, checked our kosher vegetarian requests with every teahouse kitchen, and sent evening updates when signal returned.”",
        quoteHe:
          "״אנג ד. דיבר עברית שוטפת, וידא את הבקשות הצמחוניות הכשרות מול כל מטבח ועדכן בערבים כשהייתה קליטה.״",
        authorEn: "Noa B., 23",
        authorHe: "נועה ב., 23",
        contextEn: "Tel Aviv · Israeli group",
        contextHe: "תל אביב · קבוצה מישראל",
        mentionsEn: "Hebrew · Kosher prep",
        mentionsHe: "עברית · תיאום כשרות",
      },
    ],
  },
  {
    slug: "ram-t",
    portraitKey: "ram",
    nameEn: "Ram T.",
    nameHe: "ראם ת. (Ram T.)",
    roleBadgeEn: "Cultural Lead",
    roleBadgeHe: "מדריך תרבות וטבע",
    baseEn: "Syabrubesi / Kathmandu",
    baseHe: "סיאברובסי / קטמנדו",
    regions: ["langtang", "annapurna"],
    regionsLabelEn: "Langtang · Helambu · Gosainkunda",
    regionsLabelHe: "לנגטנג · הלמבו · גוסאיקונדה",
    yearsExp: 8,
    treksLed: 44,
    maxAltMeters: 4984,
    regionsCount: 3,
    ratingSample: "4.9",
    reviewsCountSample: 27,
    languages: [
      { code: "en", labelEn: "English (Fluent)", labelHe: "אנגלית (שוטפת)" },
      { code: "ne", labelEn: "Nepali (Native)", labelHe: "נפאלית (שפת אם)" },
      { code: "tamang", labelEn: "Tamang", labelHe: "טמאנג" },
    ],
    certTags: ["govt", "rescue"],
    certLabelsEn: ["Govt. Licensed", "High-Alt FA"],
    certLabelsHe: ["רישיון ממשלתי", "עזרה ראשונה בגובה"],
    shortBioEn:
      "Raised along the Langtang valley trail—brings deep Tamang heritage, monastery etiquette, and road-access flexibility.",
    shortBioHe:
      "גדל לאורך עמק לנגטנג — מביא חיבור עמוק למורשת טמאנג, היכרות עם המנזרים וגמישות בהגעה יבשתית.",
    heroQuoteEn:
      "“Langtang is three hours north by valley road yet feels worlds away—quiet rhododendron forests, family cheese dairies, and glacier faces right above Kyanjin.”",
    heroQuoteHe:
      "״לנגטנג נמצא נסיעה צפונה מקטמנדו ומרגיש כמו עולם אחר — יערות רודודנדרון שקטים, מחלבות גבינה מקומיות וקרחונים מעל קיאנג׳ין.״",
    philosophyTitleEn: "Every valley has a family story behind the ridge.",
    philosophyTitleHe: "מאחורי כל רכס יש סיפור משפחתי מקומי.",
    pullQuoteEn:
      "“Slow mornings let you hear the river and meet the yak herders — you remember the people long after the pass.”",
    pullQuoteHe:
      "״בקרים רגועים מאפשרים לשמוע את הנהר ולהכיר את הרועים — את האנשים זוכרים הרבה אחרי המעבר.״",
    bioParagraphsEn: [
      "Raised in Rasuwa district, Ram knows every teahouse family from Lama Hotel up to Kyanjin Gompa and helps families and multi-age groups choose road-access itineraries without Lukla flight delays.",
      "He leads careful side hikes up Kyanjin Ri and Tserko Ri with clear turnaround times and warm evening briefings.",
    ],
    bioParagraphsHe: [
      "ראם גדל במחוז ראסווה ומכיר אישית את משפחות בתי התה מלאמה הוטל ועד קיאנג׳ין גומפה, ומסייע למשפחות לבחור מסלולים יבשתיים ללא תלות בטיסות פנים.",
      "הוא מוביל ימי תצפית לקיאנג׳ין רי וצ׳רקו רי עם זמני חזרה ברורים ותדריכי ערב מסודרים.",
    ],
    traits: [
      {
        labelEn: "Pacing style",
        labelHe: "סגנון קצב",
        valueEn: "Family & heritage friendly",
        valueHe: "מותאם למשפחות ומורשת",
      },
      {
        labelEn: "Access strength",
        labelHe: "יתרון גישה",
        valueEn: "Zero-flight Langtang expert",
        valueHe: "מומחה ללנגטנג ללא טיסות",
      },
      {
        labelEn: "Primary regions",
        labelHe: "אזורים מרכזיים",
        valueEn: "Langtang · Poon Hill · Helambu",
        valueHe: "לנגטנג · פון היל · הלמבו",
      },
    ],
    videoMeta: {
      locationEn: "Recorded at Kyanjin Gompa · illustrative preview",
      locationHe: "צולם בקיאנג׳ין גומפה · תצוגה להמחשה",
      duration: "01:31",
      titleEn: "Why families love Langtang Valley",
      titleHe: "למה משפחות אוהבות את עמק לנגטנג",
      subtitleEn: "Road access from Kathmandu, yak cheese stops, and gentler sleeping elevations.",
      subtitleHe: "גישה יבשתית מקטמנדו, עצירות בכפרים ולינה מתונה יותר.",
    },
    certifications: [
      {
        nameEn: "Trekking Guide Licence",
        nameHe: "רישיון מדריך טרקים",
        issuerEn: "Govt. of Nepal / DoT",
        issuerHe: "משרד התיירות הנפאלי (DoT)",
        refPlaceholder: "[Licence No.]",
        refreshEn: "[to supply]",
        refreshHe: "[לאספקה]",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "High-Altitude First Aid",
        nameHe: "עזרה ראשונה בגובה",
        issuerEn: "Altitude Workshop [provider]",
        issuerHe: "סדנת גובה [ספק]",
        refPlaceholder: "[Ref. No.]",
        refreshEn: "Aug 2027",
        refreshHe: "אוגוסט 2027",
        statusEn: "Current*",
        statusHe: "בתוקף*",
        tone: "ok",
      },
    ],
    departures: [
      {
        tripSlug: "langtang-valley",
        titleEn: "Langtang Valley & Kyanjin Ri",
        titleHe: "עמק לנגטנג וקיאנג׳ין רי",
        metaEn: "8 days · max 4,773 m · road access, no flights",
        metaHe: "8 ימים · שיא 4,773 m · גישה יבשתית",
        dates: "12–19 Oct 2027",
        styleEn: "Small group · EN",
        styleHe: "קבוצה קטנה · אנגלית",
        priceUsd: 860,
        seatsLeft: 3,
        seatsTotal: 10,
      },
    ],
    reviews: [
      {
        id: "ram-rev-1",
        rating: 5,
        tripTag: "Poon Hill · Oct 2026",
        persona: "first-trek",
        quoteEn:
          "“Ram knew which lodges had reliable solar showers and started early so we beat the afternoon mist every day. Perfect gentle introduction to Nepal.”",
        quoteHe:
          "״ראם הכיר בדיוק אילו בתי תה מציעים מקלחת סולארית חמה והוציא אותנו מוקדם לפני ערפל הצהריים. כניסה מושלמת לנפאל.״",
        authorEn: "David & Ruth H., 56 & 54",
        authorHe: "דוד ורות ה., 56 ו-54",
        contextEn: "Tel Aviv · couple",
        contextHe: "תל אביב · זוג",
        mentionsEn: "Comfort · timing",
        mentionsHe: "נוחות · תזמון",
      },
    ],
  },
  {
    slug: "bikash-r",
    portraitKey: "bikash",
    nameEn: "Bikash R.",
    nameHe: "ביקאש ר. (Bikash R.)",
    roleBadgeEn: "Circuit & Ops Lead",
    roleBadgeHe: "מוביל מעגל ומנהל",
    baseEn: "Kathmandu / Pokhara",
    baseHe: "קטמנדו / פוקרה",
    regions: ["annapurna", "manaslu", "everest"],
    regionsLabelEn: "Annapurna Circuit · Manaslu · Khumbu",
    regionsLabelHe: "סובב אנאפורנה · מנאסלו · חומבו",
    yearsExp: 15,
    treksLed: 76,
    maxAltMeters: 5416,
    regionsCount: 4,
    ratingSample: "4.9",
    reviewsCountSample: 38,
    languages: [
      { code: "en", labelEn: "English (Fluent)", labelHe: "אנגלית (שוטפת)" },
      { code: "ne", labelEn: "Nepali (Native)", labelHe: "נפאלית (שפת אם)" },
      { code: "hi", labelEn: "Hindi", labelHe: "הינדי" },
    ],
    certTags: ["nma", "wfr", "rescue"],
    certLabelsEn: ["NMA Licensed", "WFR", "Rescue Cert"],
    certLabelsHe: ["רישיון NMA", "WFR", "חילוץ בגובה"],
    shortBioEn:
      "Multi-week circuit specialist with 400+ teahouse nights, overseeing porter load-cap enforcement and weather reroutes.",
    shortBioHe:
      "מומחה למסלולי מעגל רב-שבועיים עם מעל 400 לילות בבתי תה, אחראי על אכיפת מגבלות משקל לסבלים וניהול מעקפי מזג אוויר.",
    heroQuoteEn:
      "“Every detail we promise online — 20 kg porter limits, clear receipts, and backup plans — only matters when we keep it on the trail.”",
    heroQuoteHe:
      "״כל מה שאנחנו מבטיחים באתר — תקרת 20 ק״ג לסבל, חשבונית שקופה ותוכניות גיבוי — נמדד רק בעמידה בו בשטח.״",
    philosophyTitleEn: "Transparent operations from Kathmandu desk to high pass.",
    philosophyTitleHe: "תפעול שקוף ממשרד טאמל ועד מעבר ההרים.",
    pullQuoteEn:
      "“When trekkers understand where every dollar and every rest day goes, fear drops and the mountains open up.”",
    pullQuoteHe:
      "״כשמטיילים יודעים לאן הולך כל דולר וכל יום מנוחה, החשש יורד וההרים נפתחים.״",
    bioParagraphsEn: [
      "After guiding more than 75 circuits across Annapurna and Manaslu, Bikash coordinates guide refresher training, porter welfare checks, and contract transparency from Kathmandu.",
      "He leads select autumn Thorong La and Manaslu departures personally each season.",
    ],
    bioParagraphsHe: [
      "לאחר שהוביל מעל 75 מסלולי סובב אנאפורנה ומנאסלו, ביקאש מרכז את רענוני המדריכים, בקרת רווחת הסבלים ושקיפות החוזים בקטמנדו.",
      "בכל עונה הוא מוביל אישית מספר יציאות נבחרות למעבר תורונג לה ולמנאסלו.",
    ],
    traits: [
      {
        labelEn: "Pacing style",
        labelHe: "סגנון קצב",
        valueEn: "Structured & circuit-tested",
        valueHe: "מאורגן ומותאם למעגלים",
      },
      {
        labelEn: "Ops focus",
        labelHe: "דגש תפעולי",
        valueEn: "Porter welfare & safety",
        valueHe: "רווחת סבלים ובטיחות",
      },
      {
        labelEn: "Primary regions",
        labelHe: "אזורים מרכזיים",
        valueEn: "Annapurna · Manaslu · Khumbu",
        valueHe: "אנאפורנה · מנאסלו · חומבו",
      },
    ],
    videoMeta: {
      locationEn: "Recorded in Thamel briefing room · illustrative preview",
      locationHe: "צולם בחדר התדריכים בטאמל · תצוגה להמחשה",
      duration: "01:48",
      titleEn: "Inside our Kathmandu briefing & scale check",
      titleHe: "מאחורי הקלעים של התדריך ובדיקת המשקל",
      subtitleEn: "How duffels are paired 1:2 and how Thorong La weather windows are managed.",
      subtitleHe: "איך מחלקים תיקים ביחס 1:2 ואיך מנהלים חלונות מזג אוויר בתורונג לה.",
    },
    certifications: [
      {
        nameEn: "Trekking Guide Licence",
        nameHe: "רישיון מדריך טרקים",
        issuerEn: "Govt. of Nepal / DoT",
        issuerHe: "משרד התיירות הנפאלי (DoT)",
        refPlaceholder: "[Licence No.]",
        refreshEn: "[to supply]",
        refreshHe: "[לאספקה]",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "NMA Trekking Leadership",
        nameHe: "הסמכת הובלה NMA",
        issuerEn: "Nepal Mountaineering Assoc.",
        issuerHe: "איגוד המטפסים הנפאלי",
        refPlaceholder: "[NMA ID]",
        refreshEn: "Annual renewal",
        refreshHe: "חידוש שנתי",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "Wilderness First Responder (WFR)",
        nameHe: "עזרה ראשונה בשטח (WFR)",
        issuerEn: "Wilderness Med. [provider]",
        issuerHe: "רפואת שטח [ספק]",
        refPlaceholder: "[Cert ID]",
        refreshEn: "Apr 2028",
        refreshHe: "אפריל 2028",
        statusEn: "Current*",
        statusHe: "בתוקף*",
        tone: "ok",
      },
    ],
    departures: [
      {
        tripSlug: "annapurna-circuit",
        titleEn: "Annapurna Circuit & Thorong La",
        titleHe: "סובב אנאפורנה ומעבר תורונג לה",
        metaEn: "12 days · max 5,416 m · Manang rest day",
        metaHe: "12 ימים · שיא 5,416 m · יום מנוחה במאנאנג",
        dates: "03–14 Nov 2027",
        styleEn: "Small group · EN",
        styleHe: "קבוצה קטנה · אנגלית",
        priceUsd: 1140,
        seatsLeft: 5,
        seatsTotal: 12,
      },
    ],
    reviews: [
      {
        id: "bikash-rev-1",
        rating: 5,
        tripTag: "Annapurna · Oct 2026",
        persona: "first-trek",
        quoteEn:
          "“Watched the duffel bags get weighed at the trailhead exactly as promised. Clear briefing, fair porters, and calm decision-making over Thorong La.”",
        quoteHe:
          "״ראינו במו עינינו את שקילת התיקים בתחילת השביל בדיוק כפי שהובטח. תדריך ברור, סבלים מוגנים והובלה שקטה בתורונג לה.״",
        authorEn: "Martin K., 46",
        authorHe: "מרטין ק., 46",
        contextEn: "Zurich · group trekker",
        contextHe: "ציריך · מטייל בקבוצה",
        mentionsEn: "Porter cap · transparency",
        mentionsHe: "מגבלת משקל · שקיפות",
      },
    ],
  },
  {
    slug: "dawa-l",
    portraitKey: "dawa",
    nameEn: "Dawa L.",
    nameHe: "דאווה ל. (Dawa L.)",
    roleBadgeEn: "Hebrew & Family Lead",
    roleBadgeHe: "מדריך דובר עברית ומשפחות",
    baseEn: "Kathmandu / Namche",
    baseHe: "קטמנדו / נמצ׳ה",
    regions: ["everest", "langtang", "annapurna"],
    regionsLabelEn: "Everest · Poon Hill · Langtang",
    regionsLabelHe: "אוורסט · פון היל · לנגטנג",
    yearsExp: 6,
    treksLed: 34,
    maxAltMeters: 5364,
    regionsCount: 3,
    ratingSample: "4.8",
    reviewsCountSample: 19,
    languages: [
      { code: "en", labelEn: "English (Fluent)", labelHe: "אנגלית (שוטפת)" },
      { code: "he", labelEn: "עברית conversational", labelHe: "עברית שיחתית", isHebrew: true },
      { code: "ne", labelEn: "Nepali (Native)", labelHe: "נפאלית (שפת אם)" },
    ],
    certTags: ["govt", "wfr"],
    certLabelsEn: ["Govt. Licensed", "WFR"],
    certLabelsHe: ["רישיון ממשלתי", "WFR"],
    shortBioEn:
      "Leads family and beginner-friendly itineraries with clear evening briefings, Hebrew coordination, and zero rush on acclimatisation days.",
    shortBioHe:
      "מוביל מסלולים למשפחות ולמתחילים עם תדריכי ערב ברורים, תיאום בעברית וללא לחץ בימי ההתאקלמות.",
    heroQuoteEn:
      "“Families and first-timers don't need bravado — they need clear answers, warm dining rooms, and steady confidence every morning.”",
    heroQuoteHe:
      "״משפחות ומטיילים בטרק ראשון לא צריכים דאווין — הם צריכים תשובות ברורות, חדר אוכל חם וביטחון שקט כל בוקר.״",
    philosophyTitleEn: "Clear expectations and calm energy for families & first treks.",
    philosophyTitleHe: "תיאום ציפיות ברור ואנרגיה רגועה למשפחות וטרק ראשון.",
    pullQuoteEn:
      "“When parents and teens both enjoy the afternoon tea break, you know the pace is right.”",
    pullQuoteHe:
      "״כשהורים ומתבגרים נהנים יחד מהפסקת התה של אחר הצהריים, סימן שהקצב מדויק.״",
    bioParagraphsEn: [
      "Dawa bridges Kathmandu logistics and trail guiding, helping Israeli and international families plan kosher dry supplies, pre-trek gear rentals in Thamel, and comfortable pacing.",
      "With WFR certification and six steady mountain seasons, he keeps communication clear before, during, and after every trek.",
    ],
    bioParagraphsHe: [
      "דאווה מחבר בין הלוגיסטיקה בקטמנדו להובלה בשטח, ועוזר למשפחות ישראליות ובינלאומיות לתאם מצרכים כשרים, השכרת ציוד בטאמל וקצב נוח.",
      "עם הסמכת WFR ושש עונות שטח יציבות, התקשורת איתו נשארת ברורה לפני הטרק, במהלכו ואחריו.",
    ],
    traits: [
      {
        labelEn: "Pacing style",
        labelHe: "סגנון קצב",
        valueEn: "Family & beginner friendly",
        valueHe: "מותאם למשפחות ומתחילים",
      },
      {
        labelEn: "Coordination",
        labelHe: "תיאום",
        valueEn: "Hebrew & English briefings",
        valueHe: "תדריך בעברית ובאנגלית",
      },
      {
        labelEn: "Primary regions",
        labelHe: "אזורים מרכזיים",
        valueEn: "Everest · Langtang · Poon Hill",
        valueHe: "אוורסט · לנגטנג · פון היל",
      },
    ],
    videoMeta: {
      locationEn: "Recorded in Kathmandu · illustrative preview",
      locationHe: "צולם בקטמנדו · תצוגה להמחשה",
      duration: "01:24",
      titleEn: "Packing & briefing tips with Dawa",
      titleHe: "טיפים לאריזה ותדריך עם דאווה",
      subtitleEn: "What to rent in Thamel versus what to pack from home.",
      subtitleHe: "מה כדאי לשכור בטאמל ומה חייבים להביא מהבית.",
    },
    certifications: [
      {
        nameEn: "Trekking Guide Licence",
        nameHe: "רישיון מדריך טרקים",
        issuerEn: "Govt. of Nepal / DoT",
        issuerHe: "משרד התיירות הנפאלי (DoT)",
        refPlaceholder: "[Licence No.]",
        refreshEn: "[to supply]",
        refreshHe: "[לאספקה]",
        statusEn: "Active*",
        statusHe: "פעיל*",
        tone: "ok",
      },
      {
        nameEn: "Wilderness First Responder (WFR)",
        nameHe: "עזרה ראשונה בשטח (WFR)",
        issuerEn: "Wilderness Med. [provider]",
        issuerHe: "רפואת שטח [ספק]",
        refPlaceholder: "[Cert ID]",
        refreshEn: "Nov 2027",
        refreshHe: "נובמבר 2027",
        statusEn: "Current*",
        statusHe: "בתוקף*",
        tone: "ok",
      },
    ],
    departures: [
      {
        tripSlug: "langtang-valley",
        titleEn: "Langtang Valley — Sukkot Family Group",
        titleHe: "עמק לנגטנג — קבוצת משפחות סוכות",
        metaEn: "8 days · max 4,773 m · quiet Shabbat in Kyanjin",
        metaHe: "8 ימים · שיא 4,773 m · שבת שקטה בקיאנג׳ין",
        dates: "12–19 Oct 2027",
        styleEn: "Hebrew & English",
        styleHe: "עברית ואנגלית",
        priceUsd: 890,
        seatsLeft: 5,
        seatsTotal: 10,
      },
    ],
    reviews: [
      {
        id: "dawa-rev-1",
        rating: 5,
        tripTag: "Langtang · Apr 2026",
        persona: "israeli",
        quoteEn:
          "“Dawa helped us pick the exact dry supplies in Kathmandu before Passover and kept the pace enjoyable for both parents and teenagers.”",
        quoteHe:
          "״דאווה עזר לנו להצטייד בקטמנדו לפני פסח ושמר על קצב נעים שהתאים גם להורים וגם למתבגרים.״",
        authorEn: "Eli & Tamar S., 44",
        authorHe: "אלי ותמר ש., 44",
        contextEn: "Jerusalem · family trek",
        contextHe: "ירושלים · טיול משפחתי",
        mentionsEn: "Family · Hebrew",
        mentionsHe: "משפחות · עברית",
      },
    ],
  },
];

export function getSampleGuides(): SampleGuideProfile[] {
  return SAMPLE_GUIDES;
}

export function getSampleGuideBySlug(
  slug: string,
): SampleGuideProfile | undefined {
  return SAMPLE_GUIDES.find((g) => g.slug === slug);
}

export function getLocalizedGuideText(
  locale: Locale,
  en: string,
  he: string,
): string {
  return locale === "he" ? he : en;
}
