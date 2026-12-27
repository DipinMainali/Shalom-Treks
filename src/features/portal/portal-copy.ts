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
};

export function getPortalCopy(locale: Locale): PortalCopy {
  return locale === "he" ? he : en;
}
