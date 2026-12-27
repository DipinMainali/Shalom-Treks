import type { Locale } from "@/lib/i18n/config";

export interface PortalCopy {
  heroChips: {
    verified: string;
    privacy: string;
    liveStatus: string;
  };
  timelineTitle: string;
  timelineSubtitle: string;
  sampleHintTitle: string;
  sampleHintDesc: string;
  dashboard: {
    paymentSplitTitle: string;
    paymentPaidLabel: string;
    paymentBalanceLabel: string;
    paymentUsdNote: string;
    readinessTitle: string;
    readinessSubtitle: string;
    packingCardTitle: string;
    packingCardDesc: string;
    packingCardCta: string;
    readinessCardTitle: string;
    readinessCardDesc: string;
    readinessCardCta: string;
    safetyCardTitle: string;
    safetyCardDesc: string;
    safetyCardCta: string;
    docsTitle: string;
    docsPassportLabel: string;
    docsPassportDesc: string;
    docsInsuranceLabel: string;
    docsInsuranceDesc: string;
    docsPermitsLabel: string;
    docsPermitsDesc: string;
    proposedSectionTitle: string;
    proposedBadge: string;
    trackerTitle: string;
    trackerDesc: string;
    trackerCta: string;
    familyShareTitle: string;
    familyShareDesc: string;
    familyShareCta: string;
  };
}

const en: PortalCopy = {
  heroChips: {
    verified: "Reference + Email Verification",
    privacy: "Sensitive PII Omitted",
    liveStatus: "Live Ledger Totals",
  },
  timelineTitle: "Journey Milestone Progress",
  timelineSubtitle:
    "Live status progression derived directly from your quote or booking record.",
  sampleHintTitle: "How references look",
  sampleHintDesc:
    "Quotations start with ST- (e.g. ST-ANN-789) and confirmed bookings start with BK- (e.g. BK-ANN-2026-001).",
  dashboard: {
    paymentSplitTitle: "Payment Progress (USD)",
    paymentPaidLabel: "Paid",
    paymentBalanceLabel: "Remaining Balance",
    paymentUsdNote: "All totals and balances settle strictly in USD.",
    readinessTitle: "Pre-Trek Readiness & Prep Tools",
    readinessSubtitle:
      "Prepare your gear, fitness pacing, and high-altitude safety checklist.",
    packingCardTitle: "Interactive Packing List",
    packingCardDesc: "7-category duffel checklist (10 kg porter cap) & Thamel rentals.",
    packingCardCta: "Open Packing List",
    readinessCardTitle: "8-Week Readiness Plan",
    readinessCardDesc: "Self-check score and printable stair/pack training grid.",
    readinessCardCta: "Open Readiness",
    safetyCardTitle: "Altitude & AMS Protocol",
    safetyCardDesc: "Nightly SpO2 checks, sleeping altitude caps, and rescue flow.",
    safetyCardCta: "View Safety Center",
    docsTitle: "Document Prep Checklist",
    docsPassportLabel: "Passport Validity (≥ 6 months)",
    docsPassportDesc: "Required for Lukla flight manifests and park permits.",
    docsInsuranceLabel: "6,000 m Rescue Insurance",
    docsInsuranceDesc: "Must cover helicopter evacuation in Nepal.",
    docsPermitsLabel: "Sagarmatha / ACAP / TIMS Permits",
    docsPermitsDesc: "Prepared by Kathmandu ops prior to trailhead departure.",
    proposedSectionTitle: "Upcoming Portal Capabilities (Preview)",
    proposedBadge: "Proposed",
    trackerTitle: "Live Trail Tracker Preview (O1)",
    trackerDesc: "Interactive day-by-day camp progress & evening SpO2 concept.",
    trackerCta: "Preview Live Tracker",
    familyShareTitle: "Family Reassurance Link (O2)",
    familyShareDesc: "Calm read-only evening camp check-in view for family at home.",
    familyShareCta: "Preview Family Share",
  },
};

const he: PortalCopy = {
  heroChips: {
    verified: "אימות אסמכתא + אימייל",
    privacy: "ללא חשיפת פרטים אישיים רגישים",
    liveStatus: "נתוני תשלום עדכניים",
  },
  timelineTitle: "התקדמות שלבי ההזמנה",
  timelineSubtitle:
    "מעקב שלבים חי המבוסס ישירות על רשומת הצעת המחיר או ההזמנה שלכם.",
  sampleHintTitle: "מבנה קוד האסמכתא",
  sampleHintDesc:
    "הצעות מחיר מתחילות ב-ST- (לדוגמה ST-ANN-789) והזמנות מתחילות ב-BK- (לדוגמה BK-ANN-2026-001).",
  dashboard: {
    paymentSplitTitle: "התקדמות תשלום (USD)",
    paymentPaidLabel: "שולם",
    paymentBalanceLabel: "יתרה לתשלום",
    paymentUsdNote: "כל הסכומים והיתרות מחושבים וננעלים בדולר ארה״ב (USD).",
    readinessTitle: "מוכנות ליציאה וכלים להכנה",
    readinessSubtitle:
      "הכינו מראש ציוד, תכנית אימונים ופרוטוקול בטיחות לגובה רב.",
    packingCardTitle: "רשימת ציוד אינטראקטיבית",
    packingCardDesc: "צ׳ק-ליסט בן 7 קטגוריות (תקרת 10 ק״ג לסבל) והשכרה בטאמל.",
    packingCardCta: "פתיחת רשימת ציוד",
    readinessCardTitle: "תכנית מוכנות ל-8 שבועות",
    readinessCardDesc: "בדיקה עצמית ומדריך אימונים והסתגלות הניתן להדפסה.",
    readinessCardCta: "לבדיקת מוכנות",
    safetyCardTitle: "בטיחות בגובה ו-AMS",
    safetyCardDesc: "בדיקות SpO2 יומיות, מגבלת עליית שינה ונוהל חילוץ.",
    safetyCardCta: "למרכז הבטיחות",
    docsTitle: "רשימת הכנת מסמכים",
    docsPassportLabel: "תוקף דרכון (מעל 6 חודשים)",
    docsPassportDesc: "נדרש לרשימות טיסה ללוקלה ולהנפקת אישורי שמורה.",
    docsInsuranceLabel: "ביטוח חילוץ עד 6,000 מ׳",
    docsInsuranceDesc: "חייב לכלול פינוי מוסק בנפאל.",
    docsPermitsLabel: "אישורי כניסה וטרק בנפאל",
    docsPermitsDesc: "מוכנים על ידי צוות קטמנדו לפני היציאה לשביל.",
    proposedSectionTitle: "יכולות פורטל עתידיות (תצוגה מקדימה)",
    proposedBadge: "מוצע",
    trackerTitle: "תצוגת מעקב יומי על השביל (O1)",
    trackerDesc: "קונספט אינטראקטיבי של התקדמות יומית ומדידת SpO2 בערב.",
    trackerCta: "לתצוגת המעקב",
    familyShareTitle: "קישור עדכון שקט למשפחה (O2)",
    familyShareDesc: "תצוגה רגועה לקריאה בלבד עבור ההורים והמשפחה בארץ.",
    familyShareCta: "לתצוגת שיתוף למשפחה",
  },
};

export function getPortalCopy(locale: Locale): PortalCopy {
  return locale === "he" ? he : en;
}
