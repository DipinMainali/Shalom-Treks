import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getAllTrips,
  getTripBySlug,
} from "@/server/db/repositories/trip-repository";
import { resolvePageSeoMetadata } from "@/server/db/repositories/seo-repository";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { tripGalleryImages, tripImage } from "@/features/home/home-images";
import { formatMoney, createMoney } from "@/lib/money/currency";
import { AnalyticsTracker } from "@/features/analytics/components/analytics-tracker";
import { getGuidesContent } from "@/features/content/guides-content";
import { getTripsCopy } from "@/features/trips/trips-copy";
import { TripReadinessSections } from "@/features/trips/components/trip-readiness-sections";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Mountain,
  MapPin,
  Sliders,
  Check,
  X as XIcon,
  Clock,
  ShieldCheck,
  ChevronRight,
  CalendarDays,
  ArrowRight,
  Sun,
  Compass,
  Utensils,
  BedDouble,
  MessageSquare,
  Camera,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  if (!process.env.DATABASE_URL) {
    return [];
  }
  try {
    const trips = await getAllTrips();
    return locales.flatMap((locale) =>
      trips.map((t) => ({
        locale,
        slug: t.slug,
      })),
    );
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const trip = await getTripBySlug(slug);
  if (!trip) return { title: "Trip Not Found — Shalom Treks" };
  const isHe = validLocale === "he";
  const { metadata } = await resolvePageSeoMetadata({
    routeKey: `trip:${slug}`,
    locale: validLocale,
    fallback: {
      title: `${isHe ? trip.titleHe : trip.titleEn} — Shalom Treks`,
      description: isHe ? trip.summaryHe : trip.summaryEn,
      ogImageUrl: tripImage(trip.slug, trip.featuredImage, 1200),
    },
  });
  return metadata;
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const copy = getTripsCopy(validLocale);
  const guides = getGuidesContent(validLocale);
  const isHe = validLocale === "he";

  const [trip, tripSeo] = await Promise.all([
    getTripBySlug(slug),
    resolvePageSeoMetadata({
      routeKey: `trip:${slug}`,
      locale: validLocale,
      fallback: {
        title: `${slug} — Shalom Treks`,
        description: messages.tripsSubheading,
      },
    }),
  ]);

  if (!trip) {
    notFound();
  }

  const title = isHe ? trip.titleHe : trip.titleEn;
  const summary = isHe ? trip.summaryHe : trip.summaryEn;
  const description = isHe ? trip.descriptionHe : trip.descriptionEn;
  const destinationName = isHe
    ? trip.destination.nameHe
    : trip.destination.nameEn;
  const formattedPrice = formatMoney(
    createMoney(trip.basePriceCents, "USD"),
    validLocale,
  );
  const heroBg = tripImage(trip.slug, trip.featuredImage, 1600);
  const galleryUrls = tripGalleryImages(trip.slug, trip.featuredImage);
  const galleryCaptions = isHe
    ? [
        `${destinationName} — נופי פסגות ומעברי הרים`,
        "שבילי הימלאיה ותחנות התאקלמות",
        "לינה אלפינית ותשתיות שטח",
        "רגעי זריחה והליכה בקצב מותאם",
      ]
    : [
        `${destinationName} — High alpine ridge & valley views`,
        "Acclimatization trails and scenic viewpoints",
        "Mountain camps and authentic teahouse terrain",
        "Guided sunrise climbs and steady Himalayan pacing",
      ];

  const rawInclusions = isHe ? trip.inclusionsHe : trip.inclusionsEn;
  const inclusions =
    rawInclusions
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) || [];

  const exclusions =
    (isHe ? trip.exclusionsHe : trip.exclusionsEn)
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) || [];

  const difficultyLabel =
    copy.filters.difficultyLabels[trip.difficulty] ?? trip.difficulty;
  const bookingModeLabel =
    copy.compare.bookingModes[trip.bookingMode] ?? trip.bookingMode;

  const dateFmt = new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const telemetryCards = [
    {
      icon: Clock,
      label: messages.searchDuration,
      value: `${trip.durationDays} ${messages.days}`,
    },
    {
      icon: Mountain,
      label: messages.maxAltitude,
      value: trip.maxAltitudeMeters
        ? `${trip.maxAltitudeMeters.toLocaleString()}m`
        : "N/A",
    },
    {
      icon: Compass,
      label: isHe ? "רמת קושי" : "Difficulty",
      value: difficultyLabel,
    },
    {
      icon: Sun,
      label: messages.bestSeasons,
      value: trip.bestSeasons || (isHe ? "אביב וסתיו" : "Spring & Autumn"),
    },
  ];

  return (
    <main className="w-full bg-[var(--cloud-white)]">
      <JsonLdScript data={tripSeo.jsonLd} />
      <AnalyticsTracker
        eventName="TRIP_VIEW"
        tripSlug={trip.slug}
        locale={validLocale}
      />

      {/* Vivid Full-Bleed Glassmorphic Expedition Hero */}
      <section className="page-hero-bleed trip-detail-hero">
        <div className="page-hero-bleed__media" aria-hidden="true">
          <Image
            src={heroBg}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="page-hero-bleed__img"
          />
          <div className="page-hero-bleed__veil" />
        </div>

        <div className="page-hero-bleed__inner">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-200/85"
          >
            <Link
              href={`/${validLocale}`}
              className="transition-colors hover:text-[var(--glacier-highlight)]"
            >
              {messages.navHome}
            </Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <Link
              href={`/${validLocale}/trips`}
              className="transition-colors hover:text-[var(--glacier-highlight)]"
            >
              {messages.navTrips}
            </Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <Link
              href={`/${validLocale}/destinations/${trip.destination.slug}`}
              className="truncate font-semibold text-white hover:text-[var(--glacier-highlight)]"
            >
              {destinationName}
            </Link>
          </nav>

          <div className="detail-grid items-center">
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge className="border-[var(--glacier)]/50 bg-[var(--glacier)]/20 text-[var(--glacier-highlight)] backdrop-blur-md">
                  <MapPin className="size-3" />
                  <span>{destinationName}</span>
                </Badge>
                <Badge
                  variant="outline"
                  className="border-white/25 bg-white/10 text-white backdrop-blur-md"
                >
                  {bookingModeLabel}
                </Badge>
              </div>

              <h1 className="editorial-heading text-3xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                {title}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100/90 sm:text-lg">
                {summary}
              </p>

              {/* 4 Frosted Glass Telemetry Cards */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {telemetryCards.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/18 bg-[var(--navy)]/48 p-3.5 backdrop-blur-md"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--glacier-highlight)]">
                      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </div>
                    <strong className="mt-1.5 block font-mono text-sm font-bold text-white tabular-nums sm:text-base">
                      {value}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Floating 3D Peak + Quick Price Card */}
            <div className="relative flex flex-col items-center gap-4">
              <div className="hidden w-52 lg:block">
                <Image
                  src="/images/3d/himalayan-peak-island.png"
                  alt=""
                  width={220}
                  height={220}
                  unoptimized
                  className="art-3d-float art-3d-cutout aspect-square w-full"
                />
              </div>

              <div className="surface-glass-dark w-full p-6 backdrop-blur-xl">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                      {messages.fromPrice}
                    </span>
                    <div className="mt-0.5 font-mono text-3xl font-extrabold text-[var(--glacier-highlight)] tabular-nums">
                      {formattedPrice}
                    </div>
                  </div>
                  <span className="text-xs text-slate-300">
                    {messages.perPerson}
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  <Link
                    href={`/${validLocale}/trip-builder?trip=${trip.slug}`}
                    className="block"
                  >
                    <Button
                      size="lg"
                      className="h-12 w-full rounded-full bg-[var(--glacier)] font-extrabold text-[var(--navy)] shadow-lg hover:bg-[var(--glacier-highlight)]"
                    >
                      <Sliders className="me-2 size-4" />
                      <span>{messages.ctaCustomize}</span>
                    </Button>
                  </Link>
                  <p className="text-center text-[11px] leading-relaxed text-slate-300">
                    {isHe
                      ? `מקדמה של ${trip.depositPercent}% מאבטחת אישורים. הנחות קבוצה מחושבות אוטומטית.`
                      : `${trip.depositPercent}% deposit secures permits. Group savings calculate automatically.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        {/* Trail & Expedition Photo Gallery Mosaic */}
        <section className="mb-14" aria-labelledby="gallery-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="sec-eyebrow">
                <Camera className="size-3.5" aria-hidden="true" />
                <span>{isHe ? "גלריית המסלול" : "Expedition Gallery"}</span>
              </p>
              <h2
                id="gallery-heading"
                className="editorial-heading mt-1.5 text-2xl font-bold text-[var(--navy)] sm:text-3xl"
              >
                {isHe
                  ? `תמונות שטח מאזור ${destinationName}`
                  : `Scenes from the ${destinationName} Trail`}
              </h2>
            </div>
            <span className="text-xs text-[var(--secondary-text)]">
              {trip.startingPoint || (isHe ? "יציאה מקטמנדו" : "Starts in Kathmandu")}
            </span>
          </div>

          <div className="photo-mosaic">
            {galleryUrls.map((url, idx) => (
              <figure
                key={`${url}-${idx}`}
                className={`photo-mosaic__tile ${idx === 0 ? "photo-mosaic__lead" : ""}`}
              >
                <Image
                  src={url}
                  alt={galleryCaptions[idx] ?? title}
                  fill
                  sizes={
                    idx === 0
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 50vw, 25vw"
                  }
                />
                <figcaption className="photo-mosaic__caption">
                  {galleryCaptions[idx]}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 2-Column Expedition Detail + Sticky Booking Sidebar */}
        <div className="detail-grid">
          <div className="min-w-0 space-y-12">
            {/* Overview */}
            <section className="glass-light-card p-6 sm:p-8">
              <h2 className="editorial-heading text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                {copy.detail.overviewHeading}
              </h2>
              <div className="text-foreground/80 mt-4 space-y-4 text-sm leading-relaxed sm:text-base">
                <p>{description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--border-color)] pt-5 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mountain-blue)]/18 bg-[var(--ice-blue)]/45 px-3 py-1.5 font-semibold text-[var(--navy)]">
                  <MapPin className="size-3.5 text-[var(--mountain-blue)]" />
                  {trip.startingPoint || "Kathmandu"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mountain-blue)]/18 bg-[var(--ice-blue)]/45 px-3 py-1.5 font-semibold text-[var(--navy)]">
                  <ShieldCheck className="size-3.5 text-[var(--mountain-blue)]" />
                  {isHe ? "מדריך מוסמך NMA" : "NMA-Licensed Lead Guide"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mountain-blue)]/18 bg-[var(--ice-blue)]/45 px-3 py-1.5 font-semibold text-[var(--navy)]">
                  <Clock className="size-3.5 text-[var(--mountain-blue)]" />
                  {isHe ? "קצב התאקלמות מאוזן" : "Acclimatization-First Pacing"}
                </span>
              </div>
            </section>

            {/* Fixed Group Departures with Live Capacity Meter */}
            <section>
              <h2 className="editorial-heading mb-4 flex items-center gap-2.5 text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                <CalendarDays className="text-mountain-blue size-6" />
                <span>{copy.detail.departuresHeading}</span>
              </h2>
              {trip.departures.length === 0 ? (
                <div className="glass-light-card p-6 text-sm">
                  <p className="text-foreground/75">
                    {copy.detail.noDeparturesText}
                  </p>
                  <Link
                    href={`/${validLocale}/trip-builder?trip=${trip.slug}`}
                    className="text-mountain-blue mt-3 inline-flex items-center gap-1 text-xs font-bold underline"
                  >
                    <span>{messages.ctaCustomize}</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {trip.departures.map((dep) => {
                    const seatsLeft = Math.max(
                      0,
                      dep.maxCapacity - dep.bookedSeats,
                    );
                    const isFull = dep.status === "FULL" || seatsLeft <= 0;
                    const capacityPct =
                      dep.maxCapacity > 0
                        ? Math.min(
                            100,
                            Math.round((dep.bookedSeats / dep.maxCapacity) * 100),
                          )
                        : 100;
                    const meterTone = isFull
                      ? "full"
                      : dep.status === "LIMITED" || seatsLeft <= 3
                        ? "limited"
                        : "open";
                    const depPrice = formatMoney(
                      createMoney(
                        dep.priceOverrideCents ?? trip.basePriceCents,
                        "USD",
                      ),
                      validLocale,
                    );
                    const baseRateFormatted = formatMoney(
                      createMoney(trip.basePriceCents, "USD"),
                      validLocale,
                    );
                    const hasPriceOverride =
                      dep.priceOverrideCents !== null &&
                      dep.priceOverrideCents !== trip.basePriceCents;

                    return (
                      <div
                        key={dep.id}
                        className="glass-light-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge
                              variant={isFull ? "destructive" : "default"}
                              className={
                                !isFull && meterTone === "limited"
                                  ? "border-[var(--mountain-blue)]/30 bg-[var(--mountain-blue)] text-white"
                                  : undefined
                              }
                            >
                              {dep.status}
                            </Badge>
                            <span className="text-foreground text-sm font-bold">
                              {dateFmt.format(dep.startDate)} –{" "}
                              {dateFmt.format(dep.endDate)}
                            </span>
                          </div>

                          <div className="capacity-meter max-w-md">
                            <div className="flex items-center justify-between text-xs text-[var(--secondary-text)]">
                              <span className="font-medium text-[var(--navy)]">
                                {isFull
                                  ? copy.detail.seatsFull
                                  : copy.detail.seatsLeft
                                      .replace("{left}", String(seatsLeft))
                                      .replace(
                                        "{total}",
                                        String(dep.maxCapacity),
                                      )}
                              </span>
                              <span className="font-mono text-[11px] tabular-nums">
                                {dep.bookedSeats}/{dep.maxCapacity}
                              </span>
                            </div>
                            <div className="capacity-meter__track">
                              <span
                                className="capacity-meter__fill"
                                data-tone={meterTone}
                                style={{ width: `${capacityPct}%` }}
                              />
                            </div>
                          </div>

                          {dep.notes && (
                            <p className="text-xs text-[var(--secondary-text)]">
                              {dep.notes}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-4">
                          <div className="text-end">
                            <span className="text-foreground block font-mono text-lg font-extrabold tabular-nums">
                              {depPrice}
                            </span>
                            {hasPriceOverride && (
                              <span className="block font-mono text-[11px] text-[var(--secondary-text)] line-through tabular-nums">
                                {baseRateFormatted}
                              </span>
                            )}
                            <span className="text-foreground/55 text-[11px]">
                              {messages.perPerson}
                            </span>
                          </div>
                          {!isFull && (
                            <Link
                              href={`/${validLocale}/trip-builder?trip=${trip.slug}&departure=${dep.id}`}
                              className="bg-primary hover:bg-mountain-blue inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-white transition-colors"
                            >
                              <span>{copy.detail.joinDeparture}</span>
                              <ArrowRight className="size-3.5 rtl:rotate-180" />
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Connected Day-by-Day Itinerary Timeline */}
            <section>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                <h2 className="editorial-heading text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                  {messages.itineraryHeading}
                </h2>
                <span className="text-xs font-semibold text-[var(--mountain-blue)]">
                  {trip.itinerary.length}{" "}
                  {isHe ? "ימי מסלול מפורטים" : "Planned Days"}
                </span>
              </div>

              <ol className="itinerary-timeline">
                {trip.itinerary.map((day) => {
                  const dayTitle = isHe ? day.titleHe : day.titleEn;
                  const dayDesc = isHe ? day.descriptionHe : day.descriptionEn;

                  return (
                    <li key={day.dayNumber} className="itinerary-timeline__item">
                      <span
                        className="itinerary-timeline__node"
                        aria-hidden="true"
                      />
                      <div className="glass-light-card p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex h-7 items-center justify-center rounded-lg bg-[var(--navy)] px-2.5 text-xs font-bold text-[var(--glacier-highlight)]">
                              {isHe
                                ? `יום ${day.dayNumber}`
                                : `Day ${day.dayNumber}`}
                            </span>
                            <h3 className="text-foreground text-base font-bold sm:text-lg">
                              {dayTitle}
                            </h3>
                          </div>

                          {day.altitudeMeters && (
                            <Badge
                              variant="outline"
                              className="border-[var(--mountain-blue)]/25 bg-[var(--ice-blue)]/40 font-mono text-xs text-[var(--navy)] tabular-nums"
                            >
                              <Mountain className="size-3 text-[var(--mountain-blue)]" />
                              <span>
                                {day.altitudeMeters.toLocaleString()}m
                              </span>
                            </Badge>
                          )}
                        </div>

                        <p className="text-foreground/78 mt-2.5 text-xs leading-relaxed sm:text-sm">
                          {dayDesc}
                        </p>

                        {(day.accommodation || day.meals) && (
                          <div className="border-border/60 text-foreground/68 mt-3.5 flex flex-wrap gap-4 border-t pt-3 text-xs">
                            {day.accommodation && (
                              <span className="inline-flex items-center gap-1.5">
                                <BedDouble className="size-3.5 text-[var(--mountain-blue)]" />
                                <strong>{copy.detail.lodgingLabel}</strong>{" "}
                                {day.accommodation}
                              </span>
                            )}
                            {day.meals && (
                              <span className="inline-flex items-center gap-1.5">
                                <Utensils className="size-3.5 text-[var(--mountain-blue)]" />
                                <strong>{copy.detail.mealsLabel}</strong>{" "}
                                {day.meals}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="glass-light-card border-[var(--glacier)]/40 bg-[var(--glacier)]/[0.06] p-6">
                <h3 className="editorial-heading mb-4 flex items-center gap-2 text-lg font-bold text-[var(--navy)]">
                  <Check className="size-5 text-[var(--mountain-blue)]" />
                  <span>{messages.inclusionsHeading}</span>
                </h3>
                <ul className="text-foreground/82 space-y-2.5 text-xs sm:text-sm">
                  {inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-light-card border-rose-500/22 bg-rose-500/[0.04] p-6">
                <h3 className="editorial-heading mb-4 flex items-center gap-2 text-lg font-bold text-rose-950">
                  <XIcon className="size-5 text-rose-600" />
                  <span>{messages.exclusionsHeading}</span>
                </h3>
                <ul className="text-foreground/82 space-y-2.5 text-xs sm:text-sm">
                  {exclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rose-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Sticky Glassmorphic Booking & Kathmandu Desk Sidebar */}
          <aside>
            <div className="builder-summary-dark sticky top-24 space-y-6 p-6 backdrop-blur-xl sm:p-7">
              <div>
                <span className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                  {copy.detail.sidebarRateLabel}
                </span>
                <div className="mt-1 font-mono text-3xl font-extrabold text-[var(--glacier-highlight)] tabular-nums">
                  {formattedPrice}
                </div>
                <span className="text-xs text-slate-300">
                  {messages.perPerson}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-y border-white/15 py-4 text-xs">
                <div>
                  <span className="block text-slate-400">
                    {messages.searchDuration}
                  </span>
                  <strong className="text-white tabular-nums">
                    {trip.durationDays} {messages.days}
                  </strong>
                </div>
                <div>
                  <span className="block text-slate-400">
                    {messages.maxAltitude}
                  </span>
                  <strong className="font-mono text-white tabular-nums">
                    {trip.maxAltitudeMeters
                      ? `${trip.maxAltitudeMeters.toLocaleString()}m`
                      : "N/A"}
                  </strong>
                </div>
                <div className="col-span-2 pt-1">
                  <span className="block text-slate-400">
                    {isHe ? "סגנון הזמנה" : "Booking Mode"}
                  </span>
                  <strong className="text-white">{bookingModeLabel}</strong>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 shrink-0 text-[var(--glacier)]" />
                  <span>{copy.detail.licensedGuides}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-4 shrink-0 text-[var(--glacier)]" />
                  <span>{copy.detail.flexibleChanges}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <Link
                  href={`/${validLocale}/trip-builder?trip=${trip.slug}`}
                  className="block"
                >
                  <Button className="h-12 w-full rounded-full bg-[var(--glacier)] font-extrabold text-[var(--navy)] shadow-lg hover:bg-[var(--glacier-highlight)]">
                    <Sliders className="me-2 size-4" />
                    <span>{messages.ctaCustomize}</span>
                  </Button>
                </Link>
                <Link
                  href={`/${validLocale}/enquiry?trip=${trip.slug}`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/22 bg-white/10 px-4 text-xs font-bold text-white transition hover:bg-white/18"
                >
                  <MessageSquare className="size-3.5 text-[var(--glacier-highlight)]" />
                  <span>
                    {isHe ? "דברו עם הצוות בקטמנדו" : "Ask Kathmandu Desk"}
                  </span>
                </Link>
                <Link
                  href={`/${validLocale}/policies`}
                  className="block pt-1 text-center text-xs text-slate-300 underline hover:text-[var(--glacier-highlight)]"
                >
                  {copy.detail.policiesLink}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Alternating Dark & Soft-Light Readiness Sections */}
      <TripReadinessSections
        locale={validLocale}
        destinationSlug={trip.destination.slug}
        maxAltitudeMeters={trip.maxAltitudeMeters}
        bestSeasons={trip.bestSeasons}
        inclusionsText={rawInclusions}
        itineraryDays={trip.itinerary}
        guides={guides}
        copy={copy.detail}
      />
    </main>
  );
}
