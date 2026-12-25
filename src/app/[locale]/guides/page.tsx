import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getGuidesContent } from "@/features/content/guides-content";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
import {
  Mountain,
  FileCheck2,
  HeartPulse,
  Backpack,
  Utensils,
  HelpCircle,
  ArrowRight,
  AlertTriangle,
  Check,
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
      ? "מדריכי טיול, אישורים ובטיחות | שלום טרקס"
      : "Travel Guides, Permits & Safety | Shalom Treks",
    description: isHe
      ? "מדריך מלא למטיילים בנפאל: השוואת אזורי האנאפורנה, אוורסט ולנגטנג, אישורי TIMS ו-ACAP, התאקלמות לגובה, ציוד וכשרות."
      : "Compare Annapurna, Everest, and Langtang regions, prepare TIMS and conservation permits, plan altitude pacing, and review kosher logistics.",
  };
}

export default async function GuidesPage({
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
  const content = getGuidesContent(validLocale);
  const isHe = validLocale === "he";

  return (
    <main className="w-full">
      <PageIntro
        alignment="center"
        eyebrow={messages.guidesEyebrow}
        title={messages.guidesTitle}
        description={messages.guidesSubtitle}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navGuides },
        ]}
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold text-slate-300">
            {messages.guidesTocLabel}:
          </span>
          {content.toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[var(--glacier)] hover:bg-[var(--glacier)]/20"
            >
              {item.label}
            </a>
          ))}
        </div>
      </PageIntro>

      {/* 1. Himalayan Regions (Light) */}
      <section id="regions" className="sec">
        <div className="container-home">
          <div className="sec__head">
            <p className="sec-eyebrow">{content.regions.eyebrow}</p>
            <h2 className="sec-title">{content.regions.title}</h2>
            <p className="sec-sub">{content.regions.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {content.regions.items.map((region) => (
              <article
                key={region.slug}
                className="surface-card flex flex-col justify-between p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                      <Mountain className="size-5" />
                    </span>
                    <Badge
                      variant="outline"
                      className="border-[var(--mountain-blue)]/25 text-[var(--mountain-blue)]"
                    >
                      {region.seasons}
                    </Badge>
                  </div>

                  <h3 className="editorial-heading text-xl font-semibold text-[var(--navy)]">
                    {region.name}
                  </h3>
                  <p className="mt-1.5 text-xs font-bold text-[var(--mountain-blue)]">
                    {region.elevation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--secondary-text)]">
                    {region.character}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                  <p className="text-xs leading-relaxed text-[var(--primary-text)]">
                    {region.bestFor}
                  </p>
                  <Link
                    href={`/${validLocale}/destinations/${region.slug}`}
                    className="sec-link mt-3 text-xs"
                  >
                    <span>
                      {isHe ? "לעמוד האזור והמסלולים" : "Explore region routes"}
                    </span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Permits & Paperwork (Dark) */}
      <section id="permits" className="sec sec--dark">
        <div className="container-home">
          <div className="sec__head">
            <p className="sec-eyebrow">{content.permits.eyebrow}</p>
            <h2 className="sec-title">{content.permits.title}</h2>
            <p className="sec-sub">{content.permits.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {content.permits.items.map((item) => (
              <div key={item.title} className="surface-glass-dark p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glacier)]/30 bg-[var(--glacier)]/15 text-[var(--glacier-highlight)]">
                    <FileCheck2 className="size-5" />
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-200/85">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-2xl border border-[var(--glacier)]/30 bg-[var(--glacier)]/10 px-5 py-3.5 text-xs leading-relaxed text-[var(--glacier-highlight)]">
            {content.permits.note}
          </p>
        </div>
      </section>

      {/* 3. Altitude & Safety (Light) */}
      <section id="altitude" className="sec">
        <div className="container-home">
          <div className="sec__head">
            <p className="sec-eyebrow">{content.altitude.eyebrow}</p>
            <h2 className="sec-title">{content.altitude.title}</h2>
            <p className="sec-sub">{content.altitude.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {content.altitude.pillars.map((pillar) => (
              <div key={pillar.title} className="surface-card p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                    <HeartPulse className="size-5" />
                  </span>
                  <h3 className="text-base font-bold text-[var(--navy)]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--secondary-text)]">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--mountain-blue)]/25 bg-[var(--ice-blue)]/65 p-5">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[var(--mountain-blue)]" />
            <div>
              <h3 className="text-sm font-bold text-[var(--navy)]">
                {content.altitude.warningTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--primary-text)]">
                {content.altitude.warningText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Packing & Gear Checklist (Soft Light) */}
      <section id="packing" className="sec sec--light-soft">
        <div className="container-home">
          <div className="sec__head">
            <p className="sec-eyebrow">{content.packing.eyebrow}</p>
            <h2 className="sec-title">{content.packing.title}</h2>
            <p className="sec-sub">{content.packing.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {content.packing.categories.map((cat) => (
              <div key={cat.title} className="surface-card p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--navy)] text-[var(--glacier-highlight)]">
                    <Backpack className="size-5" />
                  </span>
                  <h3 className="text-base font-bold text-[var(--navy)]">
                    {cat.title}
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm text-[var(--primary-text)]">
                  {cat.items.map((entry) => (
                    <li key={entry} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-[var(--mountain-blue)]" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-white p-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-[var(--secondary-text)]">
              {content.packing.builderNote}
            </p>
            <Link
              href={`/${validLocale}/trip-builder`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--mountain-blue)]"
            >
              <span>{messages.guidesCtaBuilder}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Kosher & Israeli Traveler Logistics (Dark) */}
      <section id="kosher" className="sec sec--dark">
        <div className="container-home">
          <div className="sec__head">
            <p className="sec-eyebrow">{content.kosher.eyebrow}</p>
            <h2 className="sec-title">{content.kosher.title}</h2>
            <p className="sec-sub">{content.kosher.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {content.kosher.points.map((point) => (
              <div key={point.title} className="surface-glass-dark p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glacier)]/30 bg-[var(--glacier)]/15 text-[var(--glacier-highlight)]">
                    <Utensils className="size-5" />
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {point.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-200/85">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Expanded FAQ + Final CTA (Light) */}
      <section id="faq" className="sec">
        <div className="container-home">
          <div className="sec__head">
            <p className="sec-eyebrow">{content.faq.eyebrow}</p>
            <h2 className="sec-title">{content.faq.title}</h2>
            <p className="sec-sub">{content.faq.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {content.faq.items.map((item) => (
              <div key={item.q} className="surface-card p-6">
                <div className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 size-5 shrink-0 text-[var(--mountain-blue)]" />
                  <div>
                    <h3 className="text-base font-bold text-[var(--navy)]">
                      {item.q}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--secondary-text)]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="builder-summary-dark mt-12 flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="editorial-heading text-2xl font-semibold text-white sm:text-3xl">
                {messages.guidesCtaTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200/85">
                {messages.guidesCtaDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${validLocale}/trip-builder`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-6 text-sm font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
              >
                <span>{messages.guidesCtaBuilder}</span>
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${validLocale}/enquiry`}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-bold text-white transition hover:border-[var(--glacier)] hover:bg-white/15"
              >
                {messages.guidesCtaEnquiry}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
