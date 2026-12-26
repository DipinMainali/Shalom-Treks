import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getAllTrips, getTripSearchOptions } from "@/server/db/repositories/trip-repository";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { getUpcomingDepartures } from "@/server/db/repositories/departure-repository";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { TripCard } from "@/features/trips/components/trip-card";
import { HeroVideo } from "@/features/home/components/hero-video";
import { HomeTripSearch } from "@/features/home/components/home-trip-search";
import "../home.css";
import { DestinationCarousel } from "@/features/home/components/destination-carousel";
import { BuilderMotion } from "@/features/home/components/builder-motion";
import { NewsletterForm } from "@/features/home/components/newsletter-form";
import { Reveal } from "@/features/home/components/reveal";
import { getHomeCopy } from "@/features/home/home-content";
import { destinationImage, photoUrl } from "@/features/home/home-images";
import { PointerGlowLink } from "@/components/ui/pointer-glow-link";
import {
  ArrowRight,
  ArrowUpRight,
  BusFront,
  CalendarDays,
  CheckCircle2,
  Compass,
  Languages,
  ListChecks,
  MapPin,
  Plus,
  Quote,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";

export const dynamic = "force-dynamic";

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

  const [allTrips, destinations, searchOptions, upcomingDepartures] =
    await Promise.all([
      getAllTrips(),
      getAllDestinations(),
      getTripSearchOptions(),
      getUpcomingDepartures(4),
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

  const trustIcons = [Languages, Compass, ListChecks, MapPin];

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
      href: `/${validLocale}/trips`,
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

  const galleryPhotos = [
    photoUrl("everestFlags", 1400),
    photoUrl("khumjungTrail", 1000),
    photoUrl("cairnFlags", 1000),
    photoUrl("annapurnaFlags", 1000),
    photoUrl("alpineLake", 1600),
  ];

  const guidePhotos = [
    photoUrl("annapurnaFlags", 900),
    photoUrl("khumjungTrail", 900),
    photoUrl("alpineLake", 900),
  ];

  return (
    <main className="home-page">
      {/* 1 — Cinematic hero ------------------------------------------------ */}
      <section className="home-hero relative isolate overflow-hidden">
        <svg
          className="home-hero__mountains"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hero-sky" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="var(--deep-ocean)" />
              <stop offset=".52" stopColor="var(--mountain-blue)" />
              <stop offset="1" stopColor="var(--navy)" />
            </linearGradient>
            <linearGradient id="hero-snow" x1=".2" x2=".8" y1="0" y2="1">
              <stop stopColor="var(--cloud-white)" />
              <stop offset="1" stopColor="var(--snow-shadow)" />
            </linearGradient>
          </defs>
          <path fill="url(#hero-sky)" d="M0 0h1600v900H0z" />
          <path
            fill="var(--ridge-blue)"
            fillOpacity=".58"
            d="m0 548 167-89 126 78 195-241 147 182 175-275 168 217 142-115 208 193 141-85 131 103v384H0z"
          />
          <path
            fill="url(#hero-snow)"
            fillOpacity=".82"
            d="m488 296 76-97 71 88-48-27-23 32-32-37zM787 244l23-46 44 63-31-22-21 25-18-22zM978 334l57-76 62 81-38-34-22 28-25-30z"
          />
          <path
            fill="var(--navy)"
            fillOpacity=".74"
            d="m0 713 181-87 157 93 193-114 182 88 207-142 167 119 173-95 175 103 165-72v294H0z"
          />
        </svg>
        <HeroVideo />
        <div className="home-hero__veil" />
        <div className="home-hero__bottom" />

        <div className="home-hero__content hero-content mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="home-hero__eyebrow hero-fade mb-7">
              <Sparkles className="size-4" aria-hidden="true" />
              <span>{messages.heroBadge}</span>
            </div>
            <h1 className="editorial-heading max-w-3xl text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-white sm:text-7xl lg:text-8xl">
              <span className="hero-title-line">{messages.heroTitle}</span>
              <span className="hero-title-line hero-title-line--accent home-hero__title-accent">
                {messages.heroTitleAccent}
              </span>
            </h1>
            <p
              className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
              style={{ "--delay": "320ms" } as CSSProperties}
            >
              {messages.heroSubtitle}
            </p>
            <div
              className="hero-fade mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
              style={{ "--delay": "480ms" } as CSSProperties}
            >
              <Link
                href={`/${validLocale}/trips`}
                className="button-glacier hero-cta"
              >
                <span>{copy.hero.exploreTrips}</span>
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${validLocale}/trip-builder`}
                className="button-glass hero-cta"
              >
                <Sliders className="size-4" />
                <span>{copy.hero.buildTrip}</span>
              </Link>
            </div>
          </div>

          <div
            className="hero-fade mt-8 w-full lg:mt-10"
            style={{ "--delay": "600ms" } as CSSProperties}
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

      {/* 2 — Trust highlights (light) --------------------------------------- */}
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
          <div className="trust-grid">
            {copy.trust.items.map((item, index) => {
              const Icon = trustIcons[index] ?? ShieldCheck;
              return (
                <Reveal key={item.title} delay={index * 90}>
                  <div className="trust-item">
                    <span className="trust-item__icon">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 — Popular destinations: rotating coverflow (dark) ---------------- */}
      <section className="sec sec--dark " id="destinations">
        <div className="container-home">
          <Reveal className="sec__head sec__head--center">
            <span className="sec-eyebrow">{messages.destinationsEyebrow}</span>
            <h2 className="sec-title">{messages.destinationsHeading}</h2>
            <p className="sec-sub">{messages.destinationsSubheading}</p>
          </Reveal>
          <Reveal>
            <DestinationCarousel
              items={carouselItems}
              tripsLabel={messages.navTrips}
              previousLabel={copy.carousel.previous}
              nextLabel={copy.carousel.next}
            />
          </Reveal>
        </div>
      </section>

      {/* 4 — Travel experiences (light) ------------------------------------- */}
      <section className="sec ">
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

      {/* 5 — Featured trips (dark) ------------------------------------------ */}
      <section className="sec sec--dark ">
        <div className="container-home">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
          <div className="tc-grid">
            {featuredTrips.map((trip, index) => (
              <Reveal key={trip.id} delay={index * 100}>
                <TripCard
                  trip={trip}
                  locale={validLocale}
                  messages={messages}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Why choose Shalom Treks (light) -------------------------------- */}
      <section className="sec ">
        <div className="container-home why">
          <Reveal>
            <div className="why__visual">
              <Image
                src={photoUrl("khumjungTrail", 1200)}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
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

      {/* 7 — Custom trip builder promotion (dark, motion graphics) ---------- */}
      <section className="sec sec--dark ">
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

      {/* 8 — How it works (light) ------------------------------------------- */}
      <section className="sec " id="how-it-works">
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
                  <span className="step__num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9 — Upcoming group departures (dark) ------------------------------- */}
      <section className="sec sec--dark ">
        <div className="container-home">
          <Reveal className="sec__head">
            <span className="sec-eyebrow">{copy.departures.eyebrow}</span>
            <h2 className="sec-title">{copy.departures.heading}</h2>
            <p className="sec-sub">{copy.departures.subheading}</p>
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
                            {dateFmt.format(dep.startDate)}
                            <br />
                            {dep.startDate.getUTCFullYear()}
                          </span>
                        </div>
                        <div>
                          <span className="dep__tag">
                            {dep.status} •{" "}
                            {isFull
                              ? copy.departures.fullLabel
                              : `${seatsLeft} ${copy.departures.seatsLeft}`}
                          </span>
                          <h3 className="dep__title">
                            {isHe ? dep.trip.titleHe : dep.trip.titleEn}
                          </h3>
                          <div className="dep__meta">
                            <span>
                              {dateFmt.format(dep.startDate)} –{" "}
                              {dateFmt.format(dep.endDate)}
                            </span>
                            <span>
                              {isHe
                                ? dep.trip.destination.nameHe
                                : dep.trip.destination.nameEn}
                            </span>
                            <span>
                              {formatMoney(
                                createMoney(priceCents, "USD"),
                                validLocale,
                              )}
                            </span>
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
                            {trip.durationDays} {messages.days}
                          </span>
                          <span>
                            {isHe
                              ? trip.destination.nameHe
                              : trip.destination.nameEn}
                          </span>
                          <span>{trip.difficulty}</span>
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

      {/* 10 — Travel stories & photography gallery (light) ------------------ */}
      <section className="sec" id="gallery">
        <div className="container-home">
          <Reveal className="sec__head sec__head--center">
            <span className="sec-eyebrow">{copy.gallery.eyebrow}</span>
            <h2 className="sec-title">{copy.gallery.heading}</h2>
            <p className="sec-sub">{copy.gallery.subheading}</p>
          </Reveal>
          <div className="gallery">
            {galleryPhotos.map((src, index) => (
              <Reveal key={src} delay={index * 80} className="gallery__item">
                <Image
                  src={src}
                  alt={copy.gallery.captions[index]}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="gallery__cap">{copy.gallery.captions[index]}</span>
              </Reveal>
            ))}
          </div>
          <p className="gallery__note">{copy.gallery.placeholderNote}</p>
        </div>
      </section>

      {/* 11 — Verified testimonials (dark) ---------------------------------- */}
      <section className="sec sec--dark ">
        <div className="container-home">
          <Reveal className="sec__head sec__head--center">
            <span className="sec-eyebrow">{copy.testimonials.eyebrow}</span>
            <h2 className="sec-title">{copy.testimonials.heading}</h2>
            <p className="sec-sub">{copy.testimonials.subheading}</p>
          </Reveal>
          <div className="quote-grid">
            {copy.testimonials.items.map((item, index) => (
              <Reveal key={index} delay={index * 100}>
                <figure className="quote">
                  <span className="quote__tag">{copy.testimonials.sampleTag}</span>
                  <Quote className="quote__mark size-9" aria-hidden="true" />
                  <blockquote>{item.quote}</blockquote>
                  <figcaption className="quote__who">
                    <span className="quote__avatar">
                      <UserRound className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{item.name}</strong>
                      <span>{item.trip}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12 — Travel guides & blog highlights (light) ----------------------- */}
      <section className="sec ">
        <div className="container-home">
          <Reveal className="sec__head">
            <span className="sec-eyebrow">{copy.guides.eyebrow}</span>
            <h2 className="sec-title">{copy.guides.heading}</h2>
            <p className="sec-sub">{copy.guides.subheading}</p>
          </Reveal>
          <div className="guide-grid">
            {copy.guides.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <Link
                  href={`/${validLocale}${item.href}`}
                  className="guide"
                >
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

      {/* 13 — FAQ (dark) ----------------------------------------------------- */}
      <section className="sec sec--dark " id="faq">
        <div className="container-home faq">
          <Reveal>
            <span className="sec-eyebrow">{copy.faq.eyebrow}</span>
            <h2 className="sec-title">{copy.faq.heading}</h2>
            <p className="sec-sub">
              <Link
                href={`/${validLocale}/contact`}
                className="sec-link"
              >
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

      {/* 14 — Final adventure CTA (light) ----------------------------------- */}
      <section className="sec ">
        <div className="container-home">
          <Reveal>
            <div className="final-cta">
              <Image
                src={photoUrl("cairnFlags", 1800)}
                alt=""
                fill
                sizes="100vw"
                className="final-cta__bg"
              />
              <span className="sec-eyebrow">{copy.finalCta.eyebrow}</span>
              <h2>{copy.finalCta.heading}</h2>
              <p>{copy.finalCta.text}</p>
              <div className="final-cta__actions">
                <Link
                  href={`/${validLocale}/trips`}
                  className="button-glacier hero-cta"
                >
                  <span>{copy.hero.exploreTrips}</span>
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </Link>
                <Link
                  href={`/${validLocale}/trip-builder`}
                  className="button-glass hero-cta"
                >
                  <Sliders className="size-4" />
                  <span>{copy.hero.buildTrip}</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 15 — Newsletter subscription (dark) -------------------------------- */}
      <section className="sec sec--dark " id="newsletter">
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
    </main>
  );
}
