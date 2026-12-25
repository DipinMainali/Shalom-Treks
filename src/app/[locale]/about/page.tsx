import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import {
  ShieldCheck,
  HeartHandshake,
  Compass,
  Award,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "About Shalom Treks — Our Mission & Heritage",
  description:
    "Learn about Shalom Treks, our local Sherpa team, and our commitment to Israeli and international trekkers in Nepal.",
};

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

  return (
    <main className="w-full">
      <PageIntro
        eyebrow={messages.navAbout}
        title={messages.brand}
        description={`“${messages.motto}”`}
        alignment="center"
      />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="mx-auto mb-12 max-w-3xl text-center text-base leading-relaxed text-[var(--primary-text)]/80 sm:text-lg">
          {isHe
            ? "שלום טרקס נולדה מתוך אהבה עמוקה לרכס ההימלאיה ומתוך רצון לספק למטייל הישראלי בית חם, שירות מקצועי ללא פשרות, ובטיחות אלפינית ברמה הגבוהה ביותר."
            : "Shalom Treks was founded with an enduring reverence for the Himalayas and a clear dedication to giving Israeli and international adventurers a trusted, warm home in Nepal with uncompromised mountain safety."}
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="surface-card p-7">
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
              <ShieldCheck className="size-6" />
            </div>
            <h2 className="editorial-heading text-2xl font-semibold text-[var(--navy)]">
              {isHe ? "בטיחות אלפינית מוסמכת" : "Certified Alpine Safety"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--secondary-text)]">
              {isHe
                ? "כל המדריכים שלנו מורשים על ידי משרד התיירות הנפאלי ואיגוד מטפסי ההרים (NMA), מצוידים במדי סטורציה (מד חמצן בדם), ערכות עזרה ראשונה אלפיניות, ומכשירי קשר לתיאום חילוצים מיידיים."
                : "Every lead guide holds official licenses from the Nepal Mountaineering Association (NMA) and Ministry of Tourism. They carry pulse oximeters, emergency medical kits, and satellite communications for immediate rescue coordination."}
            </p>
          </div>

          <div className="surface-card p-7">
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-[var(--glacier)]/15 text-[var(--mountain-blue)]">
              <HeartHandshake className="size-6" />
            </div>
            <h2 className="editorial-heading text-2xl font-semibold text-[var(--navy)]">
              {isHe ? "התאמה מלאה למטייל הישראלי" : "Tailored for Israeli Travelers"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--secondary-text)]">
              {isHe
                ? "אנו מבינים את הצרכים הייחודיים של הקהל הישראלי: תדריכים בעברית, ליווי בוואטסאפ בעברית לפני היציאה ולאורך כל הטרק, וגמישות מלאה בתכנון ימי המנוחה והחגים."
                : "We provide comprehensive pre-trip briefings in Hebrew, understand specific dietary customs, offer direct Hebrew WhatsApp support 24/7, and provide total flexibility around dates and festival seasons."}
            </p>
          </div>
        </div>
      </div>

      {/* Dark Himalayan Licensing & CTA Band */}
      <section className="sec sec--dark">
        <div className="container-home">
          <div className="surface-glass-dark mx-auto max-w-4xl p-8 text-center sm:p-10">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-[var(--glacier)]/15 text-[var(--glacier-highlight)]">
              <Award className="size-6" />
            </div>
            <p className="sec-eyebrow justify-center">
              {isHe ? "רישוי רשמי" : "Official Licensing"}
            </p>
            <h2 className="sec-title text-2xl sm:text-3xl">
              {isHe
                ? "רישוי והסמכה רשמית בקטמנדו"
                : "Government Registration & Accreditations"}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Shalom Treks Pvt. Ltd. is legally registered with the Nepal
              Ministry of Industry, Office of the Company Registrar, Nepal
              Tourism Board (NTB), and Trekking Agencies&apos; Association of
              Nepal (TAAN).
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href={`/${validLocale}/trips`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--glacier)] px-6 py-3 text-xs font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
              >
                <Compass className="size-4" />
                <span>{messages.ctaExplore}</span>
              </Link>
              <Link
                href={`/${validLocale}/trip-builder`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <span>{messages.ctaCustomize}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
