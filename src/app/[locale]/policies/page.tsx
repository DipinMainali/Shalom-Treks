import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { PageIntro } from "@/components/ui/page-intro";
import {
  ShieldCheck,
  FileText,
  RefreshCw,
  Lock,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Policies & Terms — Shalom Treks",
  description:
    "Deposit policy, quotation lock terms, cancellation rules, and traveler data privacy for Shalom Treks.",
};

export default async function PoliciesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const isHe = validLocale === "he";

  const sections = isHe
    ? [
        {
          icon: ShieldCheck,
          title: "מדיניות מקדמה ותשלומים",
          text: "הזמנות מאובטחות באמצעות מקדמה של 20% (או שיעור שנקבע בהצעה) לצורך הנפקת אישורי TIMS ושריון מדריך. יתרת התשלום משולמת 14 יום לפני היציאה או בקטמנדו. כל הצעות המחיר ננעלות בדולר אמריקאי (USD).",
        },
        {
          icon: FileText,
          title: "תוקף הצעות מחיר וגרסאות",
          text: "כל הצעת מחיר רשמית תקפה ל-14 יום ממועד ההנפקה. שינוי בהצעה על ידי הצוות יוצר גרסה חדשה ושומר היסטוריית גרסאות מלאה.",
        },
        {
          icon: RefreshCw,
          title: "ביטולים והחזרים",
          text: "ניתן להזיז תאריכים בתיאום מראש עד 21 יום לפני היציאה. במקרה של ביטול או שינוי, החזרים מתועדים ונבדקים ישירות מול הצוות לפי מצב הנפקת האישורים וטיסות הפנים.",
        },
        {
          icon: Lock,
          title: "פרטיות ואבטחת מידע",
          text: "פרטי הדרכון ואיש הקשר לשעת חירום משמשים אך ורק להנפקת אישורי הטרק ובטיחות בשטח. המערכת אינה שומרת פרטי כרטיס אשראי גולמיים.",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: "Deposit & Authoritative Currency Policy",
          text: "Bookings require a 20% deposit (or the trip's configured deposit rate) to issue official Nepal TIMS/conservation permits and assign your mountain guide. Remaining balances are due 14 days before departure or upon arrival in Kathmandu. All authoritative quotes lock in USD.",
        },
        {
          icon: FileText,
          title: "Quotation Snapshots & Validity",
          text: "Issued quotations remain locked and valid for 14 days. Staff revisions generate a new versioned snapshot while preserving prior versions for audit transparency.",
        },
        {
          icon: RefreshCw,
          title: "Cancellations & Refunds",
          text: "Date changes due to flight adjustments are accommodated up to 21 days before departure subject to permit/flight availability. Refunds are recorded and tracked against issued payments.",
        },
        {
          icon: Lock,
          title: "Traveler Data & Payment Security",
          text: "Passport details and emergency contacts are collected strictly for mountain permits and rescue readiness. Raw credit card numbers are never stored in our database.",
        },
      ];

  return (
    <main className="w-full pb-16">
      <PageIntro
        eyebrow={isHe ? "מדיניות ותנאים" : "Policies & Terms"}
        title={
          isHe
            ? "שקיפות מלאה לפני שיוצאים לדרך"
            : "Booking, Payment & Privacy Policies"
        }
        description={
          isHe
            ? "כללי המקדמה, תוקף הצעות המחיר, ביטולים ושמירת פרטיות המטיילים בשלום טרקס."
            : "Clear terms governing quotations, deposits, departures, refunds, and traveler privacy."
        }
        alignment="center"
      />

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {sections.map(({ icon: Icon, title, text }) => (
            <div key={title} className="surface-card p-7">
              <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                <Icon className="size-6" />
              </div>
              <h2 className="editorial-heading text-xl font-semibold text-[var(--navy)]">
                {title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--secondary-text)]">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href={`/${validLocale}/trip-builder`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[var(--mountain-blue)]"
          >
            <span>
              {isHe ? "לתחשיב מסלול בבונה הטיולים" : "Build & Price Your Trek"}
            </span>
            <ArrowRight className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </main>
  );
}
