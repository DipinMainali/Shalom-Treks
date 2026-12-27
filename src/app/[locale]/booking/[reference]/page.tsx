import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getQuoteByReference } from "@/server/db/repositories/quote-repository";
import { getBookingByReference } from "@/server/db/repositories/booking-repository";
import { getDepartureById } from "@/server/db/repositories/departure-repository";
import { photoUrl } from "@/features/home/home-images";
import {
  BookingCheckoutClient,
  BookingQuoteData,
  ExistingBookingData,
} from "@/features/bookings/components/booking-checkout-client";
import { PageIntro } from "@/components/ui/page-intro";
import { Mountain, HeartHandshake, Compass, ShieldCheck, Lock } from "lucide-react";

interface BookingPageProps {
  params: Promise<{
    locale: string;
    reference: string;
  }>;
  searchParams: Promise<{
    token?: string;
  }>;
}

export async function generateMetadata({
  params,
}: BookingPageProps): Promise<Metadata> {
  const { locale, reference } = await params;
  if (!isValidLocale(locale)) return {};

  const isHe = locale === "he";
  return {
    title: isHe
      ? `הזמנת טרק מאובטחת ${reference} | שלום טרקס`
      : `Secure Trek Booking ${reference} | Shalom Treks Nepal`,
    description: isHe
      ? "הבטיחו את מקומכם במסע להימלאיה. מקדמת 20% להנפקת אישורי הרשות והמדריך."
      : "Confirm your Himalayan trek with Shalom Treks. Authoritative permit deposit and secure booking.",
  };
}

export default async function BookingPage({
  params,
  searchParams,
}: BookingPageProps) {
  const { locale: rawLocale, reference } = await params;
  const { token } = await searchParams;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const messages = getMessages(locale);
  const isHe = locale === "he";

  let quoteData: BookingQuoteData | undefined;
  let bookingData: ExistingBookingData | undefined;

  if (reference.startsWith("ST-")) {
    const quote = await getQuoteByReference(reference, token);
    if (!quote) notFound();

    const linkedDeparture = quote.departureId
      ? await getDepartureById(quote.departureId)
      : null;

    quoteData = {
      reference: quote.reference,
      tripTitle: quote.tripTitle,
      currency: quote.currency,
      travelersCount: quote.travelersCount,
      durationDays: quote.durationDays,
      netTotalCents: quote.netTotalCents,
      depositPercent: quote.trip?.depositPercent ?? 20,
      departureId: linkedDeparture?.id,
      prefilledDepartureDate: linkedDeparture
        ? linkedDeparture.startDate.toISOString().split("T")[0]
        : undefined,
      customer: {
        name: quote.customer.name,
        email: quote.customer.email,
        phone: quote.customer.phone,
        country: quote.customer.country,
      },
    };
  } else {
    const booking = await getBookingByReference(reference, token);
    if (!booking) notFound();

    bookingData = {
      reference: booking.reference,
      status: booking.status,
      tripTitle: booking.tripTitle,
      currency: booking.currency,
      travelersCount: booking.travelersCount,
      departureDate: booking.departureDate.toISOString().split("T")[0],
      totalAmountCents: booking.totalAmountCents,
      depositAmountCents: booking.depositAmountCents,
      paidAmountCents: booking.paidAmountCents,
      balanceDueCents: booking.balanceDueCents,
      paymentOption: booking.paymentOption,
      customer: {
        name: booking.customer.name,
        email: booking.customer.email,
        phone: booking.customer.phone,
      },
    };
  }

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-16">
      <PageIntro
        compact
        alignment="center"
        eyebrow={
          isHe
            ? "הזמנה מאובטחת ומקדמת אישורים"
            : "Authoritative Permit Deposit & Booking"
        }
        title={messages.bookingTitle}
        description={messages.bookingSubtitle}
        backgroundImage={photoUrl("alpineLake", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${locale}` },
          { label: messages.navPortal, href: `/${locale}/portal` },
          { label: reference },
        ]}
        metaChips={[
          {
            label: isHe ? "מצב Sandbox פעיל" : "Sandbox Mode Active",
            icon: <Lock className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "תמחור נעול ב-USD" : "Locked USD Rate",
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />

      <div className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Checkout Client Container */}
        <BookingCheckoutClient
          locale={locale}
          quote={quoteData}
          existingBooking={bookingData}
          backendApiEnabled={isBackendApiEnabled()}
          bookingToken={reference.startsWith("ST-") ? undefined : token}
          messages={{
            bookingTitle: messages.bookingTitle,
            bookingSubtitle: messages.bookingSubtitle,
            bookingDepartureDate: messages.bookingDepartureDate,
            bookingEmergencyContact: messages.bookingEmergencyContact,
            bookingPassportNumber: messages.bookingPassportNumber,
            bookingPassportExpiry: messages.bookingPassportExpiry,
            bookingPassportNationality: messages.bookingPassportNationality,
            bookingDepositOption: messages.bookingDepositOption,
            bookingDepositDesc: messages.bookingDepositDesc,
            bookingFullOption: messages.bookingFullOption,
            bookingDueToday: messages.bookingDueToday,
            bookingBalanceDue: messages.bookingBalanceDue,
            bookingSubmitBtn: messages.bookingSubmitBtn,
            bookingConfirmedTitle: messages.bookingConfirmedTitle,
            bookingConfirmedDesc: messages.bookingConfirmedDesc,
            bookingRefLabel: messages.bookingRefLabel,
            bookingStatusConfirmed: messages.bookingStatusConfirmed,
            bookingStatusPending: messages.bookingStatusPending,
            bookingPaymentReceipt: messages.bookingPaymentReceipt,
            bookingSandboxNotice: messages.bookingSandboxNotice,
            closeBtn: messages.closeBtn,
          }}
        />

        {/* Safety & Booking Reassurance */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="sd-card p-6">
            <Mountain className="size-5 text-[var(--blue-600)]" />
            <h4 className="mt-2.5 text-sm font-bold text-[var(--navy-900)]">
              {isHe ? "הבטחת מקדמת 20%" : "20% Deposit Guarantee"}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)]">
              {isHe
                ? "המקדמה מיועדת ישירות להנפקת אישורי הטרק ושמורות הטבע ונעילת המדריך."
                : "Your 20% deposit immediately secures official mountain permits and assigns your guide."}
            </p>
          </div>

          <div className="sd-card p-6">
            <HeartHandshake className="size-5 text-[var(--blue-600)]" />
            <h4 className="mt-2.5 text-sm font-bold text-[var(--navy-900)]">
              {isHe ? "מדיניות שינויים וביטולים" : "Date-Change & Refund Terms"}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)]">
              {isHe
                ? "מדיניות שינויי תאריך וביטול מופצת בכתב לפני חיוב חי."
                : "Written date-change & refund tiers confirmed before any live charge."}{" "}
              <span className="sd-placeholder">[Terms to confirm]</span>
            </p>
          </div>

          <div className="sd-card p-6">
            <Compass className="size-5 text-[var(--blue-600)]" />
            <h4 className="mt-2.5 text-sm font-bold text-[var(--navy-900)]">
              {isHe ? "תמיכה צמודה בוואטסאפ" : "Direct WhatsApp Support"}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)]">
              {isHe
                ? "מענה רציף בעברית ובאנגלית לכל שאלה על ציוד, ויזה ונחיתה בקטמנדו."
                : "Expedition coordination, packing checklist reviews, and Kathmandu airport pickup."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
