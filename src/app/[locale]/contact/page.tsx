import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { CONTACT_CONFIG, buildWhatsAppUrl } from "@/lib/config/contact";
import {
  MessageSquare,
  Phone,
  MapPin,
  Mail,
  Clock,
  ArrowRight,
  Sliders,
} from "lucide-react";

export const metadata = {
  title: "Contact & 24/7 WhatsApp Support — Shalom Treks",
  description:
    "Connect with Shalom Treks in Kathmandu via WhatsApp or visit our Thamel briefing office.",
};

export default async function ContactPage({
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
  const isHe = validLocale === "he";

  return (
    <main className="w-full pb-16">
      <PageIntro
        eyebrow={messages.hebrewSupportBadge}
        title={messages.navContact}
        description={
          isHe
            ? "אנחנו זמינים לשאלות, תיאום מסלולים, ייעוץ לפני טיסה והצעות מחיר מותאמות אישית."
            : "We are available 24/7 for route consultation, pre-departure advice, and customized trek planning."
        }
        alignment="center"
      />

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          {/* Direct WhatsApp Channel Card */}
          <div className="builder-summary-dark flex flex-col justify-between p-7 sm:p-8">
            <div>
              <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-[var(--glacier)] text-[var(--navy)] shadow-lg">
                <MessageSquare className="size-7" />
              </div>

              <h2 className="editorial-heading text-2xl font-semibold text-white">
                {isHe ? "שיחה ישירה בוואטסאפ" : "Direct WhatsApp Chat"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {isHe
                  ? "צ'אט ישיר עם מנהל האופרציה שלנו בקטמנדו. מענה מהיר בעברית ובאנגלית."
                  : "Direct line to our Kathmandu mountain operations director. Swift replies in English & Hebrew."}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--glacier)] py-3.5 text-center text-sm font-extrabold text-[var(--navy)] shadow-md transition-all hover:bg-[var(--glacier-highlight)]"
              >
                <MessageSquare className="size-4" />
                <span>
                  {isHe ? "פתיחת שיחה בוואטסאפ" : "Message on WhatsApp"}
                </span>
              </a>

              <div className="flex items-center justify-between px-2 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 animate-pulse rounded-full bg-[var(--glacier)]" />
                  <span>
                    {isHe ? "זמן תגובה: ~15 דקות" : "Response time: ~15 mins"}
                  </span>
                </span>
                <span>{isHe ? "זמינות 24/7" : "Available 24/7"}</span>
              </div>
            </div>
          </div>

          {/* Office & Operations Details */}
          <div className="surface-card space-y-6 p-7 sm:p-8">
            <h2 className="editorial-heading text-2xl font-semibold text-[var(--navy)]">
              {isHe ? "משרדי החברה בקטמנדו" : "Kathmandu Headquarters"}
            </h2>

            <div className="space-y-5 text-sm text-[var(--navy)]">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[var(--mountain-blue)]" />
                <div>
                  <strong className="block font-bold">
                    {isHe ? "מיקום המשרד" : "Office Location"}
                  </strong>
                  <span className="text-xs text-[var(--secondary-text)]">
                    Thamel Marg (Opposite Garden of Dreams), Kathmandu 44600,
                    Nepal
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 size-5 shrink-0 text-[var(--mountain-blue)]" />
                <div>
                  <strong className="block font-bold">
                    {isHe ? "פניות באימייל" : "Email Enquiries"}
                  </strong>
                  <span className="text-xs text-[var(--secondary-text)]">
                    {CONTACT_CONFIG.supportEmail} / {CONTACT_CONFIG.bookingsEmail}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 size-5 shrink-0 text-[var(--mountain-blue)]" />
                <div>
                  <strong className="block font-bold">
                    {isHe ? "מוקד תפעול וחירום" : "Emergency Operations"}
                  </strong>
                  <span className="text-xs text-[var(--secondary-text)]">
                    +977-1-4250000 / +977-9851000000
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 size-5 shrink-0 text-[var(--mountain-blue)]" />
                <div>
                  <strong className="block font-bold">
                    {isHe ? "שעות פעילות המשרד" : "Office Hours"}
                  </strong>
                  <span className="text-xs text-[var(--secondary-text)]">
                    Sunday – Friday: 08:00 AM – 08:00 PM NPT (24/7 for active
                    trekkers)
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-color)] pt-5">
              <Link
                href={`/${validLocale}/trip-builder`}
                className="inline-flex items-center gap-2 text-xs font-bold text-[var(--mountain-blue)] hover:underline"
              >
                <Sliders className="size-3.5" />
                <span>{messages.ctaCustomize}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
