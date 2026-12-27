"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Locale } from "@/lib/i18n/config";
import { formatMoney, createMoney, CurrencyCode } from "@/lib/money/currency";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import {
  createBookingAction,
  processSandboxPaymentAction,
} from "@/features/bookings/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  CreditCard,
  Download,
  Building2,
  Lock,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Mountain,
  Check,
  HeartPulse,
  Plus,
  Compass,
  Backpack,
  Share2,
} from "lucide-react";

export interface BookingQuoteData {
  reference: string;
  tripTitle: string;
  currency: string;
  travelersCount: number;
  durationDays: number;
  netTotalCents: number;
  depositPercent?: number;
  departureId?: string;
  prefilledDepartureDate?: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    country?: string | null;
  };
}

export interface ExistingBookingData {
  reference: string;
  status: string;
  tripTitle: string;
  currency: string;
  travelersCount: number;
  departureDate: string;
  totalAmountCents: number;
  depositAmountCents: number;
  paidAmountCents: number;
  balanceDueCents: number;
  paymentOption: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
}

interface BookingCheckoutClientProps {
  locale: Locale;
  quote?: BookingQuoteData;
  existingBooking?: ExistingBookingData;
  backendApiEnabled?: boolean;
  bookingToken?: string;
  messages: {
    bookingTitle: string;
    bookingSubtitle: string;
    bookingDepartureDate: string;
    bookingEmergencyContact: string;
    bookingPassportNumber: string;
    bookingPassportExpiry: string;
    bookingPassportNationality: string;
    bookingDepositOption: string;
    bookingDepositDesc: string;
    bookingFullOption: string;
    bookingDueToday: string;
    bookingBalanceDue: string;
    bookingSubmitBtn: string;
    bookingConfirmedTitle: string;
    bookingConfirmedDesc: string;
    bookingRefLabel: string;
    bookingStatusConfirmed: string;
    bookingStatusPending: string;
    bookingPaymentReceipt: string;
    bookingSandboxNotice: string;
    closeBtn: string;
  };
}

