import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import {
  ShieldCheck,
  HeartHandshake,
  Compass,
  Award,
  ArrowRight,
  Languages,
  MapPin,
  Mountain,
  Users,
  Sparkles,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isHe = locale === "he";
  return {
    title: isHe
      ? "אודות שלום טרקס — המשימה והמורשת שלנו בהימלאיה"
      : "About Shalom Treks — Our Mission, Guides & Himalayan Heritage",
    description: isHe
      ? "הכירו את שלום טרקס בקטמנדו: מדריכי שטח מקומיים, ליווי בעברית ובאנגלית, התאקלמות מאוזנת ושקיפות מלאה."
      : "Discover Shalom Treks in Kathmandu: local Sherpa and Tamang mountain leaders, bilingual English/Hebrew care, acclimatization-first expeditions, and transparent planning.",
  };
}

export default async function AboutPage({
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

  const gallery = [
    {
      src: photoUrl("hikersTrail", 1400),
      caption: isHe
        ? "צעידה בקצב מותאם לאורך שבילי ההימלאיה הגבוהים"
        : "Steady, acclimatization-first pacing along high Himalayan trails",
    },
    {
      src: photoUrl("nepalPrayerFlags", 1000),
      caption: isHe
        ? "תרבות מקומית, מנזרים עתיקים ודגלי תפילה צבעוניים"
        : "Living mountain culture, monasteries, and windswept prayer flags",
    },
    {
      src: photoUrl("expeditionCampTent", 1000),
      caption: isHe
        ? "מחנות אלפיניים ושירות שטח מאורגן מקטמנדו"
        : "Organized mountain logistics and support coordinated from Kathmandu",
    },
    {
      src: photoUrl("kathmanduStupa", 1000),
      caption: isHe
        ? "תדריכי הכנה ומפגש היכרות בלב קטמנדו לפני היציאה"
        : "Pre-trek briefings and gear checks in Kathmandu before departure",
    },
  ];

  const pillars = isHe
    ? [
        {
          icon: ShieldCheck,
          title: "בטיחות אלפינית ומדריכים מקומיים",
          text: "צוות המדריכים המקומיים שלנו מכיר כל עיקול, מעבר הרים ושינוי מזג אוויר. לפני כל מסלול מתבצע תדריך גובה וציוד, ובמהלך הטרק אנו עוקבים אחר הסתגלות המטיילים לגובה.",
        },
        {
          icon: Compass,
          title: "קצב התאקלמות מאוזן",
          text: "איננו ממהרים לפסגה. המסלולים בנויים עם עלייה הדרגתית, ימי מנוחה מובנים במקומות מפתח, ואפשרות להתאים את הקצב לקבוצה או לטרק פרטי.",
        },
        {
          icon: HeartHandshake,
          title: "ליווי אישי בעברית ובאנגלית",
          text: "תדריך הכנה בעברית, סיוע בבחירת מסלול, התאמות תזונה כשרה או צמחונית ככל שניתן במסלול, ותיאום שוטף בוואטסאפ מול צוות קטמנדו.",
        },
        {
          icon: Award,
          title: "שקיפות מלאה בהצעות המחיר",
          text: "כל הצעת מחיר מפורטת בדולר אמריקאי (USD) ונשמרת בגרסה נעולה. אתם יודעים מראש מה כלול באישורים, בלינה, בהעברות ובמדריכים.",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: "Local Mountain Leaders & Safety",
          text: "Our local Sherpa and Tamang guides know every valley, pass, and weather shift. Pre-trek briefings cover altitude pacing, gear readiness, and daily check-ins on the trail.",
        },
        {
          icon: Compass,
          title: "Acclimatization-First Pacing",
          text: "We never rush high passes. Itineraries include gradual elevation gain, planned rest days at key villages, and flexible daily pacing for private or group departures.",
        },
        {
          icon: HeartHandshake,
          title: "Warm Bilingual EN / HE Support",
          text: "Plan smoothly in English or Hebrew — from early route selection and Chabad House coordination notes to dietary requests and direct Kathmandu WhatsApp guidance.",
        },
        {
          icon: Award,
          title: "Transparent Locked Quotations",
          text: "Every formal quote is itemized in authoritative USD and version-locked so you see permits, guides, lodging, and add-ons clearly before confirming your trip.",
        },
      ];

  const expeditionStyles = isHe
    ? [
        {
          title: "טרקי בתי תה קלאסיים",
          text: "מסלולי אברסט בייס קמפ, אנפורנה ולנגטנג עם לינה בבתי תה מסורתיים ונופים בלתי נשכחים.",
          image: photoUrl("everestFlags", 900),
          href: `/${validLocale}/trips`,
          tag: "קלאסי",
        },
        {
          title: "מעברי הרים ואתגרי גובה",
          text: "מסלולים גבוהים ומאתגרים למטיילים מנוסים המחפשים חציית פאסים ונופי קרחונים פראיים.",
          image: photoUrl("annapurnaPeaks", 900),
          href: `/${validLocale}/trips`,
          tag: "אתגרי",
        },
        {
          title: "מסעות תרבות ומשפחות",
          text: "הליכות מתונות יותר, עמקים ירוקים, מנזרים בודהיסטיים ושילוב קטמנדו ופוקהרה בנחת.",
          image: photoUrl("alpineLake", 900),
          href: `/${validLocale}/destinations`,
          tag: "תרבות",
        },
        {
          title: "מסלול פרטי בהתאמה אישית",
          text: "תכנון גמיש לפי תאריכי הטיסה, גודל הקבוצה, תוספות לוגיסטיות וסגנון הלינה הרצוי.",
          image: photoUrl("snowPeaksDramatic", 900),
          href: `/${validLocale}/trip-builder`,
          tag: "מותאם אישית",
        },
      ]
    : [
        {
          title: "Classic Teahouse Treks",
          text: "Everest Base Camp, Annapurna Circuit, and Langtang Valley with cozy mountain lodges and iconic peak vistas.",
          image: photoUrl("everestFlags", 900),
          href: `/${validLocale}/trips`,
          tag: "Signature",
        },
        {
          title: "High-Pass Expeditions",
          text: "Elevated alpine crossings for seasoned hikers seeking glacial ridges, dramatic horizons, and deep quiet.",
          image: photoUrl("annapurnaPeaks", 900),
          href: `/${validLocale}/trips`,
          tag: "High Altitude",
        },
        {
          title: "Cultural & Family Journeys",
          text: "Balanced daily walks uniting heritage villages, Buddhist monasteries, Kathmandu, and Pokhara lakesides.",
          image: photoUrl("alpineLake", 900),
          href: `/${validLocale}/destinations`,
          tag: "Cultural",
        },
        {
          title: "Bespoke Private Departures",
          text: "Tailor dates, pacing, group size, and optional add-ons in our live interactive Trip Builder.",
          image: photoUrl("snowPeaksDramatic", 900),
          href: `/${validLocale}/trip-builder`,
          tag: "Custom",
        },
      ];

  const operationalNotes = isHe
    ? [
        "רישוי מלא דרך משרד התיירות הנפאלי (NTB) ואיגוד TAAN",
        "עבודה ישירה מול מדריכים וסבלים מקומיים בתנאים הוגנים",
        "תדריך ציוד והתאקלמות במשרדנו בתאמל, קטמנדו",
        "תכנון מסודר לטרקים פרטיים ולקבוצות מאורגנות",
      ]
    : [
        "Registered with Nepal Tourism Board (NTB) and TAAN",
        "Direct coordination with local guides and porters under fair trail standards",
        "In-person pre-trek gear and route briefing at our Thamel, Kathmandu desk",
        "Structured planning for both private departures and small group treks",
      ];

  return (
    <main className="w-full bg-[var(--cloud-white)]">
      <PageIntro
        eyebrow={messages.navAbout}
        title={
          isHe
            ? "שלום טרקס — הבית שלכם בהימלאיה"
            : "Your Trusted Home in the Himalayas"
        }
        description={`“${messages.motto}” — ${
          isHe
            ? "צוות מקומי בקטמנדו המשלב ניסיון הרים אמיתי, בטיחות אלפינית, וליווי אישי בעברית ובאנגלית."
            : "A Kathmandu-based expedition team uniting seasoned Nepali mountain leadership, steady acclimatization, and warm bilingual English/Hebrew planning."
        }`}
        backgroundImage={photoUrl("khumjungTrail", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navAbout },
        ]}
        metaChips={[
          {
            label: isHe ? "מורשה NTB & TAAN" : "NTB & TAAN Registered",
            icon: <Award className="size-3.5" aria-hidden="true" />,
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
              src="/images/3d/expedition-compass.png"
              alt=""
              width={200}
              height={200}
              unoptimized
              className="art-3d-float art-3d-cutout aspect-square w-full"
            />
          </div>
        }
      />

      {/* Story + Photo Mosaic */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="detail-grid mb-12 items-end">
          <div>
            <p className="sec-eyebrow">
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>{isHe ? "הסיפור שלנו" : "Our Himalayan Story"}</span>
            </p>
            <h2 className="editorial-heading mt-2 text-3xl font-bold text-[var(--navy)] sm:text-4xl">
              {isHe
                ? "נולדנו מתוך אהבה להרים ודאגה אמיתית לכל מטייל"
                : "Built on Respect for the Mountains & Every Traveler"}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--secondary-text)] sm:text-base">
              {isHe
                ? "שלום טרקס הוקמה כדי לגשר בין הקסם של נפאל לבין הצורך בשקט נפשי, שקיפות וארגון מוקפד. מרגע השיחה הראשונה ועד החזרה לקטמנדו, הצוות שלנו בונה כל מסלול סביב האנשים שצועדים בו — בין אם זהו הטרק הראשון שלכם, מסע משפחתי, או חציית מעברי הרים מאתגרים."
                : "Shalom Treks connects travelers from Israel and around the world with authentic Himalayan journeys guided by people who call these valleys home. From your first route enquiry to your farewell evening in Kathmandu, every itinerary is shaped around pacing, comfort, clear logistics, and mountain respect."}
            </p>
          </div>
          <div className="glass-light-card grid grid-cols-2 gap-4 p-5">
            <div>
              <Mountain className="size-5 text-[var(--mountain-blue)]" />
              <strong className="mt-2 block text-lg font-bold text-[var(--navy)]">
                {isHe ? "3 אזורים מרכזיים" : "Core Regions"}
              </strong>
              <span className="text-xs text-[var(--secondary-text)]">
                {isHe
                  ? "אברסט, אנפורנה ולנגטנג"
                  : "Everest, Annapurna & Langtang"}
              </span>
            </div>
            <div>
              <Users className="size-5 text-[var(--mountain-blue)]" />
              <strong className="mt-2 block text-lg font-bold text-[var(--navy)]">
                {isHe ? "פרטי או קבוצתי" : "Private & Group"}
              </strong>
              <span className="text-xs text-[var(--secondary-text)]">
                {isHe ? "גמישות מלאה בתאריכים" : "Flexible departure styles"}
              </span>
            </div>
          </div>
        </div>

        <div className="photo-mosaic">
          {gallery.map((item, idx) => (
            <figure
              key={item.src}
              className={`photo-mosaic__tile ${idx === 0 ? "photo-mosaic__lead" : ""}`}
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes={
                  idx === 0
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 50vw, 25vw"
                }
              />
              <figcaption className="photo-mosaic__caption">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Expedition Pillars (Dark Band — crisp hairline border, zero wide shade) */}
      <section className="sec sec--dark">
        <div className="container-home">
          <div className="sec__head">
            <span className="sec-eyebrow">
              {isHe ? "הסטנדרט שלנו בשטח" : "Field Standards"}
            </span>
            <h2 className="sec-title">
              {isHe
                ? "עקרונות שמלווים כל צעד במסע"
                : "Four Principles Behind Every Expedition"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="surface-glass-dark flex flex-col p-6 backdrop-blur-lg"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-2xl border border-[var(--glacier)]/30 bg-[var(--glacier)]/15 text-[var(--glacier-highlight)]">
                  <Icon className="size-6" />
                </div>
                <h3 className="editorial-heading text-lg font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expedition Styles Photo Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="sec-eyebrow">
              {isHe ? "סגנונות טיול" : "Expedition Styles"}
            </p>
            <h2 className="editorial-heading mt-1.5 text-2xl font-bold text-[var(--navy)] sm:text-4xl">
              {isHe
                ? "מטרק ראשון ועד מעברי הרים גבוהים"
                : "From Classic Trails to High-Pass Adventures"}
            </h2>
          </div>
          <Link href={`/${validLocale}/trips`} className="sec-link">
            <span>{messages.allTrips}</span>
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expeditionStyles.map((style) => (
            <Link
              key={style.title}
              href={style.href}
              className="group glass-light-card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--deep-ocean)]">
                <Image
                  src={style.image}
                  alt={style.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute start-3 top-3 rounded-full border border-white/25 bg-[var(--navy)]/60 px-3 py-1 text-[11px] font-bold text-[var(--glacier-highlight)] backdrop-blur-md">
                  {style.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="editorial-heading text-lg font-bold text-[var(--navy)] transition group-hover:text-[var(--mountain-blue)]">
                  {style.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--secondary-text)]">
                  {style.text}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Kathmandu Registration & CTA Band */}
      <section className="sec sec--dark">
        <div className="container-home">
          <div className="detail-grid items-center">
            <div className="surface-glass-dark p-7 sm:p-10">
              <p className="sec-eyebrow">
                {isHe ? "תפעול ורישוי בקטמנדו" : "Kathmandu Operations"}
              </p>
              <h2 className="sec-title text-2xl sm:text-3xl">
                {isHe
                  ? "רישוי רשמי, קהילה מקומית וליווי אישי"
                  : "Official Registration & Responsible Trekking"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {isHe
                  ? "שלום טרקס פועלת באופן חוקי ומוסדר מתאמל, קטמנדו. אנו עובדים עם גורמים רשמיים בנפאל להנפקת אישורים ושמירה על סטנדרט שטח מקצועי."
                  : "Shalom Treks Pvt. Ltd. operates legally from Thamel, Kathmandu in coordination with the Nepal Tourism Board (NTB) and Trekking Agencies' Association of Nepal (TAAN)."}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                {operationalNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--glacier-highlight)]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/${validLocale}/trip-builder`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--glacier)] px-6 py-3 text-xs font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
                >
                  <CalendarDays className="size-4" />
                  <span>{messages.ctaCustomize}</span>
                </Link>
                <Link
                  href={`/${validLocale}/contact`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  <span>{messages.navContact}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <Image
                src="/images/3d/trek-pack-gear.png"
                alt=""
                width={320}
                height={320}
                unoptimized
                className="art-3d-float art-3d-cutout aspect-square w-64 sm:w-80"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
