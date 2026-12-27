import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { TravelerTrustSidebarCard } from "@/components/ui/traveler-trust-sidebar-card";
import {
  ShieldCheck,
  FileText,
  RefreshCw,
  Lock,
  ArrowRight,
  HeartPulse,
  Stamp,
  MessageSquare,
  Moon,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const isHe = locale === "he";
  return {
    title: isHe
      ? "מדיניות, אישורים ותנאי הזמנה | שלום טרקס"
      : "Policies, Permits & Terms | Shalom Treks",
    description: isHe
      ? "מדיניות ברורה לנעילת הצעת מחיר בדולר ל-14 יום, מקדמות, שינוי תאריכים, ביטוח חילוץ חובה, אישורים, גבולות שבת וכשרות בבתי התה ופרטיות מטיילים."
      : "Clear booking policies covering USD quote locks, permit deposits, date changes, mandatory rescue insurance, permits, Shabbat/kosher teahouse limits, and traveler privacy.",
  };
}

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
  const messages = getMessages(validLocale);
  const trustCopy = getTrustPagesCopy(validLocale);
  const policyExtra = trustCopy.policies;
  const badges = trustCopy.badges;
  const isHe = validLocale === "he";

  const sections = isHe
    ? [
        {
          id: "quote-lock",
          icon: FileText,
          title: "תוקף הצעות מחיר וגרסאות נעולות",
          text: "כל הצעת מחיר רשמית מונפקת בדולר אמריקאי (USD) ונשארת תקפה ל-14 יום ממועד ההנפקה. כאשר הצוות מעדכן תוספת, קבוצה או לוח זמנים, נוצרת גרסה חדשה ושקופה בעוד היסטוריית הגרסאות הקודמת נשמרת למעקב.",
          points: [
            "מטבע סמכותי אחיד להצעות ותמחור: USD",
            "היסטוריית גרסאות מלאה לפני אישור סופי",
          ],
        },
        {
          id: "deposits",
          icon: ShieldCheck,
          title: "מדיניות מקדמה ולוח תשלומים",
          text: "הזמנות מאובטחות באמצעות מקדמה של 20% (או האחוז המוגדר למסלול הספציפי) לצורך הנפקת אישורי TIMS ושמורות ושריון המדריך. יתרת התשלום מוסדרת 14 יום לפני היציאה או במשרדנו בקטמנדו בהתאם לסיכום.",
          points: [
            "כל תשלום מתועד עם אסמכתא וסטטוס מאושר",
            "אין דימוי של אישור תשלום — אישור ניתן רק לאחר אימות",
          ],
        },
        {
          id: "changes",
          icon: RefreshCw,
          title: "שינויי תאריכים, ביטולים והחזרים",
          text: "ניתן לתאם שינוי תאריכים עד 21 יום לפני היציאה בכפוף לזמינות טיסות פנים ואישורים. במקרה של ביטול או עיכוב טיסה, בקשות החזר נבחנות ונרשמות ישירות מול הצוות לפי עלויות שכבר הוצאו מול ספקי השטח.",
          points: [
            "מומלץ להשאיר יום גיבוי לפני טיסת החזור מקטמנדו",
            "עדכוני ביטול או החזר מתועדים בשקיפות מול הלקוח",
          ],
        },
        {
          id: "insurance",
          icon: HeartPulse,
          title: "ביטוח חילוץ ואחריות רפואית בגובה",
          text: "לכל מסלול מעל 3,000 מטר נדרש ביטוח נסיעות אישי פעיל הכולל חילוץ והטסה במסוק בגובה המירבי של המסלול וטיפול רפואי. המטיילים מתבקשים לשתף את פרטי הפוליסה ואיש הקשר לשעת חירום לפני תחילת הטרק.",
          points: [
            "כיסוי מפורש לגובה המירבי של המסלול המתוכנן",
            "מומלץ לבדוק חריגי ביטוח עבור טיולים מעל 5,000 מטר",
          ],
        },
        {
          id: "permits",
          icon: Stamp,
          title: "אישורי כניסה ונהלי שמורות טבע",
          text: "צוות קטמנדו מטפל בתיאום אישורי השמורה הרלוונטיים (כגון Sagarmatha, Annapurna Conservation Area או Langtang) בהתאם לדרישות הרשות המקומית ולנתוני הדרכון שסופקו מראש.",
          points: [
            "נדרשים צילום דרכון ותמונת פספורט עדכנית",
            "עמידה בכללי שמירת טבע ונהלי מדריכים מקומיים",
          ],
        },
        {
          id: "privacy",
          icon: Lock,
          title: "פרטיות ואבטחת מידע",
          text: "פרטי דרכון, העדפות תזונה ואנשי קשר לחירום משמשים אך ורק להנפקת אישורים ובטיחות בשטח. המערכת אינה שומרת מספרי כרטיס אשראי גולמיים.",
          points: [
            "גישה מוגבלת למידע אישי רק לצוות המורשה",
            "אפס שמירה של פרטי כרטיס אשראי רגישים",
          ],
        },
        {
          id: policyExtra.shabbatCard.id,
          icon: Moon,
          title: policyExtra.shabbatCard.title,
          text: policyExtra.shabbatCard.text,
          points: policyExtra.shabbatCard.points,
        },
      ]
    : [
        {
          id: "quote-lock",
          icon: FileText,
          title: "Quotation Snapshots & Validity",
          text: "Formal quotations are locked in authoritative USD and remain valid for 14 days from issue. When staff revise group size, dates, or add-ons, a new versioned snapshot is generated while prior versions stay intact for audit clarity.",
          points: [
            "Authoritative pricing currency: USD",
            "Full immutable snapshot history before booking confirmation",
          ],
        },
        {
          id: "deposits",
          icon: ShieldCheck,
          title: "Deposit & Payment Schedule",
          text: "Bookings require a 20% deposit (or the trip's configured deposit rate) to arrange Nepal TIMS/conservation permits and assign your lead guide. Remaining balances are due 14 days before departure or in Kathmandu as agreed on your quote.",
          points: [
            "Every recorded payment carries explicit verification status",
            "No simulated payment confirmations on live quotes",
          ],
        },
        {
          id: "changes",
          icon: RefreshCw,
          title: "Date Changes, Cancellations & Refunds",
          text: "Date adjustments caused by international flight changes are accommodated up to 21 days prior to departure subject to domestic flight and permit availability. Refunds are tracked transparently against committed permit and flight costs.",
          points: [
            "Build a buffer day in Kathmandu before flying home",
            "Refund assessments are itemized and confirmed with staff",
          ],
        },
        {
          id: "insurance",
          icon: HeartPulse,
          title: "Mandatory Altitude & Rescue Insurance",
          text: "All treks above 3,000m require active personal travel insurance covering helicopter evacuation up to your route's maximum elevation plus emergency medical care. Please share your insurer, policy number, and emergency contact prior to departure.",
          points: [
            "Confirm explicit altitude ceiling matches your itinerary",
            "Double-check exclusions for high passes over 5,000m",
          ],
        },
        {
          id: "permits",
          icon: Stamp,
          title: "Permits & National Park Regulations",
          text: "Our Kathmandu desk coordinates official entry permits (Sagarmatha, ACAP, Langtang, or TIMS as applicable) using passport details submitted ahead of arrival and follows Nepal Tourism Board trail regulations.",
          points: [
            "Valid passport copy and digital passport photo required",
            "Leave-no-trace trekking standards on every departure",
          ],
        },
        {
          id: "privacy",
          icon: Lock,
          title: "Traveler Data & Payment Security",
          text: "Passport records, dietary notes, and emergency contacts are collected strictly for mountain permits and field safety coordination. Raw credit card numbers are never stored in our database.",
          points: [
            "Role-restricted internal access to traveler records",
            "Zero storage of raw payment card numbers",
          ],
        },
        {
          id: policyExtra.shabbatCard.id,
          icon: Moon,
          title: policyExtra.shabbatCard.title,
          text: policyExtra.shabbatCard.text,
          points: policyExtra.shabbatCard.points,
        },
      ];

  return (
    <main className="w-full bg-[var(--paper)] pb-16">
      <PageIntro
        compact
        eyebrow={isHe ? "מדיניות ותנאים" : "Policies & Terms"}
        title={
          isHe
            ? "שקיפות מלאה לפני שיוצאים לדרך"
            : "Clear Booking, Safety & Privacy Policies"
        }
        description={
          isHe
            ? "הנחיות מסודרות למקדמות, תוקף הצעות מחיר, ביטוחי חילוץ בגובה, אישורי שמורה, גבולות שבת וכשרות בבתי התה ופרטיות המטיילים."
            : "Straightforward rules covering USD quote locks, permit deposits, date changes, rescue insurance, teahouse Shabbat/kosher limits, and data privacy."
        }
        backgroundImage={photoUrl("cairnFlags", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: isHe ? "מדיניות ותנאים" : "Policies & Terms" },
        ]}
        metaChips={[
          {
            label: isHe ? "נעילת מחיר ל-14 יום" : "14-Day USD Quote Lock",
            icon: <FileText className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "מקדמת אישורים 20%" : "20% Permit Deposit",
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "אפס שמירת כרטיסים" : "Zero Card Storage",
            icon: <Lock className="size-3.5" aria-hidden="true" />,
          },
        ]}
        rightSlot={
          <div className="hidden w-44 shrink-0 lg:block">
            <Image
              src="/images/3d/alpine-portal-pass.png"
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
        <div className="discovery-grid">
          {/* Sticky Quick-Nav + Trust Card */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <nav
              aria-label={isHe ? "ניווט מהיר בסעיפי המדיניות" : "Policy sections"}
              className="sd-card p-5"
            >
              <p className="mb-3 text-[11px] font-bold tracking-wider text-[var(--blue-600)] uppercase">
                {isHe ? "מעבר מהיר לסעיף" : "Jump to Section"}
              </p>
              <ul className="space-y-1.5 text-xs">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded-lg px-2.5 py-2 font-medium text-[var(--navy-900)] transition hover:bg-[var(--glacier-100)] hover:text-[var(--blue-600)]"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-[var(--line)] pt-3">
                <Link
                  href={`/${validLocale}/rules`}
                  className="sd-btn sd-btn--outline sd-btn--sm sd-btn--block"
                >
                  <span>{policyExtra.depositDecision.rulesLinkLabel}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </nav>

            <TravelerTrustSidebarCard
              locale={validLocale}
              artSrc="/images/3d/alpine-portal-pass.png"
            />
          </aside>

          {/* Main Policy Content Column */}
          <div className="min-w-0 space-y-6">
            {/* Editorial Trail Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  src: photoUrl("snowRidge", 800),
                  label: isHe ? "ביטוחי גובה" : "High-Altitude Safety",
                },
                {
                  src: photoUrl("mountainRidgeHike", 800),
                  label: isHe ? "אישורי כניסה" : "Verified Permits",
                },
                {
                  src: photoUrl("himalayaSnowPeak", 800),
                  label: isHe ? "תמחור שקוף" : "Locked USD Quotes",
                },
              ].map((photo) => (
                <div
                  key={photo.label}
                  className="photo-mosaic__tile min-h-[9.5rem]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <span className="photo-mosaic__caption">{photo.label}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {sections.map(({ id, icon: Icon, title, text, points }) => (
                <article
                  key={id}
                  id={id}
                  className="sd-card scroll-mt-28 p-6 sm:p-7"
                >
                  <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-[var(--glacier-100)] text-[var(--blue-600)]">
                    <Icon className="size-6" />
                  </div>
                  <h2 className="sd-h3 text-[var(--navy-900)]">{title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-500)]">
                    {text}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-3.5 text-xs text-[var(--navy-900)]">
                    {points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--glacier-500)]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* T1 Draft Cancellation Schedule + Deposit Protection [OPEN DECISION] */}
            <div className="sd-card sd-card--pad-lg space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="sd-eyebrow">
                    {policyExtra.depositDecision.eyebrow}
                  </span>
                  <h2 className="sd-h3 mt-1 text-[var(--navy-900)]">
                    {policyExtra.depositDecision.title}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="sd-proposed-flag">{badges.openDecision}</span>
                  <span className="sd-proposed-flag">{badges.proposed}</span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[var(--ink-700)] sm:text-sm">
                {policyExtra.depositDecision.text}
              </p>

              <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4">
                <b className="mb-3 block text-xs font-bold uppercase tracking-wider text-[var(--blue-600)]">
                  {policyExtra.depositDecision.scheduleTitle}
                </b>
                <div className="space-y-2 text-xs">
                  {policyExtra.depositDecision.rows.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between gap-3 border-b border-dashed border-[var(--line)] pb-1.5 last:border-b-0"
                    >
                      <span className="text-[var(--ink-700)]">{r.label}</span>
                      <span className="sd-mono font-bold text-[var(--navy-900)]">
                        {r.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/${validLocale}/rules`}
                  className="sd-btn sd-btn--outline sd-btn--sm"
                >
                  <span>{policyExtra.depositDecision.rulesLinkLabel}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>

            {/* Bottom Action Band */}
            <div className="builder-summary-dark flex flex-col items-start justify-between gap-5 p-7 sm:flex-row sm:items-center">
              <div>
                <h2 className="editorial-heading text-xl font-bold text-white sm:text-2xl">
                  {isHe
                    ? "רוצים לבדוק פרטים לפני שמזמינים?"
                    : "Have a Question Before Booking?"}
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  {isHe
                    ? "דברו איתנו ישירות או התחילו בהרכבת הצעה ראשונית ללא התחייבות."
                    : "Talk directly with our Kathmandu desk or configure a transparent estimate in our Trip Builder."}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href={`/${validLocale}/enquiry`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  <MessageSquare className="size-3.5" />
                  <span>{messages.navEnquiry}</span>
                </Link>
                <Link
                  href={`/${validLocale}/trip-builder`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--glacier)] px-5 py-3 text-xs font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
                >
                  <span>
                    {isHe ? "לבונה הטיולים" : "Build & Price Your Trek"}
                  </span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
