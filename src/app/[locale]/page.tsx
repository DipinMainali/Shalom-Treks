import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getAllTrips,
  getTripSearchOptions,
} from "@/server/db/repositories/trip-repository";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { getUpcomingDepartures } from "@/server/db/repositories/departure-repository";
import { resolvePageSeoMetadata } from "@/server/db/repositories/seo-repository";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { TripCard } from "@/features/trips/components/trip-card";
import { HeroVideo } from "@/features/home/components/hero-video";
import { HomeTripSearch } from "@/features/home/components/home-trip-search";
import "../home.css";
import { DestinationCarousel } from "@/features/home/components/destination-carousel";
import { JourneyStory3D } from "@/features/home/components/journey-story-3d";
import { BuilderMotion } from "@/features/home/components/builder-motion";
import { NewsletterForm } from "@/features/home/components/newsletter-form";
import { Reveal } from "@/features/home/components/reveal";
import { getHomeCopy } from "@/features/home/home-content";
import {
  destinationImage,
  guidePortraitUrl,
  photoUrl,
} from "@/features/home/home-images";
import { PointerGlowLink } from "@/components/ui/pointer-glow-link";
import { Badge } from "@/components/ui/badge";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BusFront,
  CalendarDays,
  Check,
  CheckCircle2,
  Compass,
  FileCheck2,
  Languages,
  ListChecks,
  MapPin,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  UsersRound,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const messages = getMessages(validLocale);
  const { metadata } = await resolvePageSeoMetadata({
    routeKey: "home",
    locale: validLocale,
    fallback: {
      title: `${messages.heroTitle} ${messages.heroTitleAccent} — ${messages.brand}`,
      description: messages.heroSubtitle,
      ogImageUrl: "/himalayan-trekking-panorama.png",
    },
  });
  return metadata;
}

