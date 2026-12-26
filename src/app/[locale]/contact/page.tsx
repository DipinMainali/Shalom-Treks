import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { photoUrl } from "@/features/home/home-images";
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
  Languages,
  Compass,
  ShieldCheck,
  Plane,
  Briefcase,
} from "lucide-react";

export const metadata = {
  title: "Contact & Kathmandu Briefing Desk — Shalom Treks",
  description:
    "Connect with Shalom Treks in Kathmandu via WhatsApp, email, or our Thamel briefing desk for trekking advice and custom itineraries.",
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

  const consultationTopics = isHe
    ? [
        {
          icon: Compass,
          title: "בחירת מסלול ודרגת קושי",
          text: "השוואה כנה בין אברסט, אנפורנה ולנגטנג לפי הניסיון, הגיל ומספר הימים שלכם.",
        },
        {
          icon: Clock,
          title: "עונות, מזג אוויר ואישורים",
          text: "עדכוני עונה מומלצת, לוחות זמנים לטיסות פנים ללוקלה, והסבר על אישורי כניסה לשמורות.",
        },
        {
          icon: Languages,
          title: "תיאום בעברית וקבוצות",
          text: "בניית מסלול למשפחות, חברים או קבוצות מישראל עם תדריכים מסודרים וליווי שוטף.",
        },
        {
          icon: ShieldCheck,
          title: "ביטוחים וציוד מומלץ",
          text: "מה חובה לכלול בביטוח חילוץ בגובה ואיזה ציוד כדאי להביא או לשכור בתאמל.",
        },
        {
          icon: Briefcase,
          title: "שדרוג לטרק פרטי",
          text: "הוספת פורטרים, התאמת מלונות בקטמנדו ושינוי קצב הימים בהתאם לצורך.",
        },
        {
          icon: Plane,
          title: "המשך לפוקהרה או צ'יטוואן",
          text: "שילוב ימי מנוחה, אגם פוקהרה או ספארי טבע לאחר הירידה מההרים.",
        },
      ]
    : [
        {
          icon: Compass,
          title: "Route & Difficulty Matching",
          text: "Honest comparison between Everest, Annapurna, and Langtang based on your pace, altitude comfort, and travel window.",
        },
        {
          icon: Clock,
          title: "Seasons, Weather & Permits",
          text: "Guidance on spring/autumn windows, Lukla flight buffers, TIMS cards, and national park entry permits.",
        },
        {
          icon: Languages,
          title: "Hebrew & Group Coordination",
          text: "Private or small-group logistics for Israeli and international travelers, including bilingual pre-trek briefings.",
        },
        {
          icon: ShieldCheck,
          title: "Insurance & Gear Checks",
          text: "What your altitude evacuation coverage should include and which cold-weather layers to pack or rent in Thamel.",
        },
        {
          icon: Briefcase,
          title: "Private Guide & Porter Pacing",
          text: "Customize lodging tiers, porter ratios, and buffer days around your preferred comfort level.",
        },
        {
          icon: Plane,
          title: "Pokhara & Chitwan Extensions",
          text: "Extend your Nepal trip after trekking with lakeside recovery days or lowland wildlife excursions.",
        },
      ];

  const briefingPhotos = [
    {
      src: photoUrl("kathmanduStupa", 1000),
      title: isHe ? "איסוף ומפגש בקטמנדו" : "Arrival & Thamel Briefing",
      text: isHe
        ? "פגישת היכרות קצרה במשרדנו למעבר על מפת המסלול, מזג האוויר והציוד."
        : "Meet our team in Thamel to review maps, altitude plans, permits, and cold-weather gear.",
    },
    {
      src: photoUrl("summitHiker", 1000),
      title: isHe ? "תיאום צמוד בשטח" : "On-Trail Coordination",
      text: isHe
        ? "קשר רציף מול צוות התפעול בקטמנדו לכל שינוי לו״ז או שאלה לאורך המסלול."
        : "Our Kathmandu desk stays aligned with your guide for itinerary updates and support along the trail.",
    },
    {
      src: photoUrl("blueSkyPeak", 1000),
      title: isHe ? "חזרה רגועה ותמיכה מלאה" : "Post-Trek Wrap-Up",
      text: isHe
        ? "סיוע בהעברות, מלונות והמלצות להמשך הטיול בנפאל לאחר סיום הטרק."
        : "Smooth return transfers, luggage storage assistance, and tips for your next days in Nepal.",
    },
  ];

  return (
    <main className="w-full bg-[var(--cloud-white)]">
      <PageIntro
        eyebrow={messages.hebrewSupportBadge}
        title={
          isHe
            ? "דברו איתנו ישירות בקטמנדו"
            : "Connect With Our Kathmandu Desk"
        }
        description={
          isHe
            ? "אנחנו כאן לשאלות על מסלולים, עונות מומלצות, התאמות אישיות ותמחור שקוף בעברית ובאנגלית."
            : "Reach our local team for honest route consultation, seasonal advice, permit details, and tailored expedition planning."
        }
        backgroundImage={photoUrl("alpineLake", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navContact },
        ]}
        metaChips={[
          {
            label: isHe ? "וואטסאפ ישיר" : "Direct WhatsApp",
            icon: <MessageSquare className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "עברית ואנגלית" : "Hebrew & English",
            icon: <Languages className="size-3.5" aria-hidden="true" />,
          },
          {
            label: messages.footerLocation,
            icon: <MapPin className="size-3.5" aria-hidden="true" />,
          },
        ]}
        rightSlot={
          <div className="hidden w-48 shrink-0 lg:block">
            <Image
              src="/images/3d/ops-command-globe.png"
              alt=""
              width={200}
              height={200}
              unoptimized
              className="art-3d-float art-3d-cutout aspect-square w-full"
            />
          </div>
        }
      />

      {/* Primary Contact Hub */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Direct WhatsApp Channel Card */}
          <div className="builder-summary-dark flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-[var(--glacier)] text-[var(--navy)] shadow-lg">
                <MessageSquare className="size-7" />
              </div>

              <h2 className="editorial-heading text-2xl font-bold text-white sm:text-3xl">
                {isHe ? "שיחה ישירה בוואטסאפ" : "Direct WhatsApp Chat"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {isHe
                  ? "קישור ישיר לצוות האופרציה שלנו בקטמנדו. מתאים להתייעצות מהירה לפני טיסה או לבירור זמינות לתאריכים שלכם."
                  : "Start a direct conversation with our Kathmandu operations desk to discuss route options, dates, or group logistics in English or Hebrew."}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--glacier)] py-3.5 text-center text-sm font-extrabold text-[var(--navy)] shadow-md transition hover:bg-[var(--glacier-highlight)]"
              >
                <MessageSquare className="size-4" />
                <span>
                  {isHe ? "פתיחת שיחה בוואטסאפ" : "Open WhatsApp Chat"}
                </span>
              </a>
              <p className="text-center text-xs text-slate-300">
                {isHe
                  ? "שעות פעילות המשרד: ראשון–שישי, 08:00–20:00 (שעון נפאל)"
                  : "Desk hours: Sunday–Friday, 08:00 AM–08:00 PM NPT"}
              </p>
            </div>
          </div>

          {/* Office & Action Channels */}
          <div className="glass-light-card flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
            <div>
              <h2 className="editorial-heading text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                {isHe ? "משרדי החברה בקטמנדו" : "Kathmandu Headquarters"}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-color)] bg-white/75 p-4">
                  <MapPin className="size-5 text-[var(--mountain-blue)]" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy)]">
                    {isHe ? "מיקום המשרד" : "Office Location"}
                  </strong>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--secondary-text)]">
                    Thamel Marg (Opposite Garden of Dreams), Kathmandu 44600,
                    Nepal
                  </span>
                </div>

                <div className="rounded-2xl border border-[var(--border-color)] bg-white/75 p-4">
                  <Mail className="size-5 text-[var(--mountain-blue)]" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy)]">
                    {isHe ? "פניות באימייל" : "Email Enquiries"}
                  </strong>
                  <span
                    dir="ltr"
                    className="mt-1 block font-mono text-xs text-[var(--secondary-text)]"
                  >
                    {CONTACT_CONFIG.supportEmail}
                    <br />
                    {CONTACT_CONFIG.bookingsEmail}
                  </span>
                </div>

                <div className="rounded-2xl border border-[var(--border-color)] bg-white/75 p-4">
                  <Phone className="size-5 text-[var(--mountain-blue)]" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy)]">
                    {isHe ? "מוקד תפעול וחירום" : "Operations Line"}
                  </strong>
                  <span
                    dir="ltr"
                    className="mt-1 block font-mono text-xs text-[var(--secondary-text)]"
                  >
                    +977-1-4250000
                    <br />
                    +977-9851000000
                  </span>
                </div>

                <div className="rounded-2xl border border-[var(--border-color)] bg-white/75 p-4">
                  <Clock className="size-5 text-[var(--mountain-blue)]" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy)]">
                    {isHe ? "שעות פעילות המשרד" : "Office Hours"}
                  </strong>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--secondary-text)]">
                    {isHe
                      ? "ראשון–שישי: 08:00–20:00 NPT (זמינות לקבוצות פעילות בשטח)"
                      : "Sun – Fri: 08:00 AM – 08:00 PM NPT (24/7 line for active treks)"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-6">
              <Link
                href={`/${validLocale}/enquiry`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--mountain-blue)]"
              >
                <span>{messages.navEnquiry}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${validLocale}/trip-builder`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--mountain-blue)]/25 bg-white px-5 py-2.5 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
              >
                <Sliders className="size-3.5 text-[var(--mountain-blue)]" />
                <span>{messages.ctaCustomize}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Trek Briefing & Support Photo Showcase */}
      <section className="sec sec--dark">
        <div className="container-home">
          <div className="sec__head">
            <span className="sec-eyebrow">
              {isHe ? "איך נראית התמיכה שלנו" : "From Arrival to Summit"}
            </span>
            <h2 className="sec-title">
              {isHe
                ? "תדריך בקטמנדו וליווי לאורך כל המסלול"
                : "Pre-Trek Briefings & On-Trail Support"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {briefingPhotos.map((card) => (
              <article
                key={card.title}
                className="surface-glass-dark overflow-hidden"
              >
                <div className="relative aspect-[16/10] bg-[var(--deep-ocean)]">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="editorial-heading text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {card.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Topics Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="mb-8 max-w-2xl">
          <p className="sec-eyebrow">
            {isHe ? "במה נוכל לעזור" : "Consultation Topics"}
          </p>
          <h2 className="editorial-heading mt-1.5 text-2xl font-bold text-[var(--navy)] sm:text-4xl">
            {isHe
              ? "נושאים שאפשר לתכנן איתנו מראש"
              : "What We Can Help You Plan"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {consultationTopics.map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass-light-card p-6">
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                <Icon className="size-5" />
              </div>
              <h3 className="editorial-heading text-base font-bold text-[var(--navy)]">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--secondary-text)]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
