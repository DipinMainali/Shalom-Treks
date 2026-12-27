import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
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

export default async function BookingPage({ params }: BookingPageProps) {
  const { locale: rawLocale, reference } = await params;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const messages = getMessages(locale);
  const isHe = locale === "he";

  let quoteData: BookingQuoteData | undefined;
  let bookingData: ExistingBookingData | undefined;

  if (reference.startsWith("ST-")) {
    const quote = await getQuoteByReference(reference);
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
    const booking = await getBookingByReference(reference);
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
    <main className="transaction-page min-h-screen pb-16">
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
          <div className="surface-card p-6">
            <Mountain className="size-5 text-[var(--mountain-blue)]" />
            <h4 className="text-foreground mt-2.5 text-sm font-bold">
              {isHe ? "הבטחת מקדמת 20%" : "20% Deposit Guarantee"}
            </h4>
            <p className="text-foreground/65 mt-1 text-xs leading-relaxed">
              {isHe
                ? "המקדמה מיועדת ישירות להנפקת אישורי TIMS ופרמיטים לאומיים ונעילת מדריך שרפה."
                : "Your 20% deposit immediately secures official TIMS mountain permits and assigns your guide."}
            </p>
          </div>

          <div className="surface-card p-6">
            <HeartHandshake className="size-5 text-[var(--mountain-blue)]" />
            <h4 className="text-foreground mt-2.5 text-sm font-bold">
              {isHe ? "מדיניות ביטול גמישה" : "Transparent Terms"}
            </h4>
            <p className="text-foreground/65 mt-1 text-xs leading-relaxed">
              {isHe
                ? "העברת תאריכים ללא עלות נוספת במקרה של שינויי טיסות עד 21 יום לפני מועד היציאה."
                : "Free date rescheduling due to flight changes up to 21 days before departure."}
            </p>
          </div>

          <div className="surface-card p-6">
            <Compass className="size-5 text-[var(--mountain-blue)]" />
            <h4 className="text-foreground mt-2.5 text-sm font-bold">
              {isHe ? "תמיכה צמודה בוואטסאפ" : "Direct WhatsApp Support"}
            </h4>
            <p className="text-foreground/65 mt-1 text-xs leading-relaxed">
              {isHe
                ? "מענה רציף בעברית ובאנגלית לכל שאלה על ציוד, ויזה ונחיתה בקטמנדו."
                : "24/7 expedition coordination, packing checklist reviews, and Kathmandu airport pickup."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
