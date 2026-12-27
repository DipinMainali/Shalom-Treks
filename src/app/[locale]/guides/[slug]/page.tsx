import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { getSampleGuideBySlug } from "@/features/content/data/sample-guides";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Languages,
  MessageSquare,
  Play,
  Video,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const guide = getSampleGuideBySlug(slug);
  if (!guide) {
    return {
      robots: { index: false, follow: false },
    };
  }
  const isHe = locale === "he";
  const name = isHe ? guide.nameHe : guide.nameEn;
  return {
    title: isHe
      ? `${name} — פרופיל מדריך להמחשה | שלום טרקס`
      : `${name} — Illustrative Guide Profile | Shalom Treks`,
    description: isHe ? guide.shortBioHe : guide.shortBioEn,
    robots: { index: false, follow: false },
  };
}

export default async function GuideProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ slot?: string }>;
}) {
  const { locale, slug } = await params;
  const { slot } = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  const guide = getSampleGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const validLocale = locale as Locale;
  const isHe = validLocale === "he";
  const trustCopy = getTrustPagesCopy(validLocale);
  const copy = trustCopy.guidesDir.profile;
  const badges = trustCopy.badges;

  const name = isHe ? guide.nameHe : guide.nameEn;
  const roleBadge = isHe ? guide.roleBadgeHe : guide.roleBadgeEn;
  const baseLabel = isHe ? guide.baseHe : guide.baseEn;
  const heroQuote = isHe ? guide.heroQuoteHe : guide.heroQuoteEn;
  const philosophyTitle = isHe
    ? guide.philosophyTitleHe
    : guide.philosophyTitleEn;
  const pullQuote = isHe ? guide.pullQuoteHe : guide.pullQuoteEn;
  const bioParagraphs = isHe ? guide.bioParagraphsHe : guide.bioParagraphsEn;

  const selectedSlotId = slot || copy.slots[0]?.id;

  return (
    <main className="w-full bg-[var(--paper)] pb-16">
      {/* Split Dark Hero */}
      <header className="page-hero-bleed bg-[var(--navy-900)] text-white">
        <div className="sd-container space-y-6">
          <Link
            href={`/${validLocale}/guides#guides-directory`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition hover:text-[var(--glacier-400)]"
          >
            <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{copy.backLink}</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="relative h-96 overflow-hidden rounded-3xl border border-white/20 bg-[var(--navy-800)] shadow-2xl lg:col-span-4">
              <Image
                src={guidePortraitUrl(guide.portraitKey, 1000)}
                alt={`${name} — ${badges.illustrative}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top"
              />
              <div className="sd-photo-card__scrim" />
              <div className="sd-photo-card__body p-5">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--glacier-400)]">
                      {isHe ? "בסיס עיקרי" : "Primary base"}
                    </span>
                    <b className="text-sm text-white">{baseLabel}</b>
                  </div>
                  <span className="sd-proposed-flag">{badges.illustrative}</span>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="sd-eyebrow">{roleBadge}</span>
                <Badge variant="navy">{copy.illustrativeBadge}</Badge>
              </div>

              <h1 className="sd-display text-white">{name}</h1>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="ok">
                  {isHe ? "רישיון ממשלתי / NMA" : "NMA / Govt. Licensed"}
                </Badge>
                <span className="sd-placeholder">{copy.licencePlaceholder}</span>
                <Badge variant="navy">
                  ★ <bdi dir="ltr">{guide.ratingSample}</bdi> ·{" "}
                  <bdi dir="ltr">{guide.reviewsCountSample}</bdi>{" "}
                  {copy.reviewsSampleNote}
                </Badge>
              </div>

              <p className="sd-lead max-w-2xl text-white/85">{heroQuote}</p>

              <div className="flex flex-wrap gap-2">
                {guide.languages.map((lang) => (
                  <span
                    key={lang.code}
                    className="sd-chip sd-chip--glass text-xs"
                  >
                    <Languages className="size-3.5" aria-hidden="true" />
                    <span>{isHe ? lang.labelHe : lang.labelEn}</span>
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5 sm:grid-cols-4">
                <div>
                  <span className="sd-mono block text-2xl font-bold text-white">
                    <bdi dir="ltr">{guide.yearsExp}</bdi>{" "}
                    {trustCopy.guidesDir.yearsShort}
                  </span>
                  <span className="text-xs text-white/70">{copy.statsYears}</span>
                </div>
                <div>
                  <bdi dir="ltr" className="sd-mono block text-2xl font-bold text-white">
                    {guide.treksLed}
                  </bdi>
                  <span className="text-xs text-white/70">{copy.statsTreks}</span>
                </div>
                <div>
                  <bdi dir="ltr" className="sd-mono block text-2xl font-bold text-white">
                    {guide.maxAltMeters.toLocaleString()} m
                  </bdi>
                  <span className="text-xs text-white/70">{copy.statsMaxAlt}</span>
                </div>
                <div>
                  <bdi dir="ltr" className="sd-mono block text-2xl font-bold text-white">
                    {guide.regionsCount}
                  </bdi>
                  <span className="text-xs text-white/70">{copy.statsRegions}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main 2-Col Body */}
      <div className="sd-container pt-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="space-y-12 lg:col-span-8">
            {/* Bio & Pull Quote */}
            <section className="space-y-5">
              <div className="space-y-2">
                <span className="sd-eyebrow">{copy.philosophyEyebrow}</span>
                <h2 className="sd-h2 text-[var(--navy-900)]">
                  {philosophyTitle}
                </h2>
              </div>

              <blockquote className="sd-h3 border-s-4 border-s-[var(--ember-500)] ps-5 text-[var(--navy-900)]">
                {pullQuote}
              </blockquote>

              <div className="space-y-3 text-sm leading-relaxed text-[var(--ink-700)] sm:text-base">
                {bioParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="sd-grid sd-g-3">
                {guide.traits.map((tr) => (
                  <div
                    key={tr.labelEn}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4"
                  >
                    <span className="sd-mono block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
                      {isHe ? tr.labelHe : tr.labelEn}
                    </span>
                    <b className="mt-1.5 block text-sm text-[var(--navy-900)]">
                      {isHe ? tr.valueHe : tr.valueEn}
                    </b>
                  </div>
                ))}
              </div>
            </section>

            {/* Video Introduction Preview Placeholder */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="sd-eyebrow">{copy.videoEyebrow}</span>
                <span className="sd-xs sd-muted">
                  {isHe ? guide.videoMeta.locationHe : guide.videoMeta.locationEn}
                </span>
              </div>

              <div className="relative h-80 overflow-hidden rounded-3xl bg-[var(--navy-900)] shadow-lg">
                <Image
                  src={photoUrl("alpineLake", 1200)}
                  alt={copy.videoAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
                <div className="sd-photo-card__scrim" />
                <div className="sd-photo-card__top">
                  <span className="sd-chip sd-chip--glass text-xs">
                    {copy.videoBadge}
                  </span>
                  <bdi
                    dir="ltr"
                    className="sd-mono rounded-full border border-white/25 bg-[var(--navy-900)]/80 px-3 py-1 text-xs text-white"
                  >
                    {guide.videoMeta.duration}
                  </bdi>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    aria-label={copy.videoPlayAria}
                    className="flex size-16 items-center justify-center rounded-full border-2 border-white/85 bg-white/20 text-white backdrop-blur-md"
                  >
                    <Play className="size-7 ms-0.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="sd-photo-card__body p-5">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Image
                        src={guidePortraitUrl(guide.portraitKey, 160)}
                        alt={name}
                        width={48}
                        height={48}
                        className="sd-avatar object-cover object-top"
                      />
                      <div>
                        <b className="block text-sm text-white">
                          {isHe ? guide.videoMeta.titleHe : guide.videoMeta.titleEn}
                        </b>
                        <span className="text-xs text-white/80">
                          {isHe
                            ? guide.videoMeta.subtitleHe
                            : guide.videoMeta.subtitleEn}
                        </span>
                      </div>
                    </div>
                    <Badge variant="navy">{copy.videoAudio}</Badge>
                  </div>
                </div>
              </div>
            </section>

            {/* Certifications & Training Table */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="space-y-1">
                  <span className="sd-eyebrow">{copy.certsEyebrow}</span>
                  <h2 className="sd-h2 text-[var(--navy-900)]">
                    {copy.certsTitle}
                  </h2>
                </div>
                <span className="sd-placeholder">{copy.certsPlaceholder}</span>
              </div>

              <div className="sd-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="sd-table min-w-[600px]">
                    <thead>
                      <tr>
                        {copy.certsHeaders.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guide.certifications.map((cert) => (
                        <tr key={cert.nameEn}>
                          <td className="font-bold text-[var(--navy-900)]">
                            {isHe ? cert.nameHe : cert.nameEn}
                          </td>
                          <td className="text-xs text-[var(--ink-500)]">
                            {isHe ? cert.issuerHe : cert.issuerEn}
                          </td>
                          <td>
                            <span className="sd-placeholder">
                              {cert.refPlaceholder}
                            </span>
                          </td>
                          <td className="sd-mono text-xs">
                            <bdi dir="ltr">
                              {isHe ? cert.refreshHe : cert.refreshEn}
                            </bdi>
                          </td>
                          <td>
                            <Badge variant={cert.tone}>
                              {isHe ? cert.statusHe : cert.statusEn}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-[var(--line)] bg-[var(--snow)] px-4 py-3 text-xs text-[var(--ink-500)]">
                  {copy.certsFoot}
                </div>
              </div>
            </section>

            {/* Sample Upcoming Departures */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div className="space-y-1">
                  <span className="sd-eyebrow">{copy.departuresEyebrow}</span>
                  <h2 className="sd-h2 text-[var(--navy-900)]">
                    {copy.departuresTitle}
                  </h2>
                </div>
                <span className="sd-xs sd-muted">{copy.departuresSub}</span>
              </div>

              <div className="space-y-3">
                {guide.departures.map((dep) => (
                  <div
                    key={`${dep.tripSlug}-${dep.dates}`}
                    className="sd-card sd-card--pad grid grid-cols-1 items-center gap-4 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-5">
                      <b className="block text-sm text-[var(--navy-900)]">
                        {isHe ? dep.titleHe : dep.titleEn}
                      </b>
                      <span className="text-xs text-[var(--ink-500)]">
                        {isHe ? dep.metaHe : dep.metaEn}
                      </span>
                    </div>
                    <div className="sm:col-span-3">
                      <bdi
                        dir="ltr"
                        className="sd-mono block text-xs font-bold text-[var(--navy-900)]"
                      >
                        {dep.dates}
                      </bdi>
                      <span className="text-xs text-[var(--ink-500)]">
                        {isHe ? dep.styleHe : dep.styleEn}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 sm:col-span-2">
                      <bdi
                        dir="ltr"
                        className="sd-mono text-lg font-bold text-[var(--navy-900)]"
                      >
                        ${dep.priceUsd.toLocaleString()}
                      </bdi>
                      <Badge variant="sample" className="w-fit">
                        <bdi dir="ltr">
                          {dep.seatsLeft}/{dep.seatsTotal}
                        </bdi>{" "}
                        {badges.sample}
                      </Badge>
                    </div>
                    <div className="sm:col-span-2 sm:text-end">
                      <Link
                        href={`/${validLocale}/trips/${dep.tripSlug}`}
                        className="sd-btn sd-btn--navy sd-btn--sm"
                      >
                        {copy.departuresBtn}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <p className="sd-xs sd-muted">{copy.departuresSeatNote}</p>
            </section>

            {/* Sample Reviews */}
            <section className="space-y-4">
              <div className="space-y-1">
                <span className="sd-eyebrow">{copy.reviewsEyebrow}</span>
                <h2 className="sd-h2 text-[var(--navy-900)]">
                  {copy.reviewsTitle}
                </h2>
              </div>

              <div className="space-y-3">
                {guide.reviews.map((rev) => (
                  <article key={rev.id} className="sd-card sd-card--pad space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <bdi
                        dir="ltr"
                        className="text-sm tracking-widest text-[var(--ember-500)]"
                      >
                        {"★".repeat(rev.rating)}
                      </bdi>
                      <Badge variant="sample">
                        <bdi dir="ltr">
                          {badges.sample} · {rev.tripTag}
                        </bdi>
                      </Badge>
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-[var(--navy-900)]">
                      {isHe ? rev.quoteHe : rev.quoteEn}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--line)] pt-2.5 text-xs">
                      <div>
                        <b className="text-[var(--navy-900)]">
                          {isHe ? rev.authorHe : rev.authorEn}
                        </b>
                        <span className="ms-2 text-[var(--ink-500)]">
                          {isHe ? rev.contextHe : rev.contextEn}
                        </span>
                      </div>
                      <span className="sd-mono text-[var(--ink-500)]">
                        {isHe ? rev.mentionsHe : rev.mentionsEn}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sticky Request Card */}
          <aside className="sd-card sd-card--elevated overflow-hidden lg:sticky lg:top-24 lg:col-span-4">
            <div className="flex items-center gap-3 bg-[var(--navy-900)] p-5 text-white">
              <Image
                src={guidePortraitUrl(guide.portraitKey, 160)}
                alt={name}
                width={52}
                height={52}
                className="sd-avatar border-[var(--glacier-400)] object-cover object-top"
              />
              <div>
                <b className="block text-base">{name}</b>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--glacier-400)]">
                  <span className="sd-dot sd-dot--live" />
                  <span>{copy.sidebarReply}</span>
                </span>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <div className="rounded-xl border border-[var(--warn-bd)] bg-[var(--ember-100)] p-3 text-xs leading-relaxed text-[var(--ink-900)]">
                {copy.sidebarNotice}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--navy-900)]">
                  <span>{copy.sidebarSlotLabel}</span>
                  <span className="sd-mono text-[var(--ink-500)]">IST · NPT</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {copy.slots.map((s) => {
                    const active = selectedSlotId === s.id;
                    return (
                      <Link
                        key={s.id}
                        href={`/${validLocale}/guides/${guide.slug}?slot=${s.id}`}
                        className={`rounded-xl border p-2.5 text-start transition ${
                          active
                            ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-white"
                            : "border-[var(--line)] bg-white text-[var(--navy-900)] hover:border-[var(--navy-900)]"
                        }`}
                      >
                        <b className="block text-xs">{s.day}</b>
                        <bdi
                          dir="ltr"
                          className={`sd-mono mt-0.5 block text-[10px] ${
                            active
                              ? "text-[var(--glacier-400)]"
                              : "text-[var(--ink-500)]"
                          }`}
                        >
                          {s.time}
                        </bdi>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <Link
                  href={`/${validLocale}/enquiry`}
                  className="sd-btn sd-btn--ember sd-btn--block"
                >
                  <Video className="size-4" aria-hidden="true" />
                  <span>{copy.sidebarHoldBtn}</span>
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    isHe
                      ? `שלום! אשמח לשמוע פרטים על יציאה עם ${guide.nameEn}.`
                      : `Shalom! I'd like to ask about trekking with ${guide.nameEn}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sd-btn sd-btn--outline sd-btn--block"
                >
                  <MessageSquare className="size-4" aria-hidden="true" />
                  <span>{copy.sidebarWaBtn}</span>
                </a>
              </div>

              <div className="space-y-2 border-t border-dashed border-[var(--line)] pt-3 text-xs text-[var(--ink-700)]">
                {copy.sidebarChecks.map((chk) => (
                  <span key={chk} className="flex items-center gap-2">
                    <Check
                      className="size-3.5 shrink-0 text-[var(--blue-600)]"
                      aria-hidden="true"
                    />
                    <span>{chk}</span>
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs">
                <span className="text-[var(--ink-500)]">
                  {copy.sidebarOtherRegion}
                </span>
                <Link
                  href={`/${validLocale}/guides#guides-directory`}
                  className="inline-flex items-center gap-1 font-bold text-[var(--blue-600)] hover:underline"
                >
                  <span>{copy.sidebarAllGuides}</span>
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
