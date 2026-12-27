import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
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
  Video,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getTrustPagesCopy(locale as Locale).contact;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ slot?: string }>;
}) {
  const { locale } = await params;
  const { slot } = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const trustCopy = getTrustPagesCopy(validLocale);
  const copy = trustCopy.contact;
  const isHe = validLocale === "he";

  const selectedSlot =
    copy.callDesk.slots.find((s) => s.id === slot) ?? copy.callDesk.slots[0];

  const consultationTopics = isHe
    ? [
        {
          icon: Compass,
          title: "בחירת מסלול ודרגת קושי",
          text: "השוואה כנה בין אוורסט, אנאפורנה ולנגטנג לפי הניסיון, הגיל ומספר הימים שלכם.",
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
          text: "מה חובה לכלול בביטוח חילוץ בגובה ואיזה ציוד כדאי להביא או לשכור בטאמל.",
        },
        {
          icon: Briefcase,
          title: "שדרוג לטרק פרטי",
          text: "הוספת פורטרים, התאמת מלונות בקטמנדו ושינוי קצב הימים בהתאם לצורך.",
        },
        {
          icon: Plane,
          title: "המשך לפוקרה או צ׳יטוואן",
          text: "שילוב ימי מנוחה, אגם פוקרה או ספארי טבע לאחר הירידה מההרים.",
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
          text: "Guidance on spring/autumn windows, Lukla flight buffers, e-TIMS cards, and national park entry permits.",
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
    <main className="w-full bg-[var(--paper)] pb-16">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.subtitle}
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

      {/* Primary Contact & Illustrative 15-Min Call Desk */}
      <section className="sd-container py-12">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Direct WhatsApp + 15-Min Call Slot Picker */}
          <div className="sd-card--dark sd-card--pad-lg flex flex-col justify-between gap-6 rounded-3xl bg-[var(--navy-900)] text-white lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-[var(--glacier-500)] text-[var(--navy-900)] shadow">
                  <MessageSquare className="size-6" aria-hidden="true" />
                </div>
                <Badge variant="navy">{copy.callDesk.tzLabel}</Badge>
              </div>

              <div>
                <h2 className="sd-h3 text-white">{copy.callDesk.whatsappTitle}</h2>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {copy.callDesk.whatsappDesc}
                </p>
              </div>

              {/* Illustrative 15-min call slots */}
              <div className="space-y-2.5 rounded-2xl border border-white/15 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[var(--glacier-400)]">
                    <Video className="size-3.5" aria-hidden="true" />
                    {copy.callDesk.slotTitle}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {copy.callDesk.slots.map((s) => {
                    const active = selectedSlot.id === s.id;
                    return (
                      <Link
                        key={s.id}
                        href={`/${validLocale}/contact?slot=${s.id}`}
                        className={`rounded-xl border p-2.5 text-start transition ${
                          active
                            ? "border-[var(--glacier-400)] bg-[var(--glacier-500)]/20 text-white"
                            : "border-white/15 bg-white/5 text-white/80 hover:border-white/35"
                        }`}
                      >
                        <b className="block text-xs">{s.day}</b>
                        <bdi dir="ltr" className="sd-mono mt-0.5 block text-[10px] text-[var(--glacier-200)]">
                          {s.time}
                        </bdi>
                      </Link>
                    );
                  })}
                </div>
                <p className="text-[11px] text-white/70">
                  {copy.callDesk.selectedConfirm}{" "}
                  <span className="font-bold text-white">
                    {selectedSlot.day} ·{" "}
                    <bdi dir="ltr" className="sd-mono">
                      {selectedSlot.time}
                    </bdi>
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl(
                  isHe
                    ? `שלום שלום טרקס! אשמח לשיחת היכרות (${selectedSlot.day} ${selectedSlot.time}).`
                    : `Shalom Treks! I'd love a 15-min planning call (${selectedSlot.day} ${selectedSlot.time}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sd-btn sd-btn--ember sd-btn--block"
              >
                <MessageSquare className="size-4" aria-hidden="true" />
                <span>{copy.callDesk.whatsappBtn}</span>
              </a>
              <p className="text-center text-xs text-white/70">
                {copy.callDesk.deskHours}
              </p>
            </div>
          </div>

          {/* Office & Action Channels (with [to supply] phone placeholders) */}
          <div className="sd-card sd-card--pad-lg flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-5">
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.hq.title}</h2>

              <div className="sd-grid sd-g-2">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4">
                  <MapPin className="size-5 text-[var(--blue-600)]" aria-hidden="true" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy-900)]">
                    {copy.hq.locationLabel}
                  </strong>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--ink-500)]">
                    {copy.hq.locationAddress}
                  </span>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4">
                  <Mail className="size-5 text-[var(--blue-600)]" aria-hidden="true" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy-900)]">
                    {copy.hq.emailLabel}
                  </strong>
                  <bdi
                    dir="ltr"
                    className="sd-mono mt-1 block text-xs text-[var(--ink-500)]"
                  >
                    {CONTACT_CONFIG.supportEmail}
                    <br />
                    {CONTACT_CONFIG.bookingsEmail}
                  </bdi>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4">
                  <Phone className="size-5 text-[var(--blue-600)]" aria-hidden="true" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy-900)]">
                    {copy.hq.opsLineLabel}
                  </strong>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="sd-placeholder">
                      {copy.hq.opsLinePlaceholder}
                    </span>
                    <span className="text-[11px] text-[var(--ink-500)]">
                      {isHe
                        ? "יימסר מספר מקומי מאומת לפני השקה"
                        : "Verified Kathmandu line added prior to launch"}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4">
                  <Clock className="size-5 text-[var(--blue-600)]" aria-hidden="true" />
                  <strong className="mt-2 block text-sm font-bold text-[var(--navy-900)]">
                    {copy.hq.hoursLabel}
                  </strong>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--ink-500)]">
                    {copy.hq.hoursValue}
                  </span>
                </div>
              </div>

              {/* R-C1 Hebrew Zoom & Thamel Briefing Callout */}
              <div className="sd-card sd-card--tint sd-card--pad flex items-start gap-3">
                <Languages className="mt-0.5 size-5 shrink-0 text-[var(--blue-600)]" />
                <div>
                  <b className="block text-sm font-bold text-[var(--navy-900)]">
                    {copy.hq.zoomTitle}
                  </b>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-700)]">
                    {copy.hq.zoomDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[var(--line)] pt-5">
              <Link
                href={`/${validLocale}/enquiry`}
                className="sd-btn sd-btn--navy sd-btn--sm"
              >
                <span>{messages.navEnquiry}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${validLocale}/trip-builder`}
                className="sd-btn sd-btn--outline sd-btn--sm"
              >
                <Sliders className="size-3.5 text-[var(--blue-600)]" aria-hidden="true" />
                <span>{messages.ctaCustomize}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Trek Briefing & Support Photo Showcase */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="sd-eyebrow">
              {isHe ? "איך נראית התמיכה שלנו" : "From Arrival to Summit"}
            </span>
            <h2 className="sd-h2 text-white">
              {isHe
                ? "תדריך בקטמנדו וליווי לאורך כל המסלול"
                : "Pre-Trek Briefings & On-Trail Support"}
            </h2>
          </div>

          <div className="sd-grid sd-g-3">
            {briefingPhotos.map((card) => (
              <article
                key={card.title}
                className="sd-card--dark overflow-hidden rounded-2xl border border-white/15"
              >
                <div className="relative aspect-[16/10] bg-[var(--navy-800)]">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="sd-h4 text-white">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {card.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Topics Grid */}
      <section className="sd-container py-14 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="sd-eyebrow">
            {isHe ? "במה נוכל לעזור" : "Consultation Topics"}
          </p>
          <h2 className="sd-h2 text-[var(--navy-900)]">
            {isHe
              ? "נושאים שאפשר לתכנן איתנו מראש"
              : "What We Can Help You Plan"}
          </h2>
        </div>

        <div className="sd-grid sd-g-3">
          {consultationTopics.map(({ icon: Icon, title, text }) => (
            <div key={title} className="sd-card sd-card--pad space-y-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--glacier-100)] text-[var(--blue-600)]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="sd-h4 text-[var(--navy-900)]">{title}</h3>
              <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
