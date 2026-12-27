import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { photoUrl } from "@/features/home/home-images";
import { resolvePageSeoMetadata } from "@/server/db/repositories/seo-repository";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { PageIntro } from "@/components/ui/page-intro";
import { getPortalCopy } from "@/features/portal/portal-copy";
import { PortalLookupClient } from "@/features/portal/components/portal-lookup-client";
import {
  MessageCircle,
  Compass,
  Sliders,
  ArrowRight,
  ShieldCheck,
  Lock,
  Clock,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const isHe = locale === "he";
  const { metadata } = await resolvePageSeoMetadata({
    routeKey: "portal",
    locale,
    fallback: {
      title: isHe
        ? "מעקב הצעת מחיר והזמנה | שלום טרקס"
        : "Track Quote & Booking | Shalom Treks",
      description: isHe
        ? "בדקו סטטוס הצעת מחיר או הזמנה קיימת באמצעות מספר אסמכתא וכתובת אימייל."
        : "Look up your Shalom Treks quotation or booking status using your reference code and email address.",
      ogImageUrl: "/images/3d/alpine-portal-pass.png",
    },
  });
  return metadata;
}

export default async function PortalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const copy = getPortalCopy(validLocale);
  const isHe = validLocale === "he";
  const portalSeo = await resolvePageSeoMetadata({
    routeKey: "portal",
    locale: validLocale,
    fallback: {
      title: messages.portalTitle,
      description: messages.portalSubtitle,
    },
  });

  const waUrl = buildWhatsAppUrl(
    isHe
      ? "שלום שלום טרקס! אשמח לעזרה באיתור הצעת המחיר או ההזמנה שלי."
      : "Shalom Treks! I need help locating my quote or booking reference.",
  );

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-16">
      <JsonLdScript data={portalSeo.jsonLd} />
      <PageIntro
        compact
        alignment="center"
        eyebrow={messages.portalEyebrow}
        title={messages.portalTitle}
        description={messages.portalSubtitle}
        backgroundImage={photoUrl("cairnFlags", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navPortal },
        ]}
        metaChips={[
          {
            label: copy.heroChips.verified,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
          {
            label: copy.heroChips.privacy,
            icon: <Lock className="size-3.5" aria-hidden="true" />,
          },
          {
            label: copy.heroChips.liveStatus,
            icon: <Clock className="size-3.5" aria-hidden="true" />,
          },
        ]}
      >
        <div className="mx-auto mt-1 flex w-fit items-center gap-3 rounded-full border border-[var(--glacier-highlight)]/25 bg-[var(--navy)]/55 px-4 py-1.5 backdrop-blur-md">
          <Image
            src="/images/3d/alpine-portal-pass.png"
            alt=""
            width={56}
            height={56}
            className="art-3d-float art-3d-cutout -my-2 size-14 shrink-0"
          />
          <span className="text-start text-xs font-semibold text-white/95">
            {isHe ? "אימות מאובטח להצעה או להזמנה" : "Encrypted Quote & Permit Pass Lookup"}
          </span>
        </div>
      </PageIntro>

      <div className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        <PortalLookupClient
          locale={validLocale}
          copy={copy}
          messages={{
            portalRefLabel: messages.portalRefLabel,
            portalRefPlaceholder: messages.portalRefPlaceholder,
            portalEmailLabel: messages.portalEmailLabel,
            portalEmailPlaceholder: messages.portalEmailPlaceholder,
            portalSubmitBtn: messages.portalSubmitBtn,
            portalSubmitting: messages.portalSubmitting,
            portalSummaryEyebrow: messages.portalSummaryEyebrow,
            portalTypeQuote: messages.portalTypeQuote,
            portalTypeBooking: messages.portalTypeBooking,
            portalTravelers: messages.portalTravelers,
            portalDuration: messages.portalDuration,
            portalTotalLocked: messages.portalTotalLocked,
            portalDepositRequired: messages.portalDepositRequired,
            portalPaidAmount: messages.portalPaidAmount,
            portalBalanceDue: messages.portalBalanceDue,
            portalValidUntil: messages.portalValidUntil,
            portalDepartureDate: messages.portalDepartureDate,
            portalOpenQuoteBtn: messages.portalOpenQuoteBtn,
            portalOpenBookingBtn: messages.portalOpenBookingBtn,
            portalPrivacyNote: messages.portalPrivacyNote,
            portalProposedBadge: messages.portalProposedBadge,
            days: messages.days,
          }}
        />

        {/* Help & Quick Links Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="sd-card p-6">
            <MessageCircle className="size-5 text-[var(--blue-600)]" />
            <h3 className="mt-3 text-base font-bold text-[var(--navy-900)]">
              {messages.portalHelpTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
              {messages.portalHelpDesc}
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)] underline hover:text-[var(--navy-900)]"
            >
              <span>{messages.portalHelpWhatsapp}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </a>
          </div>

          <div className="sd-card p-6">
            <Sliders className="size-5 text-[var(--blue-600)]" />
            <h3 className="mt-3 text-base font-bold text-[var(--navy-900)]">
              {isHe ? "צריכים הצעה חדשה?" : "Start a New Estimate"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
              {isHe
                ? "בנו מסלול מותאם אישית וקבלו הצעת מחיר רשמית תוך דקות."
                : "Configure party size, departure format, and add-ons to request a fresh locked quotation."}
            </p>
            <Link
              href={`/${validLocale}/trip-builder`}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)] underline hover:text-[var(--navy-900)]"
            >
              <span>{messages.navTripBuilder}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="sd-card p-6">
            <Compass className="size-5 text-[var(--blue-600)]" />
            <h3 className="mt-3 text-base font-bold text-[var(--navy-900)]">
              {isHe ? "היערכות ומידע למטיילים" : "Preparation & Guides"}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
              {isHe
                ? "קראו על אזורי הטרקים, אישורי שמורה, בטיחות בגובה ורשימת ציוד."
                : "Review regional comparisons, permit rules, altitude pacing, and packing tips."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/${validLocale}/guides`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)] underline hover:text-[var(--navy-900)]"
              >
                <span>{messages.navGuides}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${validLocale}/packing-list`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)] underline hover:text-[var(--navy-900)]"
              >
                <span>{isHe ? "רשימת ציוד" : "Packing List"}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${validLocale}/readiness`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)] underline hover:text-[var(--navy-900)]"
              >
                <span>{isHe ? "בדיקת מוכנות" : "Readiness"}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
