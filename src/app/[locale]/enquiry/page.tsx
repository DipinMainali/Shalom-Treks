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
    <main className="w-full bg-[var(--paper)] pb-16">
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
        {/* R-C1 Pre-Trek Israeli Briefing & Realistic Logistics Strip */}
        <section className="sd-card mb-8 grid grid-cols-1 gap-4 p-5 sm:grid-cols-4 sm:p-6">
          <div className="border-b border-[var(--line)] pb-3 sm:border-e sm:border-b-0 sm:pe-4 sm:pb-0">
            <span className="sd-mono text-[11px] font-bold text-[var(--ember-600)]">
              01 · {isHe ? "זום מהארץ" : "ZOOM FROM HOME"}
            </span>
            <strong className="mt-1 block text-sm text-[var(--navy-900)]">
              {isHe ? "תדריך בעברית לפני הטיסה" : "Pre-trek Hebrew Zoom"}
            </strong>
            <span className="mt-0.5 block text-xs text-[var(--ink-500)]">
              {isHe
                ? "שיחה על גובה, ביגוד, כשרות ושבת עוד לפני האריזה."
                : "Cover altitude, gear, and dietary planning before packing."}
            </span>
          </div>
          <div className="border-b border-[var(--line)] pb-3 sm:border-e sm:border-b-0 sm:pe-4 sm:pb-0">
            <span className="sd-mono text-[11px] font-bold text-[var(--ember-600)]">
              02 · {isHe ? "טאמל, קטמנדו" : "THAMEL BRIEFING"}
            </span>
            <strong className="mt-1 block text-sm text-[var(--navy-900)]">
              {isHe ? "פגישת קפה פנים מול פנים" : "In-person Thamel coffee"}
            </strong>
            <span className="mt-0.5 block text-xs text-[var(--ink-500)]">
              {isHe
                ? "התאמת ציוד, חלוקת מפות ובדיקת ביטוח חילוץ לפני היציאה."
                : "Gear fit check, permit handoff, and rescue policy check."}
            </span>
          </div>
          <div className="border-b border-[var(--line)] pb-3 sm:border-e sm:border-b-0 sm:pe-4 sm:pb-0">
            <span className="sd-mono text-[11px] font-bold text-[var(--ember-600)]">
              03 · {isHe ? "שקיפות מטבח" : "KOSHER HONESTY"}
            </span>
            <strong className="mt-1 block text-sm text-[var(--navy-900)]">
              {isHe ? "בתי תה ללא השגחה" : "No rabbinical certification"}
            </strong>
            <span className="mt-0.5 block text-xs text-[var(--ink-500)]">
              {isHe
                ? "ארוחות צמחוניות חמות או מארזים יבשים סגורים מקטמנדו."
                : "Shared teahouse kitchens; vegetarian or sealed dry-pack options."}
            </span>
          </div>
          <div>
            <span className="sd-mono text-[11px] font-bold text-[var(--ember-600)]">
              04 · {isHe ? "בית חב״ד" : "CHABAD PROXIMITY"}
            </span>
            <strong className="mt-1 block text-sm text-[var(--navy-900)]">
              {isHe ? "קרבה בקטמנדו ופוקהרה" : "Kathmandu & Pokhara access"}
            </strong>
            <span className="mt-0.5 block text-xs text-[var(--ink-500)]">
              {isHe
                ? "ללא שיוך רשמי; כתובות ושעות"
                : "No official affiliation; hours"}{" "}
              <span className="sd-placeholder">[to verify]</span>
            </span>
          </div>
        </section>

        <div className="detail-grid">
          {/* Form Column */}
          <div className="min-w-0 space-y-8">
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

            {/* Reassurance Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="sd-card p-5">
                <Shield className="size-5 text-[var(--blue-600)]" />
                <h3 className="mt-3 text-sm font-bold text-[var(--navy-900)]">
                  {isHe ? "בטיחות אלפינית מירבית" : "Alpine Safety Standards"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
                  {isHe
                    ? "מדריכים מקומיים מוסמכים, מעקב גובה מסודר והכנה מראש בקטמנדו."
                    : "Certified local guides, structured acclimatization pacing, and pre-trek briefings."}
                </p>
              </div>

              <div className="sd-card p-5">
                <HeartHandshake className="size-5 text-[var(--blue-600)]" />
                <h3 className="mt-3 text-sm font-bold text-[var(--navy-900)]">
                  {isHe ? "התאמה למטייל הישראלי" : "Israeli Trekker Friendly"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
                  {isHe
                    ? "תדריכים בעברית, הנחיות לבתי חב״ד (ללא שיוך רשמי) ותיאום תזונה מציאותי."
                    : "Hebrew-fluent briefings, Chabad proximity notes (no affiliation), and dietary coordination."}
                </p>
              </div>

              <div className="sd-card p-5">
                <Compass className="size-5 text-[var(--blue-600)]" />
                <h3 className="mt-3 text-sm font-bold text-[var(--navy-900)]">
                  {isHe ? "שקיפות מלאה" : "Transparent Quotations"}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-500)]">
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
            <div className="sd-card sd-card--dark space-y-5 p-6">
              <h2 className="sd-h3 text-white">
                {isHe ? "מה קורה אחרי שליחת הפנייה?" : "What Happens Next"}
              </h2>

              <ol className="sd-timeline">
                {steps.map((item, idx) => (
                  <li
                    key={item.step}
                    className={`sd-tl-item ${idx === 0 ? "is-now" : ""}`}
                  >
                    <span className="sd-tl-item__dot" aria-hidden="true" />
                    <strong className="block text-sm font-semibold text-white">
                      <span className="sd-mono me-1.5 text-[var(--glacier-400)]">
                        {item.step}
                      </span>
                      {item.title}
                    </strong>
                    <span className="mt-0.5 block text-xs leading-relaxed text-white/75">
                      {item.desc}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="space-y-2.5 border-t border-white/15 pt-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sd-btn sd-btn--ember sd-btn--sm sd-btn--block"
                >
                  <MessageSquare className="size-3.5" />
                  <span>{isHe ? "שאלה מהירה בוואטסאפ" : "Chat on WhatsApp"}</span>
                </a>
                <Link
                  href={`/${locale}/contact`}
                  className="sd-btn sd-btn--glass sd-btn--sm sd-btn--block"
                >
                  <CheckCircle2 className="size-3.5 text-[var(--glacier-400)]" />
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