export default async function LocaleHome({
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
  const copy = getHomeCopy(validLocale);
  const isHe = validLocale === "he";

  const [allTrips, destinations, searchOptions, upcomingDepartures, homeSeo] =
    await Promise.all([
      getAllTrips(),
      getAllDestinations(),
      getTripSearchOptions(),
      getUpcomingDepartures(4),
      resolvePageSeoMetadata({
        routeKey: "home",
        locale: validLocale,
        fallback: {
          title: `${messages.heroTitle} ${messages.heroTitleAccent} — ${messages.brand}`,
          description: messages.heroSubtitle,
          ogImageUrl: "/himalayan-trekking-panorama.png",
        },
      }),
    ]);

  const featuredTrips = allTrips.filter((trip) => trip.featured);
  const departureTrips = featuredTrips.slice(0, 4);

  const searchTrips = allTrips.map((trip) => ({
    destinationSlug: trip.destination.slug,
    categorySlug: trip.category.slug,
    durationDays: trip.durationDays,
  }));

  const carouselItems = destinations.map((dest) => ({
    slug: dest.slug,
    href: `/${validLocale}/destinations/${dest.slug}`,
    name: isHe ? dest.nameHe : dest.nameEn,
    description: isHe ? dest.descriptionHe : dest.descriptionEn,
    tripCount: dest.trips.length,
    image: destinationImage(dest.slug, dest.heroImage),
  }));

  const trustIcons = [
    FileCheck2,
    UsersRound,
    Activity,
    MapPin,
    MessageCircle,
  ];
  const stepAssets = [
    "/images/3d/expedition-compass.png",
    "/images/3d/trek-pack-gear.png",
    "/images/3d/alpine-portal-pass.png",
    "/images/3d/himalayan-peak-island.png",
  ];

  const experiences = [
    {
      title: messages.homeWayTrekking,
      description: messages.homeWayTrekkingDesc,
      href: `/${validLocale}/trips`,
      icon: Compass,
      variant: "feature" as const,
      image: photoUrl("everestFlags", 1400),
    },
    {
      title: messages.homeWayTours,
      description: messages.homeWayToursDesc,
      href: `/${validLocale}/trips`,
      icon: MapPin,
    },
    {
      title: messages.homeWayTransport,
      description: messages.homeWayTransportDesc,
      href: `/${validLocale}/enquiry`,
      icon: BusFront,
    },
    {
      title: messages.homeWayDepartures,
      description: messages.homeWayDeparturesDesc,
      href: `/${validLocale}/departures`,
      icon: CalendarDays,
    },
    {
      title: messages.homeWayPrivate,
      description: messages.homeWayPrivateDesc,
      href: `/${validLocale}/enquiry`,
      icon: UsersRound,
    },
    {
      title: messages.homeWayCustom,
      description: messages.homeWayCustomDesc,
      href: `/${validLocale}/trip-builder`,
      icon: Sparkles,
      variant: "wide" as const,
      image: photoUrl("annapurnaFlags", 1600),
    },
  ];

  const whyFeatures = [
    {
      icon: Sliders,
      title: messages.featureChoiceTitle,
      text: messages.featureChoiceDesc,
    },
    {
      icon: ShieldCheck,
      title: messages.featureSupportTitle,
      text: messages.featureSupportDesc,
    },
    {
      icon: CheckCircle2,
      title: messages.featurePricingTitle,
      text: messages.featurePricingDesc,
    },
  ];

  const guidePhotos = [
    photoUrl("annapurnaFlags", 900),
    photoUrl("khumjungTrail", 900),
    photoUrl("alpineLake", 900),
  ];

  const waUrl = buildWhatsAppUrl(
    isHe
      ? "שלום שלום טרקס! אשמח להתייעץ לגבי מסלול מתאים בנפאל."
      : "Shalom Treks! I would like to ask a few questions about trekking in Nepal.",
  );

  const departureStatusLabels: Record<string, string> = isHe
    ? {
        OPEN: "פתוח להרשמה",
        LIMITED: "מקומות אחרונים",
        FULL: "מלא",
        CLOSED: "סגור",
      }
    : {
        OPEN: "Open",
        LIMITED: "Limited",
        FULL: "Full",
        CLOSED: "Closed",
      };

  const renderBidi = (text: string) => {
    if (!isHe) return text;
    const parts = text.split(
      /([A-Za-z0-9][A-Za-z0-9.,:–\-/₂\s]*[A-Za-z0-9₂]|[A-Za-z0-9]+)/g,
    );
    return parts.map((part, i) =>
      part && /^[A-Za-z0-9]/.test(part) ? (
        <bdi key={i} dir="ltr">
          {part}
        </bdi>
      ) : (
        part
      ),
    );
  };

  return (
    <main className="home-page">
      <JsonLdScript data={homeSeo.jsonLd} />

      {/* 1 — Summit Dawn Hero + Readiness Teaser + Search Dock -------------- */}
      <section className="home-hero relative isolate overflow-hidden">
        <HeroVideo />

        <div className="home-hero__content hero-content mx-auto flex min-h-[inherit] w-full max-w-[1480px] flex-col justify-center px-4 sm:px-6 lg:px-10">
          <div className="home-hero__grid">
            <div className="min-w-0">
              <div className="home-hero__eyebrow hero-fade mb-6">
                <span className="sd-dot sd-dot--live" aria-hidden="true" />
                <span>{copy.heroDawn.liveChip}</span>
              </div>

              <h1 className="editorial-heading max-w-3xl text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-white sm:text-7xl lg:text-[5rem]">
                <span className="hero-title-line">{messages.heroTitle}</span>
                <span className="hero-title-line hero-title-line--accent home-hero__title-accent">
                  {messages.heroTitleAccent}
                </span>
              </h1>

              <p
                className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
                style={{ "--delay": "320ms" } as CSSProperties}
              >
                {messages.heroSubtitle}
              </p>

              <div
                className="hero-fade mt-8 flex flex-wrap items-center gap-3"
                style={{ "--delay": "460ms" } as CSSProperties}
              >
                <Link
                  href={`/${validLocale}/readiness`}
                  className="sd-btn sd-btn--ember sd-btn--lg"
                >
                  <span>{copy.heroDawn.primaryCta}</span>
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </Link>
                <Link
                  href={`/${validLocale}/trips`}
                  className="sd-btn sd-btn--glass sd-btn--lg"
                >
                  <span>{copy.hero.exploreTrips}</span>
                </Link>
                <Link
                  href={`/${validLocale}/trip-builder`}
                  className="sd-btn sd-btn--glass sd-btn--lg"
                >
                  <Sliders className="size-4" />
                  <span>{copy.hero.buildTrip}</span>
                </Link>
              </div>

              {/* 2 Fear-Reducer Pills */}
              <div
                className="home-fear-pills hero-fade"
                style={{ "--delay": "540ms" } as CSSProperties}
              >
                <div className="home-fear-pill">
                  <span className="home-fear-pill__ico" aria-hidden="true">
                    <ShieldCheck className="size-4" />
                  </span>
                  <div>
                    <b className="block text-xs font-bold text-white sm:text-sm">
                      {copy.heroDawn.fearPills[0].title}
                    </b>
                    <span className="block text-[11px] text-white/70">
                      {copy.heroDawn.fearPills[0].subtitle}
                    </span>
                  </div>
                </div>
                <div className="home-fear-pill">
                  <span className="home-fear-pill__ico" aria-hidden="true">
                    <ListChecks className="size-4" />
                  </span>
                  <div>
                    <b className="block text-xs font-bold text-white sm:text-sm">
                      {copy.heroDawn.fearPills[1].title}
                    </b>
                    <span className="block text-[11px] text-white/70">
                      {copy.heroDawn.fearPills[1].subtitle}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Trek Readiness Sample Teaser Card */}
            <div
              className="home-ready-card hero-fade"
              style={{ "--delay": "520ms" } as CSSProperties}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="sd-eyebrow sd-eyebrow--light">
                  {copy.heroDawn.readinessCard.eyebrow}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="sd-sample-tag">
                    {copy.heroDawn.readinessCard.sampleTag}
                  </span>
                  <Badge variant="navy">{copy.heroDawn.readinessCard.badge}</Badge>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <div className="home-ready-meter" aria-hidden="true">
                  <div className="home-ready-meter__inner">
                    <b dir="ltr">{copy.heroDawn.readinessCard.score}</b>
                    <small>{copy.heroDawn.readinessCard.readyLabel}</small>
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-2.5 text-center sm:text-start">
                  <p className="text-base font-bold leading-snug text-white">
                    {copy.heroDawn.readinessCard.matchPrefix}{" "}
                    <span className="text-[var(--glacier-400)]">
                      {copy.heroDawn.readinessCard.matchTrek}
                    </span>
                  </p>
                  <p className="text-xs leading-relaxed text-white/75">
                    {copy.heroDawn.readinessCard.description}
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5 sm:justify-start">
                    {copy.heroDawn.readinessCard.chips.map((chip) => (
                      <span
                        key={chip}
                        className="sd-chip sd-chip--glass sd-chip--xs"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href={`/${validLocale}/readiness`}
                className="sd-btn sd-btn--glacier sd-btn--block mt-5"
              >
                <span>{copy.heroDawn.readinessCard.cta}</span>
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          <div
            className="hero-fade mt-8 w-full lg:mt-10"
            style={{ "--delay": "620ms" } as CSSProperties}
          >
            <HomeTripSearch
              locale={validLocale}
              messages={{
                searchLabel: messages.searchLabel,
                searchDestination: messages.searchDestination,
                searchAnyDestination: messages.searchAnyDestination,
                searchTripType: messages.searchTripType,
                searchAnyTripType: messages.searchAnyTripType,
                searchDuration: messages.searchDuration,
                searchAnyDuration: messages.searchAnyDuration,
                searchButton: messages.searchButton,
                day: messages.day,
                days: messages.days,
              }}
              copy={copy.search}
              destinations={destinations.map((d) => ({
                slug: d.slug,
                nameEn: d.nameEn,
                nameHe: d.nameHe,
              }))}
              categories={searchOptions.categories}
              durations={searchOptions.durations}
              trips={searchTrips}
            />
          </div>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <span>{copy.hero.scroll}</span>
          <span className="hero-scroll__line" />
        </div>
      </section>

      {/* 2 — 5-Item Trust Strip (Summit Dawn D1) --------------------------- */}
      <section className="sec sec--trust">
        <Image
          src="/himalayan-trekking-panorama.png"
          alt=""
          fill
          sizes="100vw"
          className="sec--trust__bg"
          aria-hidden="true"
        />
        <div className="sec--trust__veil" aria-hidden="true" />
        <div className="container-home">
          <div className="sd-trust-strip">
            {copy.trustStrip.items.map((item, idx) => {
              const Icon = trustIcons[idx] ?? ShieldCheck;
              return (
                <div key={item.title} className="sd-trust-item">
                  <span className="sd-trust-item__icon" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <b>{renderBidi(item.title)}</b>
                    <span>
                      {renderBidi(item.subtitle)}{" "}
                      {item.placeholder && (
                        <span className="sd-placeholder">{item.placeholder}</span>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 — Three Honest Ways to Begin (D1) -------------------------------- */}
      <section className="sd-section">
        <div className="sd-container">
          <Reveal className="sd-section-head">
            <span className="sd-eyebrow">{copy.threePaths.eyebrow}</span>
            <h2 className="sd-h2">
              {copy.threePaths.heading}{" "}
              <span className="sd-italic-accent">
                {copy.threePaths.headingAccent}
              </span>
            </h2>
          </Reveal>

          <div className="sd-grid sd-g-3">
            {copy.threePaths.cards.map((card, index) => (
              <Reveal key={card.num} delay={index * 80}>
                <article
                  className={`home-path-card ${
                    card.dark ? "home-path-card--dark" : ""
                  }`}
                >
                  <span className="home-path-card__num">{card.num}</span>
                  <h3 className="sd-h3 max-w-[16ch]">{card.title}</h3>
                  <p
                    className={`sd-small max-w-[26ch] ${
                      card.dark ? "text-white/75" : "sd-muted"
                    }`}
                  >
                    {card.text}
                  </p>
                  <Link
                    href={`/${validLocale}${card.href}`}
                    className={`sd-btn sd-btn--sm mt-auto self-start ${
                      card.dark ? "sd-btn--glacier" : "sd-btn--outline"
                    }`}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </Link>
                  <Image
                    src={card.image}
                    alt=""
                    width={210}
                    height={210}
                    unoptimized
                    className="home-path-card__iso"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Popular destinations: rotating coverflow (dark) ---------------- */}
      <section className="sec sec--dark" id="destinations">
        <div className="container-home">
          <Reveal className="sec__head sec__head--center">
            <span className="sec-eyebrow">{messages.destinationsEyebrow}</span>
            <h2 className="sec-title">{messages.destinationsHeading}</h2>
            <p className="sec-sub">{messages.destinationsSubheading}</p>
          </Reveal>
          <Reveal>
            {carouselItems.length > 0 ? (
              <DestinationCarousel
                items={carouselItems}
                tripsLabel={messages.navTrips}
                previousLabel={copy.carousel.previous}
                nextLabel={copy.carousel.next}
              />
            ) : (
              <div className="surface-glass-dark mx-auto max-w-2xl p-8 text-center">
                <p className="text-sm font-semibold text-white">
                  {isHe
                    ? "היעדים והמסלולים החיים נטענים ישירות משרת ה-API המרוחק."
                    : "Live Himalayan destinations load directly from the Shalom Treks API."}
                </p>
                <p className="mt-2 text-xs text-slate-300">
                  {isHe
                    ? "הגדירו BACKEND_API_URL בסביבת הפריסה כדי להציג נתונים חיים מ-PostgreSQL."
                    : "Set BACKEND_API_URL in your deployment environment to display live PostgreSQL catalog records."}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 5 — Living 3D Journey Story (luminous glacier stage) --------------- */}
      <JourneyStory3D locale={validLocale} />

      {/* 6 — Featured trips (dark) ------------------------------------------ */}
      <section className="sec sec--dark">
        <div className="container-home">
          <Reveal className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="sec__head" style={{ marginBottom: 0 }}>
              <span className="sec-eyebrow">{messages.featuredTrips}</span>
              <h2 className="sec-title">{messages.tripsHeading}</h2>
              <p className="sec-sub">{messages.tripsSubheading}</p>
            </div>
            <Link href={`/${validLocale}/trips`} className="sec-link">
              <span>{messages.allTrips}</span>
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          {/* Summit Dawn D1 Category Filter Jump Chips */}
          <div className="mb-10 flex flex-wrap gap-2">
            {copy.featuredFilters.chips.map((chip, idx) => (
              <Link
                key={chip.href}
                href={`/${validLocale}${chip.href}`}
                className={`sd-chip ${
                  idx === 0 ? "sd-chip--active" : "sd-chip--glass"
                }`}
              >
                {chip.label}
              </Link>
            ))}
          </div>

          {featuredTrips.length > 0 ? (
            <div className="tc-grid">
              {featuredTrips.map((trip, index) => (
                <Reveal key={trip.id} delay={index * 100}>
                  <TripCard
                    trip={trip}
                    locale={validLocale}
                    messages={messages}
                    compact
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="surface-glass-dark mx-auto max-w-2xl p-8 text-center">
              <p className="text-sm font-semibold text-white">
                {isHe
                  ? "רשימת הטרקים הפעילים תופיע כאן מיד עם חיבור שרת ה-Rust API."
                  : "Published treks will appear here once connected to the Rust backend API."}
              </p>
              <Link
                href={`/${validLocale}/enquiry`}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--glacier)] px-5 py-2.5 text-xs font-extrabold text-[var(--navy)] transition hover:bg-[var(--glacier-highlight)]"
              >
                <span>{messages.navEnquiry}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 7 — Honest Price Promise + Receipt (D1) ---------------------------- */}
      <section className="sd-section">
        <div className="sd-container home-promise">
          <Reveal className="sd-stack-lg">
            <span className="sd-eyebrow">{copy.honestPromise.eyebrow}</span>
            <h2 className="sd-h2">
              {copy.honestPromise.heading}{" "}
              <span className="sd-italic-accent">
                {copy.honestPromise.headingAccent}
              </span>
            </h2>
            <p className="sd-lead">{copy.honestPromise.lead}</p>
            <div className="sd-grid sd-g-2">
              {copy.honestPromise.points.map((pt) => (
                <div key={pt} className="sd-do flex items-start gap-2">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <Link
              href={`/${validLocale}/honest-pricing`}
              className="sd-btn sd-btn--outline self-start"
            >
              <span>{copy.honestPromise.cta}</span>
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <Reveal delay={120} className="home-promise__receipt">
            <div className="sd-receipt">
              <div className="sd-receipt__head">
                <div>
                  <span className="sd-sample-tag mb-2">
                    {copy.honestPromise.receipt.sampleBadge}
                  </span>
                  <b className="block text-sm font-bold text-white">
                    {copy.honestPromise.receipt.title}
                  </b>
                </div>
                <span className="sd-mono sd-xs text-[var(--glacier-400)]" dir="ltr">
                  {copy.honestPromise.receipt.quoteRef}
                </span>
              </div>
              <div className="sd-receipt__body">
                <div className="sd-receipt__group">
                  {copy.honestPromise.receipt.includedGroup}
                </div>
                {copy.honestPromise.receipt.includedLines.map((line) => (
                  <div
                    key={line.label}
                    className="sd-receipt__line sd-receipt__line--inc"
                  >
                    <span>{line.label}</span>
                    <span className="sd-mono" dir="ltr">
                      {line.amount}
                    </span>
                  </div>
                ))}
                <div className="sd-receipt__group">
                  {copy.honestPromise.receipt.optionalGroup}
                </div>
                {copy.honestPromise.receipt.optionalLines.map((line) => (
                  <div
                    key={line.label}
                    className="sd-receipt__line sd-receipt__line--opt"
                  >
                    <span>{line.label}</span>
                    <span className="sd-mono" dir="ltr">
                      {line.amount}
                    </span>
                  </div>
                ))}
              </div>
              <div className="sd-receipt__total">
                <div>
                  <b className="block text-sm text-[var(--navy-900)]">
                    {copy.honestPromise.receipt.totalLabel}
                  </b>
                  <span className="sd-xs sd-muted">
                    {copy.honestPromise.receipt.totalSub}
                  </span>
                </div>
                <span className="sd-mono" dir="ltr">
                  {copy.honestPromise.receipt.totalAmount}
                </span>
              </div>
              <div className="sd-receipt__edge" aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8 — Travel experiences (light) ------------------------------------- */}
      <section className="sec">
        <div className="container-home">
          <Reveal className="sec__head">
            <span className="sec-eyebrow">{copy.experiences.eyebrow}</span>
            <h2 className="sec-title">{copy.experiences.heading}</h2>
            <p className="sec-sub">{copy.experiences.subheading}</p>
          </Reveal>
          <div className="bento">
            {experiences.map((item, index) => {
              const Icon = item.icon;
              const variant = "variant" in item ? item.variant : undefined;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 70}
                  className={
                    variant === "feature"
                      ? "bento__cell bento__cell--feature"
                      : variant === "wide"
                        ? "bento__cell bento__cell--wide"
                        : "bento__cell"
                  }
                >
                  <PointerGlowLink
                    href={item.href}
                    className={`bento__tile ${
                      variant ? `bento__tile--${variant}` : ""
                    }`}
                  >
                    {"image" in item && item.image && (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="bento__bg"
                      />
                    )}
                    <ArrowUpRight
                      className="bento__arrow size-5 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                    <span className="bento__icon">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="bento__title block">{item.title}</span>
                      <span className="bento__text block">
                        {item.description}
                      </span>
                    </span>
                  </PointerGlowLink>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 — Real Faces Guides Band (Dark, D1) ------------------------------ */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container home-guides-band">
          <Reveal className="sd-stack-lg">
            <span className="sd-eyebrow">{copy.realGuides.eyebrow}</span>
            <h2 className="sd-h2">
              {copy.realGuides.heading}{" "}
              <span className="sd-italic-accent">
                {copy.realGuides.headingAccent}
              </span>
            </h2>
            <p className="sd-lead">{copy.realGuides.lead}</p>
            <div className="flex flex-wrap gap-7">
              {copy.realGuides.stats.map((st) => (
                <div key={st.label}>
                  <b
                    className="sd-mono block text-2xl font-bold text-[var(--glacier-400)]"
                    dir={st.ltr ? "ltr" : undefined}
                  >
                    {st.value}
                  </b>
                  <span className="sd-xs text-white/70">{st.label}</span>
                </div>
              ))}
            </div>
            <Link
              href={`/${validLocale}/guides#directory`}
              className="sd-btn sd-btn--glacier self-start"
            >
              <span>{copy.realGuides.cta}</span>
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <Reveal delay={100} className="sd-grid sd-g-2">
            {copy.realGuides.guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/${validLocale}/guides/${guide.slug}`}
                className="home-guide-mini"
              >
                <Image
                  src={guidePortraitUrl(guide.portrait, 200)}
                  alt={guide.name}
                  width={72}
                  height={72}
                  className="sd-avatar sd-avatar--lg"
                />
                <div className="min-w-0">
                  <b className="block text-sm font-bold text-white">
                    {guide.name}
                  </b>
                  <p className="sd-xs text-white/70">{guide.meta}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {guide.badges.map((b, i) => (
                      <Badge
                        key={b}
                        variant={i === 0 ? "ok" : "pend"}
                        className="text-[10px]"
                      >
                        {renderBidi(b)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}

            <div className="sd-card--glass col-span-full p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="sd-dot sd-dot--live" aria-hidden="true" />
                  <span className="sd-xs text-white/85">
                    {copy.realGuides.placeholderNote}
                  </span>
                </div>
                <span className="sd-proposed-flag">
                  {copy.realGuides.placeholderBadge}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10 — 4-Step Safety Net (D1) ---------------------------------------- */}
      <section className="sd-section">
        <div className="sd-container">
          <Reveal className="sd-section-head sd-section-head--center">
            <span className="sd-eyebrow">{copy.safetyNet.eyebrow}</span>
            <h2 className="sd-h2">{copy.safetyNet.heading}</h2>
            <p className="sd-lead">{copy.safetyNet.lead}</p>
          </Reveal>

          <div className="sd-grid sd-g-4">
            {copy.safetyNet.steps.map((step, idx) => (
              <Reveal key={step.tag} delay={idx * 70}>
                <article
                  className={`sd-card sd-card--pad sd-stack h-full ${
                    step.tinted ? "sd-card--tint" : ""
                  }`}
                >
                  <span
                    className={`sd-mono sd-xs font-bold ${
                      step.tinted
                        ? "text-[var(--blue-600)]"
                        : "text-[var(--ember-600)]"
                    }`}
                  >
                    {step.tag}
                  </span>
                  <h3 className="sd-h4 text-[var(--navy-900)]">{step.title}</h3>
                  <p className="sd-small sd-muted">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href={`/${validLocale}/safety`}
              className="sd-btn sd-btn--outline"
            >
              <span>{copy.safetyNet.cta}</span>
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11 — Custom trip builder promotion (dark, 3D motion stage) ---------- */}
      <section className="sec sec--dark">
        <div className="container-home builder">
          <Reveal>
            <span className="sec-eyebrow">{messages.builderEyebrow}</span>
            <h2 className="sec-title">{messages.builderHeading}</h2>
            <p className="sec-sub">{messages.builderDescription}</p>
            <div className="builder__cta">
              <Link
                href={`/${validLocale}/trip-builder`}
                className="button-glacier hero-cta"
              >
                <Sliders className="size-4" />
                <span>{copy.hero.buildTrip}</span>
              </Link>
              <Link
                href={`/${validLocale}/trips`}
                className="button-glass hero-cta"
              >
                <span>{copy.hero.exploreTrips}</span>
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <BuilderMotion
              chips={copy.builder.chips}
              daysLabel={copy.builder.daysLabel}
              travelersLabel={copy.builder.travelersLabel}
              previewNote={copy.builder.previewNote}
              routeStart={copy.builder.routeStart}
              routeEnd={copy.builder.routeEnd}
            />
          </Reveal>
        </div>
      </section>

      {/* 12 — Why choose Shalom Treks (light) ------------------------------- */}
      <section className="sec">
        <div className="container-home why">
          <Reveal>
            <div className="why__visual relative">
              <Image
                src={photoUrl("khumjungTrail", 1200)}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
              <div className="absolute end-3 top-3 z-10 w-28 sm:w-36">
                <Image
                  src="/images/3d/trek-pack-gear.png"
                  alt=""
                  width={180}
                  height={180}
                  className="art-3d-float art-3d-cutout aspect-square w-full"
                />
              </div>
              <div className="why__badge">
                <Languages className="size-6" aria-hidden="true" />
                <span>{copy.trust.items[0].title}</span>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span className="sec-eyebrow">{copy.why.eyebrow}</span>
              <h2 className="sec-title">{copy.why.heading}</h2>
            </Reveal>
            <div className="mt-6">
              {whyFeatures.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 90}>
                  <div className="why-feature">
                    <span className="why-feature__icon">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <ul className="why-list">
                {copy.why.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 className="size-5" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 13 — Upcoming group departures (dark) ------------------------------ */}
      <section className="sec sec--dark">
        <div className="container-home">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="sec__head" style={{ marginBottom: 0 }}>
              <span className="sec-eyebrow">{copy.departures.eyebrow}</span>
              <h2 className="sec-title">{copy.departures.heading}</h2>
              <p className="sec-sub">{copy.departures.subheading}</p>
            </div>
            <Link href={`/${validLocale}/departures`} className="sec-link">
              <span>{copy.departures.calendarLink}</span>
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Reveal>
          <div className="dep-list">
            {upcomingDepartures.length > 0
              ? upcomingDepartures.map((dep, index) => {
                  const seatsLeft = Math.max(
                    0,
                    dep.maxCapacity - dep.bookedSeats,
                  );
                  const isFull = dep.status === "FULL" || seatsLeft <= 0;
                  const dateFmt = new Intl.DateTimeFormat(
                    isHe ? "he-IL" : "en-US",
                    { month: "short", day: "numeric" },
                  );
                  const priceCents =
                    dep.priceOverrideCents ?? dep.trip.basePriceCents;

                  return (
                    <Reveal key={dep.id} delay={index * 90}>
                      <div className="dep">
                        <div className="dep__date">
                          <CalendarDays className="size-5" aria-hidden="true" />
                          <span>
                            <bdi dir="ltr">{dateFmt.format(dep.startDate)}</bdi>
                            <br />
                            <bdi dir="ltr">{dep.startDate.getUTCFullYear()}</bdi>
                          </span>
                        </div>
                        <div>
                          <span className="dep__tag">
                            {departureStatusLabels[dep.status] ?? dep.status} •{" "}
                            {isFull ? (
                              copy.departures.fullLabel
                            ) : (
                              <>
                                <bdi dir="ltr">{seatsLeft}</bdi>{" "}
                                {copy.departures.seatsLeft}
                              </>
                            )}
                          </span>
                          <h3 className="dep__title">
                            {isHe ? dep.trip.titleHe : dep.trip.titleEn}
                          </h3>
                          <div className="dep__meta">
                            <bdi dir="ltr">
                              {dateFmt.format(dep.startDate)} –{" "}
                              {dateFmt.format(dep.endDate)}
                            </bdi>
                            <span>
                              {isHe
                                ? dep.trip.destination.nameHe
                                : dep.trip.destination.nameEn}
                            </span>
                            <bdi dir="ltr">
                              {formatMoney(
                                createMoney(priceCents, "USD"),
                                validLocale,
                              )}
                            </bdi>
                          </div>
                        </div>
                        <Link
                          href={
                            isFull
                              ? `/${validLocale}/enquiry`
                              : `/${validLocale}/trip-builder?trip=${dep.trip.slug}&departure=${dep.id}`
                          }
                          className="button-glass"
                        >
                          <span>
                            {isFull
                              ? copy.departures.ask
                              : copy.departures.joinDeparture}
                          </span>
                          <ArrowRight className="size-4 rtl:rotate-180" />
                        </Link>
                      </div>
                    </Reveal>
                  );
                })
              : departureTrips.map((trip, index) => (
                  <Reveal key={trip.id} delay={index * 90}>
                    <div className="dep">
                      <div className="dep__date">
                        <CalendarDays className="size-6" aria-hidden="true" />
                        <span>{copy.departures.datesPending}</span>
                      </div>
                      <div>
                        <span className="dep__tag">
                          {copy.departures.groupLabel}
                        </span>
                        <h3 className="dep__title">
                          {isHe ? trip.titleHe : trip.titleEn}
                        </h3>
                        <div className="dep__meta">
                          <span>
                            <bdi dir="ltr">{trip.durationDays}</bdi>{" "}
                            {messages.days}
                          </span>
                          <span>
                            {isHe
                              ? trip.destination.nameHe
                              : trip.destination.nameEn}
                          </span>
                          <span>
                            {copy.featuredFilters.chips[1]?.label
                              ? (isHe
                                  ? ({
                                      EASY: "קל",
                                      MODERATE: "בינוני",
                                      CHALLENGING: "מאתגר",
                                      DEMANDING: "תובעני",
                                    }[trip.difficulty] ?? trip.difficulty)
                                  : ({
                                      EASY: "Easy",
                                      MODERATE: "Moderate",
                                      CHALLENGING: "Challenging",
                                      DEMANDING: "Demanding",
                                    }[trip.difficulty] ?? trip.difficulty))
                              : trip.difficulty}
                          </span>
                        </div>
                      </div>
                      <Link
                        href={`/${validLocale}/enquiry`}
                        className="button-glass"
                      >
                        <span>{copy.departures.ask}</span>
                        <ArrowRight className="size-4 rtl:rotate-180" />
                      </Link>
                    </div>
                  </Reveal>
                ))}
          </div>
          <p className="dep__note">{copy.departures.openNote}</p>
        </div>
      </section>

      {/* 14 — Sample Reviews ("Hear from people like you", Stone) ----------- */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="sd-section-head sd-section-head--flush">
              <span className="sd-eyebrow">{copy.testimonials.eyebrow}</span>
              <h2 className="sd-h2">{copy.testimonials.heading}</h2>
              <p className="sd-small sd-muted">{copy.testimonials.subheading}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {copy.testimonials.personaChips.map((chip, idx) => (
                <Link
                  key={chip.slug}
                  href={`/${validLocale}/reviews?persona=${chip.slug}`}
                  className={`sd-chip ${idx === 0 ? "sd-chip--active" : ""}`}
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="sd-grid sd-g-3">
            {copy.testimonials.items.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 80}>
                <article className="home-review-card h-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="sd-sample-tag">
                      {copy.testimonials.sampleTag}
                    </span>
                    <Badge variant="verified">
                      <BadgeCheck className="size-3" aria-hidden="true" />
                      <span>{item.trip}</span>
                    </Badge>
                  </div>

                  <blockquote className="text-base leading-relaxed font-medium text-[var(--ink-900)]">
                    {item.quote}
                  </blockquote>

                  <div className="flex items-center gap-3 pt-2">
                    <span className="sd-avatar sd-avatar-initials">
                      {item.initials}
                    </span>
                    <div>
                      <b className="block text-sm text-[var(--navy-900)]">
                        {item.name}
                      </b>
                      <span className="sd-xs sd-muted">{item.meta}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <Link
              href={`/${validLocale}/reviews`}
              className="sd-btn sd-btn--outline sd-btn--sm"
            >
              <span>{copy.testimonials.viewAll}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 15 — R-C1 Woven Israeli Traveller Hub Band (NO standalone route) ---- */}
      <section className="sd-section">
        <div className="sd-container">
          <Reveal>
            <div className="home-israel-band">
              <div className="relative min-h-[18rem] bg-[var(--navy-900)]">
                <Image
                  src="/israel-nepal-flag-panorama.png"
                  alt={
                    isHe
                      ? "דגל ישראל ודגלי תפילה נפאליים בהרי ההימלאיה"
                      : "Israeli and Nepalese prayer flags in the Himalaya"
                  }
                  fill
                  sizes="(max-width: 1099px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>

              <div className="sd-stack-lg p-7 sm:p-10 lg:p-12">
                <span className="sd-eyebrow">{copy.israeliHub.eyebrow}</span>
                <h2 className="sd-h2">{copy.israeliHub.heading}</h2>
                <p className="sd-lead">{copy.israeliHub.lead}</p>
                <div className="flex flex-wrap gap-2">
                  {copy.israeliHub.chips.map((chip) => (
                    <span key={chip} className="sd-chip">
                      {chip}
                    </span>
                  ))}
                </div>
                <p className="sd-xs rounded-xl border border-dashed border-[var(--stone-300)] bg-[var(--snow)] p-3 text-[var(--ink-700)]">
                  {copy.israeliHub.note}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href={`/${validLocale}/guides#kosher`}
                    className="sd-btn sd-btn--navy"
                  >
                    <span>{copy.israeliHub.primaryCta}</span>
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </Link>
                  <Link
                    href={`/${validLocale}/trips?shabbat=1`}
                    className="sd-btn sd-btn--outline"
                  >
                    <span>{copy.israeliHub.secondaryCta}</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 16 — Trail Stories Grid (D1 -> /stories) --------------------------- */}
      <section className="sd-section sd-section--sunk" id="gallery">
        <div className="sd-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head sd-section-head--flush">
              <span className="sd-eyebrow">{copy.stories.eyebrow}</span>
              <h2 className="sd-h2">{copy.stories.heading}</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="sd-sample-tag">{copy.stories.sampleTag}</span>
              <Link
                href={`/${validLocale}/stories`}
                className="sd-btn sd-btn--outline sd-btn--sm"
              >
                <span>{copy.stories.cta}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          <div className="home-story-grid">
            {copy.stories.items.map((story, idx) => (
              <Link
                key={story.title}
                href={`/${validLocale}/stories`}
                className="sd-photo-card group block"
              >
                <Image
                  src={photoUrl(story.photo, idx === 0 ? 1200 : 800)}
                  alt={story.title}
                  fill
                  sizes={
                    idx === 0
                      ? "(max-width: 1099px) 100vw, 45vw"
                      : "(max-width: 639px) 100vw, 25vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="sd-photo-card__scrim" />
                <div className="sd-photo-card__body">
                  <Badge variant="navy" className="self-start">
                    {story.tag}
                  </Badge>
                  <h3
                    className={
                      idx === 0
                        ? "sd-h3 text-white"
                        : "text-base font-bold leading-snug text-white"
                    }
                  >
                    {story.title}
                  </h3>
                  <span className="sd-xs text-white/80">{story.meta}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 17 — How it works (light) ------------------------------------------ */}
      <section className="sec" id="how-it-works">
        <div className="container-home">
          <Reveal className="sec__head sec__head--center">
            <span className="sec-eyebrow">{copy.how.eyebrow}</span>
            <h2 className="sec-title">{copy.how.heading}</h2>
            <p className="sec-sub">{copy.how.subheading}</p>
          </Reveal>
          <div className="steps">
            {copy.how.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 120}>
                <div className="step">
                  <div className="relative mx-auto mb-3 flex size-24 items-center justify-center">
                    <Image
                      src={stepAssets[index] ?? stepAssets[0]}
                      alt=""
                      width={96}
                      height={96}
                      unoptimized
                      className="art-3d-float art-3d-cutout--soft size-20 transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <span className="step__num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 18 — FAQ (dark) ---------------------------------------------------- */}
      <section className="sec sec--dark" id="faq">
        <div className="container-home faq">
          <Reveal>
            <span className="sec-eyebrow">{copy.faq.eyebrow}</span>
            <h2 className="sec-title">{copy.faq.heading}</h2>
            <p className="sec-sub">
              <Link href={`/${validLocale}/contact`} className="sec-link">
                <span>{messages.navContact}</span>
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
            </p>
          </Reveal>
          <div className="faq__list">
            {copy.faq.items.map((item, index) => (
              <Reveal key={item.q} delay={index * 60}>
                <details className="faq__item">
                  <summary>
                    <span>{item.q}</span>
                    <span className="faq__icon">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="faq__answer">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 19 — Travel guides & blog highlights (light) ----------------------- */}
      <section className="sec">
        <div className="container-home">
          <Reveal className="sec__head">
            <span className="sec-eyebrow">{copy.guides.eyebrow}</span>
            <h2 className="sec-title">{copy.guides.heading}</h2>
            <p className="sec-sub">{copy.guides.subheading}</p>
          </Reveal>
          <div className="guide-grid">
            {copy.guides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <Link href={`/${validLocale}${item.href}`} className="guide">
                  <div className="guide__media">
                    <span className="guide__tag">{item.tag}</span>
                    <Image
                      src={guidePhotos[index]}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </div>
                  <div className="guide__body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="sec-link">
                      {copy.guides.read}
                      <ArrowRight className="size-4 rtl:rotate-180" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 20 — Newsletter subscription (dark) -------------------------------- */}
      <section className="sec sec--dark" id="newsletter">
        <div className="container-home">
          <Reveal>
            <div className="nl">
              <div>
                <span className="sec-eyebrow">{copy.newsletter.eyebrow}</span>
                <h2 className="sec-title">{copy.newsletter.heading}</h2>
                <p className="sec-sub">{copy.newsletter.text}</p>
              </div>
              <NewsletterForm
                locale={validLocale}
                label={copy.newsletter.label}
                placeholder={copy.newsletter.placeholder}
                button={copy.newsletter.button}
                subscribed={copy.newsletter.subscribed}
                invalid={copy.newsletter.invalid}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 21 — "Not ready to book? Good." Human-Planner CTA (D1) ------------- */}
      <section className="sd-section">
        <div className="sd-container">
          <Reveal>
            <div className="home-cta-final">
              <Image
                src="/himalayan-trekking-panorama.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="home-cta-final__scrim" aria-hidden="true" />
              <div className="relative z-10 max-w-2xl space-y-5 p-7 text-white sm:p-14">
                <span className="sd-eyebrow sd-eyebrow--light">
                  {copy.humanCta.eyebrow}
                </span>
                <h2 className="sd-h1 text-white">
                  {copy.humanCta.heading}{" "}
                  <span className="sd-italic-accent">
                    {copy.humanCta.headingAccent}
                  </span>
                </h2>
                <p className="sd-lead sd-lead--light">{copy.humanCta.lead}</p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sd-btn sd-btn--ember sd-btn--lg"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    <span>{copy.humanCta.whatsappCta}</span>
                  </a>
                  <Link
                    href={`/${validLocale}/contact`}
                    className="sd-btn sd-btn--glass sd-btn--lg"
                  >
                    <span>{copy.humanCta.callCta}</span>
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
