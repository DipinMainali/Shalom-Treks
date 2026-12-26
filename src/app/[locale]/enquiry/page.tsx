import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getAllTrips } from "@/server/db/repositories/trip-repository";
import { EnquiryFormClient } from "@/features/enquiries/components/enquiry-form-client";
import { PageIntro } from "@/components/ui/page-intro";
import { Shield, HeartHandshake, Compass } from "lucide-react";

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

  return (
    <main className="transaction-page w-full pb-16">
      <PageIntro
        alignment="center"
        eyebrow={
          isHe ? "התאמה אישית מלאה ללא פשרות" : "Tailor-made Alpine Journeys"
        }
        title={messages.enquiryTitle}
        description={messages.enquirySubtitle}
      />

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Form Container */}
        <div>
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
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="surface-card p-6">
            <Shield className="size-6 text-[var(--mountain-blue)]" />
            <h3 className="text-foreground mt-3 text-sm font-bold">
              {isHe ? "בטיחות אלפינית מירבית" : "Alpine Safety & Standards"}
            </h3>
            <p className="text-foreground/65 mt-1.5 text-xs leading-relaxed">
              {isHe
                ? "מדריכי שרפה מוסמכים, מכשירי תקשורת לווייניים וביטוח פינוי מוסדר."
                : "Certified Sherpa guides, satellite communication, and rapid evacuation protocols."}
            </p>
          </div>

          <div className="surface-card p-6">
            <HeartHandshake className="size-6 text-[var(--mountain-blue)]" />
            <h3 className="text-foreground mt-3 text-sm font-bold">
              {isHe ? "התאמה מלאה למטייל הישראלי" : "Israeli Trekker Friendly"}
            </h3>
            <p className="text-foreground/65 mt-1.5 text-xs leading-relaxed">
              {isHe
                ? "תדריכים מקצועיים בעברית, ליווי לבתי חב״ד בקטמנדו ופוקהרה, וייעוץ תזונתי מתאים."
                : "Hebrew-fluent trip briefings, Chabad House coordinates, and vegetarian/kosher dietary care."}
            </p>
          </div>

          <div className="surface-card p-6">
            <Compass className="size-6 text-[var(--mountain-blue)]" />
            <h3 className="text-foreground mt-3 text-sm font-bold">
              {isHe ? "גמישות ושקיפות מלאה" : "Guaranteed Transparency"}
            </h3>
            <p className="text-foreground/65 mt-1.5 text-xs leading-relaxed">
              {isHe
                ? "הצעות מחיר מפורטות ללא הפתעות או עמלות נסתרות, עם שירות וואטסאפ אישי וצמוד."
                : "Itemized price breakdowns with locked pricing guarantees and direct 24/7 WhatsApp response."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
