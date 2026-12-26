import type { Locale } from "@/lib/i18n/config";
import type { PortalLookupSummary } from "./types";

export type TimelineStepState =
  | "completed"
  | "current"
  | "upcoming"
  | "attention";

export interface PortalTimelineStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  state: TimelineStepState;
}

export function buildPortalTimeline(
  summary: PortalLookupSummary,
  locale: Locale,
  now = new Date(),
): PortalTimelineStep[] {
  const isHe = locale === "he";

  if (summary.kind === "QUOTE") {
    const validUntilDate = summary.validUntil
      ? new Date(summary.validUntil)
      : null;
    const isExpired =
      summary.status === "EXPIRED" ||
      (validUntilDate !== null && now > validUntilDate);

    if (summary.status === "ACCEPTED") {
      return [
        {
          id: "request",
          stepNumber: 1,
          title: isHe ? "הבקשה נקלטה" : "Route Configured",
          description: isHe
            ? "פרטי המסלול והקבוצה תועדו במערכת."
            : "Route parameters and party count recorded.",
          state: "completed",
        },
        {
          id: "issued",
          stepNumber: 2,
          title: isHe ? "הצעה הונפקה וננעלה" : "Official Quote Issued",
          description: isHe
            ? "תמונת מצב מחייבת בדולר ננעלה."
            : "Locked USD snapshot generated.",
          state: "completed",
        },
        {
          id: "accepted",
          stepNumber: 3,
          title: isHe ? "אושרה על ידי המטייל" : "Traveler Accepted",
          description: isHe
            ? "אישרתם את ההצעה ואת תנאי המסלול."
            : "You approved the itinerary and pricing.",
          state: "completed",
        },
        {
          id: "booking",
          stepNumber: 4,
          title: isHe ? "הזמנה ומקדמת אישורים" : "Permit Deposit Booking",
          description: isHe
            ? "פתחו את עמוד ההזמנה לתשלום מקדמה."
            : "Open booking checkout to secure permits.",
          state: "current",
        },
      ];
    }

    if (
      isExpired ||
      summary.status === "REJECTED" ||
      summary.status === "SUPERSEDED"
    ) {
      const attentionTitle =
        summary.status === "REJECTED"
          ? isHe
            ? "ההצעה נדחתה"
            : "Quote Declined"
          : summary.status === "SUPERSEDED"
            ? isHe
              ? "הוחלפה בגרסה חדשה"
              : "Superseded Version"
            : isHe
              ? "תוקף ההצעה פג"
              : "Quote Expired";

      const attentionDesc =
        summary.status === "REJECTED"
          ? isHe
            ? "ניתן ליצור הצעה חדשה בכל עת בבונה המסלולים."
            : "Start a new customized quote anytime in Trip Builder."
          : summary.status === "SUPERSEDED"
            ? isHe
              ? "גרסה מעודכנת יותר החליפה אסמכתא זו."
              : "A newer revision replaced this quote snapshot."
            : isHe
              ? "תוקף 14 הימים הסתיים — בקשו עדכון מהצוות."
              : "The 14-day lock window ended — request a refresh.";

      return [
        {
          id: "request",
          stepNumber: 1,
          title: isHe ? "הבקשה נקלטה" : "Route Configured",
          description: isHe
            ? "פרטי המסלול והקבוצה תועדו."
            : "Route and party details logged.",
          state: "completed",
        },
        {
          id: "issued",
          stepNumber: 2,
          title: isHe ? "הצעה הונפקה" : "Official Quote Issued",
          description: isHe
            ? "הופקה תמונת מצב תמחירית."
            : "Price snapshot was issued.",
          state: "completed",
        },
        {
          id: "attention",
          stepNumber: 3,
          title: attentionTitle,
          description: attentionDesc,
          state: "attention",
        },
        {
          id: "booking",
          stepNumber: 4,
          title: isHe ? "הזמנה ומקדמה" : "Permit Deposit Booking",
          description: isHe
            ? "נדרשת הצעה פעילה לפני הזמנה."
            : "Active quote required before booking.",
          state: "upcoming",
        },
      ];
    }

    const isChangesRequested = summary.status === "CHANGES_REQUESTED";

    return [
      {
        id: "request",
        stepNumber: 1,
        title: isHe ? "הבקשה נקלטה" : "Route Configured",
        description: isHe
          ? "פרטי המסלול והקבוצה תועדו."
          : "Route and party details logged.",
        state: "completed",
      },
      {
        id: "issued",
        stepNumber: 2,
        title: isHe ? "הצעה הונפקה וננעלה" : "Official Quote Issued",
        description: isHe
          ? "תמחור נעול בדולר זמין לעיון."
          : "Locked USD quote ready for review.",
        state: "completed",
      },
      {
        id: "review",
        stepNumber: 3,
        title: isChangesRequested
          ? isHe
            ? "בבדיקת שינויים"
            : "Revision Under Review"
          : isHe
            ? "ממתין לאישורכם"
            : "Awaiting Your Review",
        description: isChangesRequested
          ? isHe
            ? "הצוות בקטמנדו מכין גרסה מתוקנת."
            : "Kathmandu team is preparing a revised version."
          : isHe
            ? "אשרו את ההצעה או בקשו התאמות."
            : "Accept the quote or request changes.",
        state: "current",
      },
      {
        id: "booking",
        stepNumber: 4,
        title: isHe ? "הזמנה ומקדמת אישורים" : "Permit Deposit Booking",
        description: isHe
          ? "לאחר האישור עוברים להפקדת מקדמה."
          : "Proceed to deposit checkout once accepted.",
        state: "upcoming",
      },
    ];
  }

  // BOOKING timeline
  const paid = summary.paidAmountCents ?? 0;
  const balance = summary.balanceDueCents ?? summary.totalAmountCents;
  const isCancelled = summary.status === "CANCELLED";
  const isConfirmed = summary.status === "CONFIRMED" || paid > 0;
  const isPaidInFull = isConfirmed && balance <= 0;

  if (isCancelled) {
    return [
      {
        id: "locked",
        stepNumber: 1,
        title: isHe ? "הצעה ננעלה" : "Quote Locked",
        description: isHe
          ? "המחיר והמסלול תועדו."
          : "Quote snapshot archived.",
        state: "completed",
      },
      {
        id: "registered",
        stepNumber: 2,
        title: isHe ? "הזמנה נרשמה" : "Booking Registered",
        description: isHe
          ? "רשומת ההזמנה נפתחה."
          : "Booking record was created.",
        state: "completed",
      },
      {
        id: "cancelled",
        stepNumber: 3,
        title: isHe ? "ההזמנה בוטלה" : "Booking Cancelled",
        description: isHe
          ? "פנו לצוות בקטמנדו לבירור החזר או תאריך חלופי."
          : "Contact Kathmandu operations for refund or rebooking status.",
        state: "attention",
      },
    ];
  }

  return [
    {
      id: "locked",
      stepNumber: 1,
      title: isHe ? "הצעה ננעלה" : "Quote Locked",
      description: isHe
        ? "תמחור מובטח בדולר אושר."
        : "Locked USD quote confirmed.",
      state: "completed",
    },
    {
      id: "registered",
      stepNumber: 2,
      title: isHe ? "רישום הזמנה" : "Booking Registered",
      description: isHe
        ? "מועד היציאה והמטיילים נקלטו."
        : "Traveler count and target date recorded.",
      state: "completed",
    },
    {
      id: "deposit",
      stepNumber: 3,
      title: isHe ? "מקדמת אישורים" : "Permit Deposit",
      description: isConfirmed
        ? isHe
          ? "המקדמה התקבלה — האישורים בהכנה."
          : "Deposit recorded — permits in progress."
        : isHe
          ? "ממתין להשלמת תשלום המקדמה."
          : "Awaiting initial deposit authorization.",
      state: isConfirmed ? "completed" : "current",
    },
    {
      id: "balance",
      stepNumber: 4,
      title: isHe ? "סילוק יתרה" : "Balance Settlement",
      description: isPaidInFull
        ? isHe
          ? "היתרה שולמה במלואה."
          : "Full balance settled."
        : isHe
          ? "היתרה לתשלום עד 14 יום לפני היציאה."
          : "Remaining balance due 14 days prior.",
      state: isPaidInFull ? "completed" : isConfirmed ? "current" : "upcoming",
    },
    {
      id: "ready",
      stepNumber: 5,
      title: isHe ? "מוכנים לשביל" : "Expedition Ready",
      description: isHe
        ? "תדריך בקטמנדו ויציאה למסלול."
        : "Kathmandu briefing & trail departure.",
      state: isPaidInFull ? "current" : "upcoming",
    },
  ];
}
