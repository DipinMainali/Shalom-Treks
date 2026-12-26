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
  Building2,
  Lock,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Mountain,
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

  return (
    <div className="space-y-8">
      {error && (
        <div className="flex items-center gap-3 rounded-2xl border border-rose-500/25 bg-rose-500/10 p-4 text-sm text-rose-800">
          <AlertCircle className="size-5 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Confirmation State */}
      {isConfirmed && paymentSuccessRef && (
        <div className="surface-card p-8 sm:p-12">
          <div className="mx-auto max-w-xl text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[var(--navy)] text-[var(--glacier)] shadow-md">
              <CheckCircle2 className="size-9" />
            </div>

            <h2 className="editorial-heading mt-6 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
              {messages.bookingConfirmedTitle}
            </h2>

            <p className="text-foreground/75 mt-3 text-sm leading-relaxed sm:text-base">
              {messages.bookingConfirmedDesc}
            </p>

            <div className="border-border/80 bg-[var(--cloud-white)] my-8 rounded-2xl border p-5 text-start">
              <div className="border-border/60 flex items-center justify-between border-b pb-3">
                <span className="text-foreground/60 text-xs font-semibold uppercase">
                  {messages.bookingRefLabel}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-lg font-black text-[var(--navy)]"
                >
                  {activeBooking?.reference}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-foreground/70">
                  {messages.bookingPaymentReceipt}:
                </span>
                <span dir="ltr" className="font-mono font-semibold">
                  {paymentSuccessRef}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-foreground/70">
                  {isHe ? "מסלול וקבוצה:" : "Trek & Party:"}
                </span>
                <span className="text-foreground font-semibold">
                  {activeBooking?.tripTitle} ({activeBooking?.travelersCount}{" "}
                  {isHe ? "מטיילים" : "pax"})
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-foreground/70">
                  {isHe ? "מקדמה ששולמה:" : "Deposit Paid:"}
                </span>
                <span className="font-mono font-bold text-[var(--mountain-blue)]">
                  {formatMoney(
                    createMoney(activeBooking?.paidAmountCents || 0, currency),
                    locale,
                  )}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-foreground/70">
                  {messages.bookingBalanceDue}:
                </span>
                <span className="text-foreground font-mono font-bold">
                  {formatMoney(
                    createMoney(activeBooking?.balanceDueCents || 0, currency),
                    locale,
                  )}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={buildWhatsAppUrl(
                  `Shalom Shalom Treks! My booking ${activeBooking?.reference} for ${activeBooking?.tripTitle} is confirmed. Looking forward to our trek!`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--navy)] px-6 font-bold text-white shadow-md transition-all hover:bg-[var(--mountain-blue)]"
              >
                <MessageCircle className="size-5 ltr:mr-2 rtl:ml-2" />
                {isHe
                  ? "שיחה ישירה בוואטסאפ עם מנהל הטרק"
                  : "WhatsApp Expedition Concierge"}
              </a>

              <Link
                href={`/${locale}/trips`}
                className="border-border/80 text-foreground hover:bg-muted inline-flex h-12 items-center justify-center rounded-full border px-6 text-sm font-semibold transition-all"
              >
                {isHe ? "חזרה לכל הטרקים" : "Back to Treks"}
                <ArrowRight className="size-4 ltr:ml-2 rtl:mr-2 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Booking Form Or Payment Gateway Session */}
      {!activeBooking ? (
        /* Step 1: Create Booking from Quote Form */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <form
              onSubmit={handleCreateBooking}
              className="surface-card p-6 sm:p-8"
            >
              <h2 className="text-foreground flex items-center gap-2 text-xl font-bold">
                <Calendar className="size-5 text-[var(--mountain-blue)]" />
                {messages.bookingDepartureDate}
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-foreground mb-1 block text-xs font-bold tracking-wider uppercase">
                    {messages.bookingDepartureDate} *
                  </label>
                  <input
                    type="date"
                    required
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
                  />
                  <span className="text-foreground/50 mt-1 block text-[11px]">
                    {isHe
                      ? "מומלץ להזמין לפחות 14 יום מראש להבטחת הנפקת אישורי ה-TIMS."
                      : "We recommend booking at least 14 days in advance to secure TIMS permits."}
                  </span>
                </div>

                <div>
                  <label className="text-foreground mb-1 block text-xs font-bold tracking-wider uppercase">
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
                    className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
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
                      className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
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
                      className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Passport Details for Mountain Permits */}
              <div className="border-border/60 mt-6 border-t pt-6">
                <h3 className="text-foreground flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
                  <ShieldCheck className="size-4 text-[var(--mountain-blue)]" />
                  {isHe
                    ? "רישום רשמי להיתרי טרקים בנפאל"
                    : "Official Nepal Trekker Permits Registration"}
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="text-foreground mb-1 block text-xs font-bold">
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
                      className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-foreground mb-1 block text-xs font-bold">
                      {messages.bookingPassportExpiry}
                    </label>
                    <input
                      type="date"
                      value={passportExpiry}
                      onChange={(e) => setPassportExpiry(e.target.value)}
                      className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-foreground mb-1 block text-xs font-bold">
                      {messages.bookingPassportNationality}
                    </label>
                    <input
                      type="text"
                      value={passportNationality}
                      onChange={(e) => setPassportNationality(e.target.value)}
                      className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Option Selector */}
              <div className="border-border/60 mt-6 border-t pt-6">
                <label className="text-foreground mb-3 block text-sm font-bold">
                  {isHe ? "בחירת אופן תשלום" : "Choose Payment Option"}
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentOption("DEPOSIT_ONLY")}
                    className={`rounded-2xl border p-4 text-start transition-all ${
                      paymentOption === "DEPOSIT_ONLY"
                        ? "border-[var(--glacier)] bg-[var(--glacier)]/10 ring-1 ring-[var(--glacier)]/40 shadow-xs"
                        : "border-border/70 bg-muted/20 hover:border-[var(--mountain-blue)]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-foreground text-sm font-bold">
                        {messages.bookingDepositOption}
                      </span>
                      {paymentOption === "DEPOSIT_ONLY" && (
                        <CheckCircle2 className="size-4 text-[var(--mountain-blue)]" />
                      )}
                    </div>
                    <p className="text-foreground/70 mt-1.5 text-xs leading-relaxed">
                      {messages.bookingDepositDesc}
                    </p>
                    <div className="mt-3 font-mono text-base font-extrabold text-[var(--navy)]">
                      {formatMoney(
                        createMoney(depositAmountCents, currency),
                        locale,
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentOption("FULL_PAYMENT")}
                    className={`rounded-2xl border p-4 text-start transition-all ${
                      paymentOption === "FULL_PAYMENT"
                        ? "border-[var(--glacier)] bg-[var(--glacier)]/10 ring-1 ring-[var(--glacier)]/40 shadow-xs"
                        : "border-border/70 bg-muted/20 hover:border-[var(--mountain-blue)]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-foreground text-sm font-bold">
                        {messages.bookingFullOption}
                      </span>
                      {paymentOption === "FULL_PAYMENT" && (
                        <CheckCircle2 className="size-4 text-[var(--mountain-blue)]" />
                      )}
                    </div>
                    <p className="text-foreground/70 mt-1.5 text-xs leading-relaxed">
                      {isHe
                        ? "שלמו 100% מראש לשקט נפשי מלא לפני היציאה לנפאל."
                        : "Pay 100% upfront for complete peace of mind before traveling to Nepal."}
                    </p>
                    <div className="mt-3 font-mono text-base font-extrabold text-[var(--navy)]">
                      {formatMoney(
                        createMoney(totalAmountCents, currency),
                        locale,
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Special Requests */}
              <div className="border-border/60 mt-6 border-t pt-6">
                <label className="text-foreground mb-1 block text-xs font-bold tracking-wider uppercase">
                  {isHe
                    ? "הערות מיוחדות / העדפות תזונה"
                    : "Special Notes / Food Preferences"}
                </label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder={
                    isHe
                      ? "לדוגמה: ארוחות צמחוניות / כשרות, תדריך הגעה בעברית, חדר פרטי בנמצ׳ה"
                      : "e.g. Vegetarian/kosher-style meals, Hebrew arrival briefing, private room in Namche"
                  }
                  className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
                />
              </div>

              <div className="mt-6 pt-2">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="h-12 w-full rounded-full bg-[var(--navy)] font-bold text-white shadow-md hover:bg-[var(--mountain-blue)] sm:w-auto sm:px-8"
                >
                  <Lock className="me-2 size-4" />
                  {isPending
                    ? isHe
                      ? "יוצר הזמנה..."
                      : "Generating Booking..."
                    : messages.bookingSubmitBtn}
                </Button>
              </div>
            </form>
          </div>

          {/* Right Summary Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="builder-summary-dark p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-white">
                <Mountain className="size-4 text-[var(--glacier)]" />
                {quote?.tripTitle}
              </h3>
              <div className="mt-2 text-xs text-slate-300">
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

              <div className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>
                    {isHe ? "מחיר מסלול כולל:" : "Total Tour Rate:"}
                  </span>
                  <span className="font-mono font-semibold text-white">
                    {formatMoney(
                      createMoney(totalAmountCents, currency),
                      locale,
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-slate-300">
                  <span>
                    {isHe
                      ? `מקדמת אישורים (${depositPercent}%):`
                      : `Permit Deposit (${depositPercent}%):`}
                  </span>
                  <span className="font-mono font-semibold text-[var(--glacier-highlight)]">
                    {formatMoney(
                      createMoney(depositAmountCents, currency),
                      locale,
                    )}
                  </span>
                </div>

                <div className="flex justify-between border-t border-white/15 pt-2.5 text-sm font-bold text-white">
                  <span>{messages.bookingDueToday}:</span>
                  <span className="font-mono text-[var(--glacier-highlight)]">
                    {formatMoney(createMoney(dueTodayCents, currency), locale)}
                  </span>
                </div>

                {paymentOption === "DEPOSIT_ONLY" && (
                  <div className="flex justify-between text-[11px] text-slate-300">
                    <span>{messages.bookingBalanceDue}:</span>
                    <span className="font-mono">
                      {formatMoney(
                        createMoney(
                          totalAmountCents - depositAmountCents,
                          currency,
                        ),
                        locale,
                      )}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 rounded-xl border border-white/15 bg-white/10 p-3 text-[11px] leading-relaxed text-slate-200">
                <ShieldCheck className="me-1 inline size-3.5 text-[var(--glacier)]" />
                {isHe
                  ? "תמחור נעול ומובטח מתוך הצעת מחיר"
                  : "Guaranteed locked pricing from quote"}{" "}
                <strong dir="ltr" className="font-mono">
                  {quote?.reference}
                </strong>
                .
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Step 2: Payment Gateway Card / Sandbox Execution */
        !isConfirmed && (
          <div className="surface-card mx-auto max-w-2xl p-6 sm:p-10">
            <div className="border-border/60 border-b pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-foreground/60 block text-xs font-semibold tracking-wider uppercase">
                    {messages.bookingRefLabel}
                  </span>
                  <h2
                    dir="ltr"
                    className="inline-block font-mono text-2xl font-black text-[var(--navy)]"
                  >
                    {activeBooking.reference}
                  </h2>
                </div>
                <Badge
                  variant="outline"
                  className="border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] text-[var(--status-pending-text)]"
                >
                  {messages.bookingStatusPending}
                </Badge>
              </div>

              <p className="text-foreground/70 mt-2 text-xs">
                {isHe ? "מסלול:" : "Trek:"}{" "}
                <strong>{activeBooking.tripTitle}</strong> •{" "}
                {activeBooking.travelersCount}{" "}
                {isHe ? "מטיילים" : "Trekkers"}
              </p>
            </div>

            {/* Sandbox Notice Banner */}
            <div className="my-6 rounded-2xl border border-[var(--mountain-blue)]/25 bg-[var(--ice-blue)]/70 p-4 text-xs text-[var(--navy)]">
              <Building2 className="me-1.5 inline size-4 shrink-0 text-[var(--mountain-blue)]" />
              <span>{messages.bookingSandboxNotice}</span>
            </div>

            <form onSubmit={handleProcessPayment} className="space-y-6">
              <div>
                <label className="text-foreground mb-2 flex items-center gap-2 text-sm font-bold">
                  <CreditCard className="size-4 text-[var(--mountain-blue)]" />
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
                          ? "border-[var(--glacier)] bg-[var(--glacier)]/10 font-bold"
                          : "border-border/70 bg-muted/20 hover:bg-muted/40"
                      }`}
                    >
                      <span className="text-foreground">{method.label}</span>
                      <input
                        type="radio"
                        name="simulatedCard"
                        checked={simulatedCard === method.value}
                        onChange={() => setSimulatedCard(method.value)}
                        className="size-4 accent-[var(--navy)]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-border/80 bg-[var(--cloud-white)] rounded-2xl border p-4 text-sm">
                <div className="text-foreground flex justify-between font-bold">
                  <span>
                    {isHe ? "סכום לחיוב היום:" : "Charge Amount Today:"}
                  </span>
                  <span className="font-mono text-base text-[var(--navy)]">
                    {formatMoney(createMoney(dueTodayCents, currency), locale)}
                  </span>
                </div>
                <div className="text-foreground/60 mt-1 flex justify-between text-xs">
                  <span>
                    {isHe
                      ? "יתרה לתשלום לפני היציאה לטרק:"
                      : "Remaining Balance due before trek:"}
                  </span>
                  <span className="font-mono">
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
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="h-12 w-full rounded-full bg-[var(--navy)] font-bold text-white shadow-md hover:bg-[var(--mountain-blue)]"
              >
                <Lock className="me-2 size-4" />
                {isPending
                  ? isHe
                    ? "מדמה סליקת Sandbox..."
                    : "Simulating Sandbox Settlement..."
                  : isHe
                    ? `אישור תשלום ${formatMoney(createMoney(dueTodayCents, currency), locale)}`
                    : `Authorize ${formatMoney(createMoney(dueTodayCents, currency), locale)}`}
              </Button>
            </form>
          </div>
        )
      )}
    </div>
  );
}
