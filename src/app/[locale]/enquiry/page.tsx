import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getAllTrips } from "@/server/db/repositories/trip-repository";
import { photoUrl } from "@/features/home/home-images";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { EnquiryFormClient } from "@/features/enquiries/components/enquiry-form-client";
import { PageIntro } from "@/components/ui/page-intro";
import {
  Shield,
  HeartHandshake,
  Compass,
  Languages,
  Clock,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export const dynamic = "force-dynamic";

interface EnquiryPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: EnquiryPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  const isHe = locale === "he";
  return {
    title: isHe
      ? "פנייה למסלול בהתאמה אישית | שלום טרקס נפאל"
      : "Custom Himalayan Trek Enquiry | Shalom Treks Nepal",
    description: isHe
      ? "תכננו את מסע החלומות שלכם בנפאל עם שלום טרקס. תדריכים בעברית, ליווי אישי וגמישות מלאה במסלול."
      : "Design your dream Himalayan journey with Shalom Treks. Bespoke itineraries, Hebrew support, and authentic local guides.",
  };
}

export default async function EnquiryPage({ params }: EnquiryPageProps) {
  const { locale: rawLocale } = await params;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const messages = getMessages(locale);
  const isHe = locale === "he";

  const trips = await getAllTrips();
  const tripBriefs = trips.map((t) => ({
    slug: t.slug,
    titleEn: t.titleEn,
    titleHe: t.titleHe,
  }));

  const steps = isHe
    ? [
        {
          step: "01",
          title: "בדיקת מסלול מקצועית",
          desc: "צוות קטמנדו בוחן את התאריכים, קצב ההליכה ומזג האוויר העונתי.",
        },
        {
          step: "02",
          title: "הצעת מחיר מפורטת ונעולה",
          desc: "תקבלו הצעה ברורה בדולר אמריקאי הכוללת אישורים, לינה ומדריכים.",
        },
        {
          step: "03",
          title: "אישור בקצב שלכם",
          desc: "שומרים את התכנית, מתקנים פרטים בוואטסאפ ומאשרים רק כשאתם מוכנים.",
        },
      ]
    : [
        {
          step: "01",
          title: "Kathmandu Route Review",
          desc: "Our local desk checks seasonal trail conditions, altitude pacing, and flight buffers.",
        },
        {
          step: "02",
          title: "Itemized Locked Quote",
          desc: "Receive a clear USD breakdown covering permits, guides, lodging, and optional add-ons.",
        },
        {
          step: "03",
          title: "Confirm at Your Pace",
          desc: "Refine dates or group count together on WhatsApp before committing to a deposit.",
        },
      ];

  return (
    <main className="transaction-page w-full bg-[var(--cloud-white)] pb-16">
      <PageIntro
        compact
        eyebrow={
          isHe ? "התאמה אישית מלאה ללא פשרות" : "Tailor-made Alpine Journeys"
        }
        title={messages.enquiryTitle}
        description={messages.enquirySubtitle}
        backgroundImage={photoUrl("annapurnaFlags", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${locale}` },
          { label: messages.navEnquiry },
        ]}
        metaChips={[
          {
            label: isHe ? "ליווי צוות קטמנדו" : "Kathmandu Desk Review",
            icon: <Clock className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "עברית ואנגלית" : "Hebrew & English",
            icon: <Languages className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "מסלולים פרטיים ומותאמים" : "Custom & Private",
            icon: <Compass className="size-3.5" aria-hidden="true" />,
          },
        ]}
        rightSlot={
          <div className="hidden w-44 shrink-0 lg:block">
            <Image
              src="/images/3d/expedition-compass.png"
              alt=""
              width={180}
              height={180}
              unoptimized
              className="art-3d-float art-3d-cutout aspect-square w-full"
            />
          </div>
        }
      />

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="detail-grid">
          {/* Form Column */}
          <div className="min-w-0 space-y-8">
            <div className="glass-light-card p-1 sm:p-2">
              <EnquiryFormClient
                locale={locale}
                trips={tripBriefs}
                messages={{
                  fullName: messages.fullName,
                  emailAddress: messages.emailAddress,
                  phoneNumber: messages.phoneNumber,
                  enquiryPreferredTrip: messages.enquiryPreferredTrip,
                  enquiryCustomTrip: messages.enquiryCustomTrip,
                  enquiryTravelersCount: messages.enquiryTravelersCount,
                  enquiryStartDate: messages.enquiryStartDate,
                  enquiryFlexibleDates: messages.enquiryFlexibleDates,
                  enquiryDurationDays: messages.enquiryDurationDays,
                  enquiryMessagePlaceholder: messages.enquiryMessagePlaceholder,
                  enquirySubmitBtn: messages.enquirySubmitBtn,
                  enquirySubmitting: messages.enquirySubmitting,
                  enquirySuccessTitle: messages.enquirySuccessTitle,
                  enquirySuccessDesc: messages.enquirySuccessDesc,
                  enquirySuccessRef: messages.enquirySuccessRef,
                  enquiryBackHome: messages.enquiryBackHome,
                }}
              />
            </div>

            {/* Reassurance Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="glass-light-card p-5">
                <Shield className="size-5 text-[var(--mountain-blue)]" />
                <h3 className="text-foreground mt-3 text-sm font-bold">
                  {isHe ? "בטיחות אלפינית מירבית" : "Alpine Safety Standards"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--secondary-text)]">
                  {isHe
                    ? "מדריכים מקומיים מוסמכים, מעקב גובה מסודר והכנה מראש בקטמנדו."
                    : "Certified local guides, structured acclimatization pacing, and pre-trek briefings."}
                </p>
              </div>

              <div className="glass-light-card p-5">
                <HeartHandshake className="size-5 text-[var(--mountain-blue)]" />
                <h3 className="text-foreground mt-3 text-sm font-bold">
                  {isHe ? "התאמה למטייל הישראלי" : "Israeli Trekker Friendly"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--secondary-text)]">
                  {isHe
                    ? "תדריכים בעברית, ליווי לבתי חב״ד בקטמנדו ופוקהרה וייעוץ תזונתי מתאים."
                    : "Hebrew-fluent briefings, Chabad House guidance notes, and vegetarian/kosher options."}
                </p>
              </div>

              <div className="glass-light-card p-5">
                <Compass className="size-5 text-[var(--mountain-blue)]" />
                <h3 className="text-foreground mt-3 text-sm font-bold">
                  {isHe ? "שקיפות מלאה" : "Transparent Quotations"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--secondary-text)]">
                  {isHe
                    ? "הצעות מחיר מפורטות בדולר אמריקאי ללא הפתעות או עמלות נסתרות."
                    : "Itemized USD quote snapshots with clear inclusions, permits, and optional add-ons."}
                </p>
              </div>
            </div>
          </div>

          {/* Sticky Expedition Desk Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            {/* Mini Himalayan Photo Collage */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="photo-mosaic__tile col-span-2 min-h-[10.5rem]">
                <Image
                  src={photoUrl("alpineValleyTrekker", 900)}
                  alt={isHe ? "מטייל צופה בעמק הימלאיה" : "Trekker overlooking Himalayan valley"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 24rem"
                />
                <span className="photo-mosaic__caption">
                  {isHe ? "מסלולים בנויים לפי הקצב שלכם" : "Routes shaped around your pace"}
                </span>
              </div>
              <div className="photo-mosaic__tile min-h-[7rem]">
                <Image
                  src={photoUrl("hikersTrail", 600)}
                  alt=""
                  fill
                  sizes="12rem"
                />
              </div>
              <div className="photo-mosaic__tile min-h-[7rem]">
                <Image
                  src={photoUrl("everestFlags", 600)}
                  alt=""
                  fill
                  sizes="12rem"
                />
              </div>
            </div>

            {/* What Happens Next Timeline */}
            <div className="builder-summary-dark space-y-5 p-6">
              <h2 className="editorial-heading text-lg font-bold text-white">
                {isHe ? "מה קורה אחרי שליחת הפנייה?" : "What Happens Next"}
              </h2>

              <ol className="space-y-4">
                {steps.map((item) => (
                  <li key={item.step} className="flex items-start gap-3">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-[var(--glacier)]/40 bg-[var(--glacier)]/18 font-mono text-xs font-bold text-[var(--glacier-highlight)]">
                      {item.step}
                    </span>
                    <div>
                      <strong className="block text-sm font-semibold text-white">
                        {item.title}
                      </strong>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-300">
                        {item.desc}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="space-y-2.5 border-t border-white/15 pt-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-4 text-xs font-extrabold text-[var(--navy)] transition hover:bg-[var(--glacier-highlight)]"
                >
                  <MessageSquare className="size-3.5" />
                  <span>{isHe ? "שאלה מהירה בוואטסאפ" : "Chat on WhatsApp"}</span>
                </a>
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 text-xs font-semibold text-white transition hover:bg-white/16"
                >
                  <CheckCircle2 className="size-3.5 text-[var(--glacier-highlight)]" />
                  <span>{isHe ? "לכל פרטי ההתקשרות" : "All Contact Options"}</span>
                  <ArrowRight className="size-3 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
