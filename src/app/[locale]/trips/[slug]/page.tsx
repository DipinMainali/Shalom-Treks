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
import {
  TripDetailEnhancements,
  TripJumpBar,
  TripMobileStickyBar,
} from "@/features/trips/components/trip-detail-enhancements";
import { Badge } from "@/components/ui/badge";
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
  Activity,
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

const DIFFICULTY_LEVELS: Record<string, number> = {
  EASY: 1,
  MODERATE: 2,
  CHALLENGING: 3,
  DEMANDING: 4,
};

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
  const depositCents = Math.round(
    (trip.basePriceCents * trip.depositPercent) / 100,
  );
  const remainingCents = trip.basePriceCents - depositCents;
  const formattedDeposit = formatMoney(
    createMoney(depositCents, "USD"),
    validLocale,
  );
  const formattedRemaining = formatMoney(
    createMoney(remainingCents, "USD"),
    validLocale,
  );

  const heroBg = tripImage(trip.slug, trip.featuredImage, 1600);
  const galleryUrls = tripGalleryImages(trip.slug, trip.featuredImage).slice(0, 4);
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
  const difficultyLevel = DIFFICULTY_LEVELS[trip.difficulty] ?? 3;
  const bookingModeLabel =
    copy.compare.bookingModes[trip.bookingMode] ?? trip.bookingMode;

  const dateFmt = new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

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

  const telemetryCells = [
    {
      icon: Clock,
      label: messages.searchDuration,
      value: (
        <>
          <bdi dir="ltr">{trip.durationDays}</bdi> {messages.days}
        </>
      ),
      sub: isHe ? "כולל התאקלמות" : "Acclimatization paced",
      ltr: false,
    },
    {
      icon: Mountain,
      label: messages.maxAltitude,
      value: trip.maxAltitudeMeters
        ? `${trip.maxAltitudeMeters.toLocaleString()} m`
        : "N/A",
      sub: destinationName,
      ltr: true,
    },
    {
      icon: Compass,
      label: isHe ? "רמת קושי" : "Difficulty",
      value: difficultyLabel,
      sub: `${difficultyLevel}/5`,
      isDiff: true,
      ltr: false,
    },
    {
      icon: Sun,
      label: messages.bestSeasons,
      value: trip.bestSeasons || (isHe ? "אביב וסתיו" : "Spring & Autumn"),
      sub: isHe ? "חלונות מזג אוויר" : "Best windows",
      ltr: false,
    },
    {
      icon: MapPin,
      label: isHe ? "נקודת התחלה" : "Trailhead",
      value: trip.startingPoint || (isHe ? "קטמנדו" : "Kathmandu"),
      sub: bookingModeLabel,
      ltr: false,
    },
    {
      icon: Activity,
      label: isHe ? "פרוטוקול בטיחות" : "Safety Protocol",
      value: "SpO₂",
      sub: isHe ? "בדיקת ערב בגובה" : "Evening checks",
      ltr: true,
    },
  ];

  return (
    <main className="w-full bg-[var(--paper)] pb-20 lg:pb-0">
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
              className="transition-colors hover:text-[var(--glacier-400)]"
            >
              {messages.navHome}
            </Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <Link
              href={`/${validLocale}/trips`}
              className="transition-colors hover:text-[var(--glacier-400)]"
            >
              {messages.navTrips}
            </Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <Link
              href={`/${validLocale}/destinations/${trip.destination.slug}`}
              className="truncate font-semibold text-white hover:text-[var(--glacier-400)]"
            >
              {destinationName}
            </Link>
          </nav>

          <div className="detail-grid items-center">
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="glacier">
                  <MapPin className="size-3" />
                  <span>{destinationName}</span>
                </Badge>
                <Badge
                  variant="outline"
                  className="border-white/25 bg-white/10 text-white backdrop-blur-md"
                >
                  {bookingModeLabel}
                </Badge>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[var(--navy-900)]/70 px-3 py-1 text-xs font-semibold text-white">
                  <span
                    className="sd-diff text-white"
                    data-level={difficultyLevel}
                  >
                    <span className="sd-diff__bars" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>{difficultyLabel}</span>
                  </span>
                </span>
              </div>

              <h1 className="editorial-heading text-3xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                {title}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100/90 sm:text-lg">
                {summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/${validLocale}/trip-builder?trip=${trip.slug}`}
                  className="sd-btn sd-btn--ember"
                >
                  <Sliders className="size-4" aria-hidden="true" />
                  <span>{messages.ctaCustomize}</span>
                </Link>
                <Link
                  href={`/${validLocale}/compare?slugs=${trip.slug}`}
                  className="sd-btn sd-btn--glass"
                >
                  <span>{copy.detail.selfCheck.compareLink}</span>
                </Link>
              </div>
            </div>

            {/* Right Floating 3D Peak + Quick Deposit Price Card */}
            <div className="relative flex flex-col items-center gap-4">
              <div className="hidden w-44 lg:block">
                <Image
                  src="/images/3d/himalayan-peak-island.png"
                  alt=""
                  width={200}
                  height={200}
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
                    <div
                      className="sd-mono mt-0.5 text-3xl font-extrabold text-[var(--glacier-400)] tabular-nums"
                      dir="ltr"
                    >
                      {formattedPrice}
                    </div>
                  </div>
                  <span className="text-xs text-slate-300">
                    {messages.perPerson}
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-[var(--glacier-400)]/30 bg-[var(--glacier-500)]/12 p-3 text-xs">
                  <div className="flex items-center justify-between gap-2 font-bold text-white">
                    <span>
                      {copy.detail.depositBoxLabel} (<bdi dir="ltr">{trip.depositPercent}%</bdi>)
                    </span>
                    <span className="sd-mono text-[var(--glacier-400)]" dir="ltr">
                      {formattedDeposit}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-200/80">
                    {isHe
                      ? `יתרה של ${formattedRemaining} לתשלום לפני היציאה`
                      : `Remaining ${formattedRemaining} due prior to departure`}
                  </p>
                </div>

                <div className="mt-4">
                  <Link
                    href={`/${validLocale}/trip-builder?trip=${trip.slug}`}
                    className="sd-btn sd-btn--ember sd-btn--block"
                  >
                    <Sliders className="size-4" />
                    <span>{messages.ctaCustomize}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D5 Sticky Subnav Jump Bar */}
      <TripJumpBar copy={copy.detail.jumpBar} />

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        {/* D5 6-Cell Telemetry Strip */}
        <section
          className="mb-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-md md:grid-cols-3 lg:grid-cols-6"
          aria-label="Route Telemetry"
        >
          {telemetryCells.map(({ icon: Icon, label, value, sub, isDiff, ltr }) => (
            <div
              key={label}
              className="flex flex-col gap-1 border-b border-e border-[var(--line)] p-4 last:border-e-0 lg:border-b-0"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
                <Icon
                  className="size-3.5 text-[var(--glacier-500)]"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </span>
              <strong
                className="sd-mono text-base font-bold text-[var(--navy-900)]"
                dir={ltr ? "ltr" : undefined}
              >
                {value}
              </strong>
              {isDiff ? (
                <span
                  className="sd-diff text-[var(--ink-500)]"
                  data-level={difficultyLevel}
                >
                  <span className="sd-diff__bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </span>
              ) : (
                <span className="text-[11px] text-[var(--ink-500)]">{sub}</span>
              )}
            </div>
          ))}
        </section>

        {/* D5 4-Photo Expedition Mosaic */}
        <section className="mb-12" aria-labelledby="gallery-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="sd-eyebrow">
                <Camera className="size-3.5" aria-hidden="true" />
                <span>{isHe ? "גלריית המסלול" : "Expedition Gallery"}</span>
              </p>
              <h2
                id="gallery-heading"
                className="sd-h2 mt-2 text-[var(--navy-900)]"
              >
                {isHe
                  ? `תמונות שטח מאזור ${destinationName}`
                  : `Scenes from the ${destinationName} Trail`}
              </h2>
            </div>
            <span className="sd-sample-tag">
              {isHe ? "צילומי אווירה להמחשה" : "Illustrative trail imagery"}
            </span>
          </div>

          <div className="photo-mosaic">
            {galleryUrls.map((url, idx) => (
              <figure
                key={`${url}-${idx}`}
                className={`photo-mosaic__tile ${
                  idx === 0 ? "photo-mosaic__lead" : ""
                }`}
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
            <section
              id="overview"
              className="sd-card sd-card--pad-lg scroll-mt-36"
            >
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.detail.overviewHeading}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--ink-700)] sm:text-base">
                <p>{description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--line)] pt-5 text-xs">
                <span className="sd-chip">
                  <MapPin
                    className="size-3.5 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  {trip.startingPoint || (isHe ? "קטמנדו" : "Kathmandu")}
                </span>
                <span className="sd-chip">
                  <ShieldCheck
                    className="size-3.5 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  {isHe ? "מדריך מורשה" : "Licensed Lead Guide"}
                </span>
                <span className="sd-chip">
                  <Clock
                    className="size-3.5 text-[var(--blue-600)]"
                    aria-hidden="true"
                  />
                  {isHe ? "קצב התאקלמות מאוזן" : "Acclimatization-First Pacing"}
                </span>
              </div>
            </section>

            {/* Fixed Group Departures with Live Capacity Meter */}
            <section>
              <h2 className="sd-h2 mb-4 flex items-center gap-2.5 text-[var(--navy-900)]">
                <CalendarDays className="size-6 text-[var(--blue-600)]" />
                <span>{copy.detail.departuresHeading}</span>
              </h2>
              {trip.departures.length === 0 ? (
                <div className="sd-card sd-card--pad text-sm">
                  <p className="text-[var(--ink-700)]">
                    {copy.detail.noDeparturesText}
                  </p>
                  <Link
                    href={`/${validLocale}/trip-builder?trip=${trip.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--blue-600)] underline"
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
                        className="sd-card sd-card--pad flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge
                              variant={
                                isFull
                                  ? "err"
                                  : meterTone === "limited"
                                    ? "warn"
                                    : "ok"
                              }
                            >
                              {departureStatusLabels[dep.status] ?? dep.status}
                            </Badge>
                            <bdi
                              className="sd-mono text-sm font-bold text-[var(--navy-900)]"
                              dir="ltr"
                            >
                              {dateFmt.format(dep.startDate)} –{" "}
                              {dateFmt.format(dep.endDate)}
                            </bdi>
                          </div>

                          <div className="capacity-meter max-w-md">
                            <div className="flex items-center justify-between text-xs text-[var(--ink-500)]">
                              <span className="font-medium text-[var(--navy-900)]">
                                {isFull
                                  ? copy.detail.seatsFull
                                  : copy.detail.seatsLeft
                                      .replace("{left}", String(seatsLeft))
                                      .replace(
                                        "{total}",
                                        String(dep.maxCapacity),
                                      )}
                              </span>
                              <span className="sd-mono text-[11px] tabular-nums" dir="ltr">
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
                            <p className="text-xs text-[var(--ink-500)]">
                              {dep.notes}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-4">
                          <div className="text-end">
                            <span
                              className="sd-mono block text-lg font-extrabold text-[var(--navy-900)] tabular-nums"
                              dir="ltr"
                            >
                              {depPrice}
                            </span>
                            {hasPriceOverride && (
                              <span
                                className="sd-mono block text-[11px] text-[var(--ink-400)] line-through tabular-nums"
                                dir="ltr"
                              >
                                {baseRateFormatted}
                              </span>
                            )}
                            <span className="text-[11px] text-[var(--ink-500)]">
                              {messages.perPerson}
                            </span>
                          </div>
                          {!isFull && (
                            <Link
                              href={`/${validLocale}/trip-builder?trip=${trip.slug}&departure=${dep.id}`}
                              className="sd-btn sd-btn--ember sd-btn--sm"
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
            <section id="itinerary" className="scroll-mt-36">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                <h2 className="sd-h2 text-[var(--navy-900)]">
                  {messages.itineraryHeading}
                </h2>
                <span className="sd-mono text-xs font-semibold text-[var(--blue-600)]">
                  <bdi dir="ltr">{trip.itinerary.length}</bdi>{" "}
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
                      <div className="sd-card sd-card--pad">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="sd-mono inline-flex h-7 items-center justify-center rounded-lg bg-[var(--navy-900)] px-2.5 text-xs font-bold text-[var(--glacier-400)]">
                              {isHe
                                ? `יום ${day.dayNumber}`
                                : `Day ${day.dayNumber}`}
                            </span>
                            <h3 className="text-base font-bold text-[var(--navy-900)] sm:text-lg">
                              {dayTitle}
                            </h3>
                          </div>

                          {day.altitudeMeters && (
                            <Badge variant="ok" className="sd-mono tabular-nums">
                              <Mountain className="size-3 text-[var(--blue-600)]" />
                              <bdi dir="ltr">
                                {day.altitudeMeters.toLocaleString()} m
                              </bdi>
                            </Badge>
                          )}
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-700)] sm:text-sm">
                          {dayDesc}
                        </p>

                        {(day.accommodation || day.meals) && (
                          <div className="mt-3.5 flex flex-wrap gap-4 border-t border-[var(--line)] pt-3 text-xs text-[var(--ink-500)]">
                            {day.accommodation && (
                              <span className="inline-flex items-center gap-1.5">
                                <BedDouble className="size-3.5 text-[var(--blue-600)]" />
                                <strong>{copy.detail.lodgingLabel}</strong>{" "}
                                {day.accommodation}
                              </span>
                            )}
                            {day.meals && (
                              <span className="inline-flex items-center gap-1.5">
                                <Utensils className="size-3.5 text-[var(--blue-600)]" />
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
              <div className="sd-card sd-card--pad border-[var(--glacier-200)] bg-[var(--glacier-100)]">
                <h3 className="sd-h4 mb-4 flex items-center gap-2 text-[var(--navy-900)]">
                  <Check className="size-5 text-[var(--blue-600)]" />
                  <span>{messages.inclusionsHeading}</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-[var(--ink-900)] sm:text-sm">
                  {inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier-500)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sd-card sd-card--pad border-[var(--err-bd)] bg-[var(--err-bg)]">
                <h3 className="sd-h4 mb-4 flex items-center gap-2 text-[var(--err-fg)]">
                  <XIcon className="size-5 text-[var(--err-fg)]" />
                  <span>{messages.exclusionsHeading}</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-[var(--ink-900)] sm:text-sm">
                  {exclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--err-fg)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Summit Dawn D5 & R-C1 Enhancements */}
            <TripDetailEnhancements
              locale={validLocale}
              tripSlug={trip.slug}
              destinationSlug={trip.destination.slug}
              durationDays={trip.durationDays}
              maxAltitudeMeters={trip.maxAltitudeMeters}
              basePriceCents={trip.basePriceCents}
              depositPercent={trip.depositPercent}
              copy={copy.detail}
            />
          </div>

          {/* Sticky Glassmorphic Booking & Kathmandu Desk Sidebar */}
          <aside>
            <div className="builder-summary-dark sticky top-28 space-y-6 p-6 backdrop-blur-xl sm:p-7">
              <div>
                <span className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                  {copy.detail.sidebarRateLabel}
                </span>
                <div
                  className="sd-mono mt-1 text-3xl font-extrabold text-[var(--glacier-400)] tabular-nums"
                  dir="ltr"
                >
                  {formattedPrice}
                </div>
                <span className="text-xs text-slate-300">
                  {messages.perPerson}
                </span>
              </div>

              <div className="rounded-xl border border-[var(--glacier-400)]/25 bg-[var(--glacier-500)]/10 p-3.5 text-xs">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>
                    {copy.detail.depositBoxLabel} (<bdi dir="ltr">{trip.depositPercent}%</bdi>)
                  </span>
                  <span className="sd-mono text-[var(--glacier-400)]" dir="ltr">
                    {formattedDeposit}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                  {copy.detail.depositBoxNote}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-y border-white/15 py-4 text-xs">
                <div>
                  <span className="block text-slate-400">
                    {messages.searchDuration}
                  </span>
                  <strong className="sd-mono text-white tabular-nums">
                    <bdi dir="ltr">{trip.durationDays}</bdi> {messages.days}
                  </strong>
                </div>
                <div>
                  <span className="block text-slate-400">
                    {messages.maxAltitude}
                  </span>
                  <strong
                    className="sd-mono text-white tabular-nums"
                    dir="ltr"
                  >
                    {trip.maxAltitudeMeters
                      ? `${trip.maxAltitudeMeters.toLocaleString()} m`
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
                  <ShieldCheck className="size-4 shrink-0 text-[var(--glacier-500)]" />
                  <span>{copy.detail.licensedGuides}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-4 shrink-0 text-[var(--glacier-500)]" />
                  <span>{copy.detail.flexibleChanges}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <Link
                  href={`/${validLocale}/trip-builder?trip=${trip.slug}`}
                  className="sd-btn sd-btn--ember sd-btn--block"
                >
                  <Sliders className="size-4" />
                  <span>{messages.ctaCustomize}</span>
                </Link>
                <Link
                  href={`/${validLocale}/enquiry?trip=${trip.slug}`}
                  className="sd-btn sd-btn--glass sd-btn--block"
                >
                  <MessageSquare className="size-3.5 text-[var(--glacier-400)]" />
                  <span>
                    {isHe ? "דברו עם הצוות בקטמנדו" : "Ask Kathmandu Desk"}
                  </span>
                </Link>
                <Link
                  href={`/${validLocale}/policies`}
                  className="block pt-1 text-center text-xs text-slate-300 underline hover:text-[var(--glacier-400)]"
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

      {/* Mobile Sticky CTA Bar (M-D5) */}
      <TripMobileStickyBar
        locale={validLocale}
        tripSlug={trip.slug}
        basePriceCents={trip.basePriceCents}
        copy={copy.detail.mobileSticky}
      />
    </main>
  );
}