export function BookingCheckoutClient({
  locale,
  quote,
  existingBooking: initialBooking,
  backendApiEnabled = false,
  bookingToken,
  messages,
}: BookingCheckoutClientProps) {
  const isHe = locale === "he";

  // State for created or existing booking
  const [activeBooking, setActiveBooking] =
    useState<ExistingBookingData | null>(initialBooking || null);

  // Form states (if creating new booking from quote)
  const [departureDate, setDepartureDate] = useState(
    quote?.prefilledDepartureDate || "",
  );
  const [paymentOption, setPaymentOption] = useState<
    "DEPOSIT_ONLY" | "FULL_PAYMENT"
  >("DEPOSIT_ONLY");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [emergencyRelationship, setEmergencyRelationship] = useState(
    isHe ? "משפחה" : "Family",
  );
  const [passportNumber, setPassportNumber] = useState("");
  const [passportExpiry, setPassportExpiry] = useState("");
  const [passportNationality, setPassportNationality] = useState(
    isHe ? "ישראל" : "Israel",
  );
  const [specialRequests, setSpecialRequests] = useState("");

  // Payment form states
  const sandboxMethods = isHe
    ? [
        {
          value: "Visa Test (•••• 4242) - Instant Permit Confirmation",
          label: "ויזה לבדיקה (4242 ••••) - אישור מיידי של ההיתרים",
        },
        {
          value: "MasterCard Test (•••• 5555) - Multi-Currency Settlement",
          label: "מאסטרקארד לבדיקה (5555 ••••) - סליקה בינלאומית",
        },
        {
          value: "Direct Bank Transfer / SWIFT Wire Allocation",
          label: "העברה בנקאית ישירה / SWIFT",
        },
      ]
    : [
        {
          value: "Visa Test (•••• 4242) - Instant Permit Confirmation",
          label: "Visa Test (•••• 4242) - Instant Permit Confirmation",
        },
        {
          value: "MasterCard Test (•••• 5555) - Multi-Currency Settlement",
          label: "MasterCard Test (•••• 5555) - Multi-Currency Settlement",
        },
        {
          value: "Direct Bank Transfer / SWIFT Wire Allocation",
          label: "Direct Bank Transfer / SWIFT Wire Allocation",
        },
      ];
  const [simulatedCard, setSimulatedCard] = useState(sandboxMethods[0].value);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [paymentSuccessRef, setPaymentSuccessRef] = useState<string | null>(
    null,
  );
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);

  const currency = (activeBooking?.currency ||
    quote?.currency ||
    "USD") as CurrencyCode;
  const totalAmountCents =
    activeBooking?.totalAmountCents || quote?.netTotalCents || 0;
  const depositPercent = quote?.depositPercent ?? 20;
  const depositAmountCents =
    activeBooking?.depositAmountCents ||
    Math.round((totalAmountCents * depositPercent) / 100);
  const dueTodayCents =
    activeBooking?.status === "CONFIRMED"
      ? activeBooking.balanceDueCents
      : paymentOption === "FULL_PAYMENT"
        ? totalAmountCents
        : depositAmountCents;

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote) return;
    setError(null);

    startTransition(async () => {
      const res = await createBookingAction(
        {
          quoteReference: quote.reference,
          departureDate,
          departureId: quote.departureId,
          paymentOption,
          specialRequests: specialRequests.trim() || undefined,
          emergencyContactName: emergencyName,
          emergencyContactPhone: emergencyPhone,
          emergencyRelationship,
          passportNumber,
          passportExpiry: passportExpiry || undefined,
          passportNationality,
        },
        locale,
      );

      if (res.success && res.data) {
        setActiveBooking({
          reference: res.data.bookingReference,
          status: res.data.status,
          tripTitle: quote.tripTitle,
          currency: res.data.currency,
          travelersCount: quote.travelersCount,
          departureDate,
          totalAmountCents: res.data.totalAmountCents,
          depositAmountCents: res.data.depositAmountCents,
          paidAmountCents: 0,
          balanceDueCents: res.data.totalAmountCents,
          paymentOption,
          customer: {
            name: quote.customer.name,
            email: quote.customer.email,
            phone: quote.customer.phone,
          },
        });
      } else {
        setError(
          res.error ||
            (isHe ? "יצירת ההזמנה נכשלה." : "Failed to create booking."),
        );
      }
    });
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBooking) return;
    setError(null);

    startTransition(async () => {
      const res = await processSandboxPaymentAction(
        {
          bookingReference: activeBooking.reference,
          paymentOption:
            activeBooking.status === "CONFIRMED"
              ? "FULL_PAYMENT"
              : paymentOption,
          simulatedCard,
        },
        locale,
      );

      if (res.success && res.data) {
        const data = res.data;
        if (data.checkoutUrl) {
          const safeUrl =
            data.checkoutUrl.startsWith("https://") ||
            data.checkoutUrl.startsWith("http://") ||
            data.checkoutUrl.startsWith("/");
          setPaymentSuccessRef(data.paymentReference);
          if (safeUrl) {
            setCheckoutUrl(data.checkoutUrl);
            if (typeof window !== "undefined") {
              window.location.assign(data.checkoutUrl);
            }
          } else {
            setError(
              isHe
                ? "קישור התשלום שהתקבל מהשרת אינו תקין."
                : "Received an invalid checkout URL from the payment service.",
            );
          }
          return;
        }
        setActiveBooking((prev) =>
          prev
            ? {
                ...prev,
                status: data.status,
                paidAmountCents: data.paidAmountCents,
                balanceDueCents: data.balanceDueCents,
              }
            : null,
        );
        setPaymentSuccessRef(data.paymentReference);
      } else {
        setError(
          res.error ||
            (isHe ? "סימולציית התשלום נכשלה." : "Payment simulation failed."),
        );
      }
    });
  };

  const isConfirmed = activeBooking?.status === "CONFIRMED";
  const currentCheckoutStep = isConfirmed ? 4 : activeBooking ? 3 : 1;

  const appendSpecialRequest = (snippet: string) => {
    const trimmed = specialRequests.trim();
    if (trimmed.includes(snippet)) return;
    setSpecialRequests(trimmed ? `${trimmed}\n• ${snippet}` : `• ${snippet}`);
  };

  const dietaryChips = isHe
    ? [
        "סגנון כשר / צמחוני (ללא השגחה בבתי תה)",
        "בירור מארזים יבשים כשרים מקטמנדו",
        "עצירת שבת במקום (ללא הליכה)",
      ]
    : [
        "Kosher-style / vegetarian (no teahouse certification)",
        "Strict kosher dry-pack enquiry from Kathmandu",
        "Shabbat stationary rest stop",
      ];

  const checkoutSteps = isHe
    ? [
        { num: 1, label: "פרטי מטיילים" },
        { num: 2, label: "בטיחות וביטוח" },
        { num: 3, label: "תכנית תשלום" },
        { num: 4, label: "אושר" },
      ]
    : [
        { num: 1, label: "Travellers" },
        { num: 2, label: "Safety & Insurance" },
        { num: 3, label: "Payment Plan" },
        { num: 4, label: "Confirmed" },
      ];

  return (
    <div className="space-y-8">
      {/* Summit Dawn 4-Step Checkout Progress Bar */}
      <nav
        aria-label={isHe ? "התקדמות הזמנה" : "Checkout progress"}
        className="sd-card px-4 py-3.5 sm:px-6"
      >
        <div className="sd-stepper">
          {checkoutSteps.map((step, idx) => {
            const isDone =
              isConfirmed ||
              (currentCheckoutStep === 1 && step.num < 1) ||
              (currentCheckoutStep === 3 && step.num < 3);
            const isCurrent = !isConfirmed && currentCheckoutStep === step.num;
            const isStep2Highlighted =
              currentCheckoutStep === 1 && step.num === 2;

            return (
              <div key={step.num} className="contents">
                <div
                  className={`sd-stepper__item ${
                    isDone
                      ? "is-done"
                      : isCurrent || isStep2Highlighted
                        ? "is-current"
                        : ""
                  }`}
                >
                  <span className="sd-stepper__num">
                    {isDone ? <Check className="size-3.5" /> : step.num}
                  </span>
                  <span className="whitespace-nowrap">{step.label}</span>
                </div>
                {idx < checkoutSteps.length - 1 && (
                  <div
                    className={`sd-stepper__line ${isDone ? "is-done" : ""}`}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {error && (
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--err-bd)] bg-[var(--err-bg)] p-4 text-sm text-[var(--err-fg)]">
          <AlertCircle className="size-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* B4 Celebratory Confirmation State */}
      {isConfirmed && (
        <div className="space-y-8">
          <div className="sd-card overflow-hidden">
            <div
              className="px-6 py-10 text-white sm:px-10 sm:py-12"
              style={{ background: "var(--grad-dawn)" }}
            >
              <div className="mx-auto max-w-2xl text-center">
                <div className="mx-auto flex size-18 items-center justify-center rounded-full bg-[var(--glacier-400)] text-[var(--navy-950)] shadow-[var(--sh-glacier)]">
                  <CheckCircle2 className="size-10" />
                </div>

                <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-wider uppercase text-[var(--glacier-200)]">
                  {isHe ? "הזמנה מאושרת · SANDBOX" : "Booking confirmed · SANDBOX"}
                </span>

                <h2 className="sd-h1 mt-4 text-white">
                  {messages.bookingConfirmedTitle}
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                  {messages.bookingConfirmedDesc}
                </p>

                <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/20 bg-black/35 px-4 py-2 backdrop-blur-md">
                  <bdi
                    dir="ltr"
                    className="sd-mono rounded-full bg-[var(--glacier-400)] px-3 py-1 text-xs font-bold text-[var(--navy-950)]"
                  >
                    {activeBooking?.reference}
                  </bdi>
                  <span className="text-xs font-semibold text-white">
                    {activeBooking?.tripTitle}
                  </span>
                  <span className="text-white/50">·</span>
                  <span className="text-xs text-white/85">
                    {activeBooking?.travelersCount}{" "}
                    {isHe ? "מטיילים" : "travellers"}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Deposit Receipt Summary */}
                <div className="lg:col-span-7">
                  <div className="sd-receipt">
                    <div className="sd-receipt__head">
                      <div>
                        <span className="block text-[11px] font-bold tracking-wider uppercase text-[var(--glacier-400)]">
                          {messages.bookingRefLabel}
                        </span>
                        <bdi dir="ltr" className="sd-mono text-lg font-bold text-white">
                          {activeBooking?.reference}
                        </bdi>
                      </div>
                      <span className="sd-badge sd-badge--ok">
                        <Check className="size-3" />
                        {messages.bookingStatusConfirmed}
                      </span>
                    </div>

                    <div className="sd-receipt__body">
                      {paymentSuccessRef && (
                        <div className="sd-receipt__line">
                          <span className="text-[var(--ink-500)]">
                            {messages.bookingPaymentReceipt}
                          </span>
                          <bdi dir="ltr" className="sd-mono font-semibold text-[var(--navy-900)]">
                            {paymentSuccessRef}
                          </bdi>
                        </div>
                      )}
                      <div className="sd-receipt__line">
                        <span className="text-[var(--ink-500)]">
                          {isHe ? "מסלול וקבוצה" : "Trek & Party"}
                        </span>
                        <span className="font-semibold text-[var(--navy-900)]">
                          {activeBooking?.tripTitle} ({activeBooking?.travelersCount}{" "}
                          {isHe ? "מטיילים" : "pax"})
                        </span>
                      </div>
                      <div className="sd-receipt__line sd-receipt__line--inc">
                        <span>
                          {isHe ? "סכום ששולם (Sandbox)" : "Paid today (Sandbox)"}
                        </span>
                        <bdi dir="ltr" className="sd-mono">
                          {formatMoney(
                            createMoney(activeBooking?.paidAmountCents || 0, currency),
                            locale,
                          )}
                        </bdi>
                      </div>
                    </div>

                    <div className="sd-receipt__total">
                      <div>
                        <span className="block text-sm font-bold text-[var(--navy-900)]">
                          {messages.bookingBalanceDue}
                        </span>
                        <span className="text-[11px] text-[var(--ink-500)]">
                          {isHe ? "תשלום מאושר בדולר ארה״ב (USD)" : "Settled in authoritative USD"}
                        </span>
                      </div>
                      <bdi dir="ltr" className="sd-mono">
                        {formatMoney(
                          createMoney(activeBooking?.balanceDueCents || 0, currency),
                          locale,
                        )}
                      </bdi>
                    </div>
                    <div className="sd-receipt__edge" />
                  </div>
                </div>

                {/* Next Steps & Portal Links */}
                <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                  <div className="sd-card--tint rounded-2xl border border-[var(--glacier-200)] p-5">
                    <span className="sd-eyebrow">
                      {isHe ? "הצעדים הבאים" : "What happens next"}
                    </span>
                    <ol className="sd-timeline mt-4">
                      <li className="sd-tl-item is-now">
                        <span className="sd-tl-item__dot" aria-hidden="true" />
                        <strong className="block text-xs font-bold text-[var(--navy-900)]">
                          {isHe
                            ? "היכרות בוואטסאפ וזום בעברית"
                            : "WhatsApp intro & pre-trek call"}
                        </strong>
                        <span className="mt-0.5 block text-[11px] text-[var(--ink-700)]">
                          {isHe
                            ? "תיאום שיחה של 15 דקות על קצב, ציוד והכנה."
                            : "15-min call on pace, gear rentals, and route pacing."}
                        </span>
                      </li>
                      <li className="sd-tl-item">
                        <span className="sd-tl-item__dot" aria-hidden="true" />
                        <strong className="block text-xs font-bold text-[var(--navy-900)]">
                          {isHe
                            ? "בניית כושר ורשימת ציוד"
                            : "8-week prep & packing checklist"}
                        </strong>
                        <span className="mt-0.5 block text-[11px] text-[var(--ink-700)]">
                          {isHe
                            ? "עברו על רשימת הציוד ומידות השכרה בטאמל."
                            : "Check your interactive packing list and Thamel rentals."}
                        </span>
                      </li>
                      <li className="sd-tl-item">
                        <span className="sd-tl-item__dot" aria-hidden="true" />
                        <strong className="block text-xs font-bold text-[var(--navy-900)]">
                          {isHe
                            ? "בדיקת ביטוח חילוץ 6,000 מ׳"
                            : "6,000 m rescue insurance check"}
                        </strong>
                        <span className="mt-0.5 block text-[11px] text-[var(--ink-700)]">
                          {isHe
                            ? "וודאו כיסוי פינוי מוסק בנפאל לפני היציאה."
                            : "Confirm helicopter evacuation wording 30 days pre-trek."}
                        </span>
                      </li>
                    </ol>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <Link
                      href={`/${locale}/portal`}
                      className="sd-btn sd-btn--ember sd-btn--block"
                    >
                      <span>{isHe ? "פתיחת פורטל המטייל" : "Open Traveler Portal"}</span>
                      <ArrowRight className="size-4 rtl:rotate-180" />
                    </Link>

                    {backendApiEnabled && activeBooking?.reference && (
                      <a
                        href={`/api/bookings/${encodeURIComponent(activeBooking.reference)}/receipt?locale=${locale}${
                          bookingToken
                            ? `&token=${encodeURIComponent(bookingToken)}`
                            : ""
                        }`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sd-btn sd-btn--outline sd-btn--block"
                      >
                        <Download className="size-4 text-[var(--blue-600)]" />
                        <span>
                          {isHe
                            ? "הורדת קבלה רשמית (PDF)"
                            : "Download Receipt PDF"}
                        </span>
                      </a>
                    )}

                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href={`/${locale}/packing-list`}
                        className="sd-btn sd-btn--outline sd-btn--sm"
                      >
                        <Backpack className="size-3.5 text-[var(--blue-600)]" />
                        <span>{isHe ? "רשימת ציוד" : "Packing List"}</span>
                      </Link>
                      <Link
                        href={`/${locale}/readiness`}
                        className="sd-btn sd-btn--outline sd-btn--sm"
                      >
                        <Compass className="size-3.5 text-[var(--blue-600)]" />
                        <span>{isHe ? "בדיקת מוכנות" : "Readiness"}</span>
                      </Link>
                    </div>

                    <Link
                      href={`/${locale}/family-share`}
                      className="sd-btn sd-btn--outline sd-btn--sm sd-btn--block justify-between"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Share2 className="size-3.5 text-[var(--blue-600)]" />
                        <span>{isHe ? "שיתוף שקט למשפחה" : "Family Share Preview"}</span>
                      </span>
                      <span className="sd-proposed-flag">
                        {isHe ? "מוצע" : "Proposed"}
                      </span>
                    </Link>

                    <a
                      href={buildWhatsAppUrl(
                        `Shalom Shalom Treks! My booking ${activeBooking?.reference} for ${activeBooking?.tripTitle} is confirmed. Looking forward to our trek!`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sd-btn sd-btn--navy sd-btn--block"
                    >
                      <MessageCircle className="size-4 text-[var(--glacier-400)]" />
                      <span>
                        {isHe
                          ? "שיחה ישירה בוואטסאפ עם מנהל הטרק"
                          : "WhatsApp Expedition Concierge"}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking Form Or Payment Gateway Session */}
      {!activeBooking ? (
        /* Step 1 & 2: B1 Travellers + B2 Safety & Insurance */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <form
              onSubmit={handleCreateBooking}
              className="space-y-6"
            >
              {/* B1 Card: Traveller & Permit Details */}
              <div className="sd-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                  <div>
                    <span className="sd-eyebrow">
                      {isHe ? "שלב 1 מתוך 4 · פרטי מטיילים" : "Step 1 of 4 · Traveller Details"}
                    </span>
                    <h2 className="sd-h3 mt-1.5 flex items-center gap-2 text-[var(--navy-900)]">
                      <Calendar className="size-5 text-[var(--blue-600)]" />
                      {messages.bookingDepartureDate}
                    </h2>
                  </div>
                  <span className="sd-badge sd-badge--ok">
                    {isHe ? "ללא חיוב כעת" : "Nothing charged today"}
                  </span>
                </div>

                {/* B1 Privacy Micro-copy */}
                <div className="sd-card--tint mt-5 flex items-start gap-3 rounded-xl border border-[var(--glacier-200)] p-3.5 text-xs text-[var(--navy-900)]">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
                  <span>
                    <strong>{isHe ? "מדוע אנו מבקשים פרטי דרכון:" : "Why we ask:"}</strong>{" "}
                    {isHe
                      ? "איות מדויק כפי שמופיע בדרכון נדרש להנפקת אישורי שמורה ורשימות נוסעים בטיסות לוקלה. בשלב זה לא נגבה תשלום בכרטיס."
                      : "Exact passport spelling is required by Nepal trekking permits and Lukla flight manifests. No card details are collected on this step."}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold tracking-wider uppercase text-[var(--navy-900)]">
                      {messages.bookingDepartureDate} *
                    </label>
                    <input
                      type="date"
                      required
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-3 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                    />
                    <span className="mt-1 block text-[11px] text-[var(--ink-500)]">
                      {isHe
                        ? "מומלץ להזמין לפחות 14 יום מראש להבטחת הנפקת אישורי הטרק."
                        : "We recommend booking at least 14 days in advance to secure official trekking permits."}
                    </span>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold tracking-wider uppercase text-[var(--navy-900)]">
                      {messages.bookingEmergencyContact} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={
                        isHe
                          ? "שם מלא: לדוגמה יוסי לוי"
                          : "Name: e.g. Yossi Levi"
                      }
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value)}
                      className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-3 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                    />
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        placeholder={
                          isHe
                            ? "טלפון: +972 50 123 4567"
                            : "Phone: +972 50 123 4567"
                        }
                        value={emergencyPhone}
                        onChange={(e) => setEmergencyPhone(e.target.value)}
                        className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-2.5 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                      />
                      <input
                        type="text"
                        placeholder={
                          isHe
                            ? "קרבה: בן/בת זוג, משפחה"
                            : "Relation: Spouse, Family"
                        }
                        value={emergencyRelationship}
                        onChange={(e) => setEmergencyRelationship(e.target.value)}
                        className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-2.5 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Passport Details for Mountain Permits */}
                <div className="mt-6 border-t border-[var(--line)] pt-6">
                  <h3 className="flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-[var(--navy-900)]">
                    <ShieldCheck className="size-4 text-[var(--blue-600)]" />
                    {isHe
                      ? "רישום רשמי להיתרי טרקים בנפאל"
                      : "Official Nepal Trekker Permits Registration"}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[var(--navy-900)]">
                        {messages.bookingPassportNumber} *
                      </label>
                      <input
                        type="text"
                        required
                        dir="ltr"
                        placeholder={
                          isHe ? "לדוגמה IL 12345678" : "e.g. IL 12345678"
                        }
                        value={passportNumber}
                        onChange={(e) => setPassportNumber(e.target.value)}
                        className="sd-mono w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-2.5 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-[var(--navy-900)]">
                        {messages.bookingPassportExpiry}
                      </label>
                      <input
                        type="date"
                        value={passportExpiry}
                        onChange={(e) => setPassportExpiry(e.target.value)}
                        className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-2.5 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-[var(--navy-900)]">
                        {messages.bookingPassportNationality}
                      </label>
                      <input
                        type="text"
                        value={passportNationality}
                        onChange={(e) => setPassportNationality(e.target.value)}
                        className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-2.5 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Dietary & R-C1 Special Requests */}
                <div className="mt-6 border-t border-[var(--line)] pt-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="block text-xs font-bold tracking-wider uppercase text-[var(--navy-900)]">
                      {isHe
                        ? "הערות מיוחדות / תזונה כשרה / קצב שבת"
                        : "Special Notes / Dietary & Shabbat Preferences"}
                    </label>
                    <span className="text-[11px] text-[var(--ink-500)]">
                      {isHe
                        ? "מטבחי בתי התה משותפים וללא השגחה"
                        : "Teahouses use shared kitchens (no rabbinical certification)"}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dietaryChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => appendSpecialRequest(chip)}
                        className="sd-chip text-xs hover:border-[var(--navy-900)]"
                      >
                        <Plus className="size-3 text-[var(--ember-500)]" />
                        <span>{chip}</span>
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder={
                      isHe
                        ? "לדוגמה: ארוחות צמחוניות / כשרות, תדריך הגעה בעברית, חדר פרטי בנמצ׳ה"
                        : "e.g. Vegetarian/kosher-style meals, Hebrew arrival briefing, private room in Namche"
                    }
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-2.5 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* B2 Card: Safety, 6,000 m Insurance Checklist & Readiness Callout */}
              <div className="sd-card p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                  <div>
                    <span className="sd-eyebrow">
                      {isHe ? "שלב 2 מתוך 4 · בטיחות בגובה וביטוח" : "Step 2 of 4 · Mountain Safety & Insurance"}
                    </span>
                    <h2 className="sd-h3 mt-1.5 flex items-center gap-2 text-[var(--navy-900)]">
                      <HeartPulse className="size-5 text-[var(--ember-500)]" />
                      {isHe
                        ? "רשימת בדיקת ביטוח ומוכנות (ללא לחץ היום)"
                        : "6,000 m Insurance Checklist & Readiness"}
                    </h2>
                  </div>
                  <span className="sd-badge sd-badge--pend">
                    {isHe ? "העלאת פוליסה עד 30 יום לפני היציאה" : "Policy PDF due 30d pre-trek"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: isHe ? "כיסוי גובה עד 6,000 מ׳" : "Altitude cover up to 6,000 m",
                      desc: isHe
                        ? "ביטוח רגיל נעצר לרוב ב-3,000 מ׳ — ודאו הרחבת טרקים בגובה."
                        : "Standard cards cap at 3,000 m; verify high-altitude trekking rider.",
                    },
                    {
                      title: isHe ? "פינוי מוסק (מסוק)" : "Helicopter rescue evacuation",
                      desc: isHe
                        ? "כיסוי פינוי חירום ישיר והתחייבות תשלום מול חברת הביטוח."
                        : "Direct emergency airlift & insurer guarantee-of-payment desk.",
                    },
                    {
                      title: isHe ? "רפואי והטסה ארצה" : "Medical & repatriation",
                      desc: isHe
                        ? "טיפול בבית חולים בקטמנדו והטסה רפואית חזרה הביתה."
                        : "Kathmandu hospital cover + medical flight home if needed.",
                    },
                    {
                      title: isHe ? "נפאל מצוינת במפורש" : "Nepal trekking explicitly named",
                      desc: isHe
                        ? "הנחיות שותפי ביטוח מומלצים:"
                        : "Optional insurer partner list:",
                      placeholder: "[Partner to supply]",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[var(--glacier-200)] bg-[var(--glacier-100)] p-3.5"
                    >
                      <strong className="block text-xs font-bold text-[var(--navy-900)]">
                        {item.title}
                      </strong>
                      <span className="mt-1 block text-[11px] leading-relaxed text-[var(--ink-700)]">
                        {item.desc}{" "}
                        {item.placeholder && (
                          <span className="sd-placeholder">{item.placeholder}</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Plain-language AMS protocol box */}
                <div className="rounded-2xl border border-[var(--warn-bd)] border-s-4 border-s-[var(--ember-500)] bg-[var(--ember-100)]/65 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-xs font-bold text-[var(--navy-900)]">
                      {isHe
                        ? "פרוטוקול בטיחות AMS בגובה (מעל 3,000 מ׳)"
                        : "Plain-Language AMS Protocol (Above 3,000 m)"}
                    </strong>
                    <Link
                      href={`/${locale}/safety`}
                      className="text-[11px] font-bold text-[var(--blue-600)] underline"
                    >
                      {isHe ? "מרכז הבטיחות המלא ←" : "Full Safety Center →"}
                    </Link>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-700)]">
                    {isHe
                      ? "מדידת SpO₂ ומדד Lake Louise כל ערב מעל 3,000 מ׳, עליית שינה מוגבלת (עד 500 מ׳ ביום), והחלטת מדריך לעצור או לרדת למטה היא סופית לטובת בטיחותכם."
                      : "Nightly SpO₂ & Lake Louise checks above 3,000 m, ≤ 500 m sleeping altitude gain per day, and your guide's decision to rest or descend is final for safety."}
                  </p>
                </div>

                {/* Non-shaming Readiness Callout */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--snow)] p-3.5">
                  <div className="text-xs text-[var(--ink-700)]">
                    <strong className="block text-[var(--navy-900)]">
                      {isHe
                        ? "רוצים לבדוק מוכנות פיזית ותכנית אימונים של 8 שבועות?"
                        : "Want an honest fitness self-check or free 8-week prep plan?"}
                    </strong>
                    <span>
                      {isHe
                        ? "ללא מייל חובה — בדקו בקצב שלכם לפני היציאה."
                        : "Zero signup wall — check your pace and pack progression anytime."}
                    </span>
                  </div>
                  <Link
                    href={`/${locale}/readiness`}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    {isHe ? "בדיקת מוכנות" : "Readiness Check"}
                  </Link>
                </div>
              </div>

              {/* Payment Plan Option Selector (B3 preview before booking creation) */}
              <div className="sd-card p-6 sm:p-8">
                <label className="mb-3 block text-sm font-bold text-[var(--navy-900)]">
                  {isHe
                    ? "בחירת אופן תשלום (מחיר סופי זהה בדולר ארה״ב)"
                    : "Choose Payment Plan (Same all-in USD total)"}
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentOption("DEPOSIT_ONLY")}
                    className={`rounded-2xl border p-4 text-start transition-all ${
                      paymentOption === "DEPOSIT_ONLY"
                        ? "border-[var(--navy-900)] bg-[var(--snow)] ring-2 ring-[var(--navy-900)]/10 shadow-xs"
                        : "border-[var(--line)] bg-white hover:border-[var(--blue-600)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[var(--navy-900)]">
                        {messages.bookingDepositOption}
                      </span>
                      {paymentOption === "DEPOSIT_ONLY" && (
                        <CheckCircle2 className="size-4 text-[var(--blue-600)]" />
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
                      {messages.bookingDepositDesc}
                    </p>
                    <bdi dir="ltr" className="sd-mono mt-3 inline-block text-base font-bold text-[var(--navy-900)]">
                      {formatMoney(
                        createMoney(depositAmountCents, currency),
                        locale,
                      )}
                    </bdi>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentOption("FULL_PAYMENT")}
                    className={`rounded-2xl border p-4 text-start transition-all ${
                      paymentOption === "FULL_PAYMENT"
                        ? "border-[var(--navy-900)] bg-[var(--snow)] ring-2 ring-[var(--navy-900)]/10 shadow-xs"
                        : "border-[var(--line)] bg-white hover:border-[var(--blue-600)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[var(--navy-900)]">
                        {messages.bookingFullOption}
                      </span>
                      {paymentOption === "FULL_PAYMENT" && (
                        <CheckCircle2 className="size-4 text-[var(--blue-600)]" />
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
                      {isHe
                        ? "שלמו 100% מראש לשקט נפשי מלא לפני היציאה לנפאל."
                        : "Pay 100% upfront for complete peace of mind before traveling to Nepal."}
                    </p>
                    <bdi dir="ltr" className="sd-mono mt-3 inline-block text-base font-bold text-[var(--navy-900)]">
                      {formatMoney(
                        createMoney(totalAmountCents, currency),
                        locale,
                      )}
                    </bdi>
                  </button>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    type="submit"
                    variant="ember"
                    disabled={isPending}
                    className="h-12 w-full rounded-full font-bold shadow-[var(--sh-ember)] sm:w-auto sm:px-8"
                  >
                    <Lock className="me-2 size-4" />
                    {isPending
                      ? isHe
                        ? "יוצר הזמנה..."
                        : "Generating Booking..."
                      : messages.bookingSubmitBtn}
                  </Button>
                </div>
              </div>
            </form>
          </div>

          {/* Right Sticky Summit Dawn Receipt Column */}
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
            <div className="sd-receipt">
              <div className="sd-receipt__head">
                <div>
                  <h3 className="flex items-center gap-2 text-base font-bold text-white">
                    <Mountain className="size-4 text-[var(--glacier-400)]" />
                    {quote?.tripTitle}
                  </h3>
                  <div className="mt-1 text-xs text-white/75">
                    <span>
                      {quote?.durationDays} {isHe ? "ימים" : "days"}
                    </span>{" "}
                    •{" "}
                    <span>
                      {quote?.travelersCount}{" "}
                      {isHe
                        ? quote?.travelersCount === 1
                          ? "מטייל"
                          : "מטיילים"
                        : quote?.travelersCount === 1
                          ? "Trekker"
                          : "Trekkers"}
                    </span>
                  </div>
                </div>
                <span className="sd-badge sd-badge--verified">
                  <Lock className="size-3" />
                  <bdi dir="ltr">{quote?.reference}</bdi>
                </span>
              </div>

              <div className="sd-receipt__body">
                <div className="sd-receipt__line">
                  <span className="text-[var(--ink-500)]">
                    {isHe ? "מחיר מסלול כולל (USD):" : "All-in total (USD):"}
                  </span>
                  <bdi dir="ltr" className="sd-mono font-bold text-[var(--navy-900)]">
                    {formatMoney(
                      createMoney(totalAmountCents, currency),
                      locale,
                    )}
                  </bdi>
                </div>

                <div className="sd-receipt__line sd-receipt__line--inc">
                  <span>
                    {isHe
                      ? `מקדמת אישורים (${depositPercent}%):`
                      : `Permit Deposit (${depositPercent}%):`}
                  </span>
                  <bdi dir="ltr" className="sd-mono">
                    {formatMoney(
                      createMoney(depositAmountCents, currency),
                      locale,
                    )}
                  </bdi>
                </div>

                {paymentOption === "DEPOSIT_ONLY" && (
                  <div className="sd-receipt__line sd-receipt__line--opt border-b-0">
                    <span>{messages.bookingBalanceDue}:</span>
                    <bdi dir="ltr" className="sd-mono">
                      {formatMoney(
                        createMoney(
                          totalAmountCents - depositAmountCents,
                          currency,
                        ),
                        locale,
                      )}
                    </bdi>
                  </div>
                )}
              </div>

              <div className="sd-receipt__total">
                <div>
                  <span className="block text-sm font-bold text-[var(--navy-900)]">
                    {messages.bookingDueToday}
                  </span>
                  <span className="text-[11px] text-[var(--ink-500)]">
                    {isHe ? "סביבת בדיקה · ללא חיוב אמיתי" : "Sandbox checkout · USD"}
                  </span>
                </div>
                <bdi dir="ltr" className="sd-mono">
                  {formatMoney(createMoney(dueTodayCents, currency), locale)}
                </bdi>
              </div>
              <div className="sd-receipt__edge" />
            </div>

            {/* Reassurance Card */}
            <div className="sd-card p-5 space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
                <div>
                  <strong className="block text-[var(--navy-900)]">
                    {isHe ? "היכרות עם המדריך לפני יציאה" : "Meet your guide before travel"}
                  </strong>
                  <span className="text-[var(--ink-500)]">
                    {isHe
                      ? "שיחת וידאו של 15 דקות (פרופילי מדריכים להמחשה עד לשיבוץ הסופי)."
                      : "15-min video intro (guide profiles illustrative until confirmed pre-trek)."}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
                <div>
                  <strong className="block text-[var(--navy-900)]">
                    {isHe ? "מדיניות שינוי וביטול שקופה" : "Transparent change & refund policy"}
                  </strong>
                  <span className="text-[var(--ink-500)]">
                    {isHe ? "תנאים סופיים:" : "Exact terms:"}{" "}
                    <span className="sd-placeholder">[Terms to confirm]</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Step 3: B3 / M-B3 Payment Plan & Sandbox Settlement */
        !isConfirmed && (
          <div className="sd-card mx-auto max-w-3xl p-6 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
              <div>
                <span className="sd-eyebrow">
                  {isHe ? "שלב 3 מתוך 4 · תשלום SANDBOX" : "Step 3 of 4 · Sandbox Settlement"}
                </span>
                <div className="mt-1.5 flex items-center gap-3">
                  <h2 className="sd-h2 text-[var(--navy-900)]">
                    <bdi dir="ltr" className="sd-mono">
                      {activeBooking.reference}
                    </bdi>
                  </h2>
                  <Badge variant="pend">
                    {messages.bookingStatusPending}
                  </Badge>
                </div>
                <p className="mt-2 text-xs text-[var(--ink-500)]">
                  {isHe ? "מסלול:" : "Trek:"}{" "}
                  <strong className="text-[var(--navy-900)]">{activeBooking.tripTitle}</strong> •{" "}
                  {activeBooking.travelersCount}{" "}
                  {isHe ? "מטיילים" : "Trekkers"}
                </p>
              </div>

              <span className="sd-badge sd-badge--dark sd-mono">
                <span className="sd-dot" />
                {isHe ? "SANDBOX · ללא חיוב אמיתי" : "SANDBOX · Zero live charges"}
              </span>
            </div>

            {/* Sandbox Notice Banner */}
            <div className="sd-card--tint my-6 flex items-start gap-3 rounded-2xl border border-[var(--glacier-200)] p-4 text-xs text-[var(--navy-900)]">
              <Building2 className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
              <span>{messages.bookingSandboxNotice}</span>
            </div>

            {/* Currency Honesty Notice */}
            <div className="mb-6 rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4 text-xs">
              <strong className="block text-[var(--navy-900)]">
                {isHe
                  ? "שקיפות מטבע · חיוב רשמי בדולר ארה״ב (USD)"
                  : "Currency Honesty Notice · USD Authoritative Settlement"}
              </strong>
              <p className="mt-1 text-[var(--ink-500)]">
                {isHe
                  ? "כל ההזמנות והקבלות נסלקות ב-USD בלבד. שערי המרה ל-ILS או NPR הם להצגה בלבד:"
                  : "All bookings and receipts settle strictly in USD. Display-only ILS / NPR rates:"}{" "}
                <span className="sd-placeholder">[Live FX rate to supply]</span>
              </p>
            </div>

            {checkoutUrl && (
              <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-[var(--status-confirmed-border)] bg-[var(--status-confirmed-bg)] p-4 text-xs text-[var(--status-confirmed-text)] sm:flex-row sm:items-center sm:justify-between">
                <span>
                  {isHe
                    ? "מפגש התשלום מוכן. אם לא הועברתם אוטומטית, המשיכו לדף הסליקה המאובטח."
                    : "Your hosted checkout session is ready. If you were not redirected automatically, continue below."}
                </span>
                <a
                  href={checkoutUrl}
                  className="sd-btn sd-btn--navy sd-btn--sm shrink-0"
                >
                  {isHe ? "המשך לתשלום מאובטח" : "Continue to Checkout"}
                </a>
              </div>
            )}

            <form onSubmit={handleProcessPayment} className="space-y-6">
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--navy-900)]">
                  <CreditCard className="size-4 text-[var(--blue-600)]" />
                  {isHe
                    ? "בחירת אמצעי תשלום לבדיקת Sandbox"
                    : "Select Test Sandbox Payment Method"}
                </label>
                <div className="space-y-2.5">
                  {sandboxMethods.map((method) => (
                    <label
                      key={method.value}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 text-xs transition-all ${
                        simulatedCard === method.value
                          ? "border-[var(--navy-900)] bg-[var(--snow)] font-bold shadow-2xs"
                          : "border-[var(--line)] bg-white hover:bg-[var(--snow)]"
                      }`}
                    >
                      <span className="text-[var(--ink-900)]">{method.label}</span>
                      <input
                        type="radio"
                        name="simulatedCard"
                        checked={simulatedCard === method.value}
                        onChange={() => setSimulatedCard(method.value)}
                        className="size-4 accent-[var(--navy-900)]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="sd-receipt">
                <div className="sd-receipt__body">
                  <div className="sd-receipt__line">
                    <span className="text-[var(--ink-500)]">
                      {isHe
                        ? "יתרה לתשלום לפני היציאה לטרק:"
                        : "Remaining Balance due before trek:"}
                    </span>
                    <bdi dir="ltr" className="sd-mono text-[var(--ink-700)]">
                      {formatMoney(
                        createMoney(
                          Math.max(
                            0,
                            activeBooking.totalAmountCents - dueTodayCents,
                          ),
                          currency,
                        ),
                        locale,
                      )}
                    </bdi>
                  </div>
                </div>
                <div className="sd-receipt__total">
                  <div>
                    <span className="block text-sm font-bold text-[var(--navy-900)]">
                      {isHe ? "סכום לחיוב היום (Sandbox):" : "Charge Amount Today (Sandbox):"}
                    </span>
                    <span className="text-[11px] text-[var(--ink-500)]">
                      {isHe ? "סה״כ כולל:" : "All-in total:"}{" "}
                      <bdi dir="ltr" className="sd-mono">
                        {formatMoney(
                          createMoney(activeBooking.totalAmountCents, currency),
                          locale,
                        )}
                      </bdi>
                    </span>
                  </div>
                  <bdi dir="ltr" className="sd-mono">
                    {formatMoney(createMoney(dueTodayCents, currency), locale)}
                  </bdi>
                </div>
                <div className="sd-receipt__edge" />
              </div>

              <Button
                type="submit"
                variant="ember"
                disabled={isPending}
                className="h-12 w-full rounded-full font-bold shadow-[var(--sh-ember)]"
              >
                <Lock className="me-2 size-4" />
                {isPending
                  ? isHe
                    ? "מדמה סליקת Sandbox..."
                    : "Simulating Sandbox Settlement..."
                  : isHe
                    ? `אישור תשלום (Sandbox) ${formatMoney(createMoney(dueTodayCents, currency), locale)}`
                    : `Authorize Sandbox ${formatMoney(createMoney(dueTodayCents, currency), locale)}`}
              </Button>
            </form>
          </div>
        )
      )}
    </div>
  );
}
