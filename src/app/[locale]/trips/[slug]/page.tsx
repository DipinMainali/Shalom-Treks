import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getAllTrips,
  getTripBySlug,
} from "@/server/db/repositories/trip-repository";
import { tripImage } from "@/features/home/home-images";
import { formatMoney, createMoney } from "@/lib/money/currency";
import { AnalyticsTracker } from "@/features/analytics/components/analytics-tracker";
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
  const trip = await getTripBySlug(slug);
  if (!trip) return { title: "Trip Not Found — Shalom Treks" };
  const isHe = locale === "he";
  return {
    title: `${isHe ? trip.titleHe : trip.titleEn} — Shalom Treks`,
    description: isHe ? trip.summaryHe : trip.summaryEn,
  };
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
  const isHe = validLocale === "he";

  const trip = await getTripBySlug(slug);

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

  const inclusions =
    (isHe ? trip.inclusionsHe : trip.inclusionsEn)
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) || [];

  const exclusions =
    (isHe ? trip.exclusionsHe : trip.exclusionsEn)
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) || [];

  const dateFmt = new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="w-full">
      <AnalyticsTracker
        eventName="TRIP_VIEW"
        tripSlug={trip.slug}
        locale={validLocale}
      />

      {/* Trip Hero Banner */}
      <section className="page-hero-bleed trip-detail-hero">
        <Image
          src={heroBg}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="page-hero-bleed__inner">
          <div className="mb-6 flex items-center gap-2 text-xs text-slate-300">
            <Link
              href={`/${validLocale}`}
              className="hover:text-[var(--glacier-highlight)]"
            >
              {messages.navHome}
            </Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <Link
              href={`/${validLocale}/trips`}
              className="hover:text-[var(--glacier-highlight)]"
            >
              {messages.navTrips}
            </Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <span className="truncate font-semibold text-white">
              {destinationName}
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge className="border-[var(--glacier)]/40 bg-[var(--glacier)]/18 text-[var(--glacier-highlight)]">
                  <MapPin className="size-3" />
                  <span>{destinationName}</span>
                </Badge>
                <Badge
                  variant="secondary"
                  className="border-white/15 bg-white/10 text-slate-100"
                >
                  {trip.difficulty}
                </Badge>
                <Badge
                  variant="outline"
                  className="border-white/25 text-slate-200"
                >
                  {trip.bookingMode}
                </Badge>
              </div>

              <h1 className="editorial-heading text-3xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
                {title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
                {summary}
              </p>

              {/* Stat Chips */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-white/15 py-4 text-xs sm:grid-cols-4">
                <div>
                  <span className="block text-slate-300">
                    {messages.searchDuration}
                  </span>
                  <strong className="text-sm font-bold text-white sm:text-base">
                    {trip.durationDays} {messages.days}
                  </strong>
                </div>
                <div>
                  <span className="block text-slate-300">
                    {messages.maxAltitude}
                  </span>
                  <strong className="text-sm font-bold text-white sm:text-base">
                    {trip.maxAltitudeMeters
                      ? `${trip.maxAltitudeMeters.toLocaleString()}m`
                      : "N/A"}
                  </strong>
                </div>
                <div>
                  <span className="block text-slate-300">
                    {messages.bestSeasons}
                  </span>
                  <strong className="text-sm font-semibold text-white">
                    {trip.bestSeasons}
                  </strong>
                </div>
                <div>
                  <span className="block text-slate-300">
                    {isHe ? "נקודת יציאה" : "Starting Point"}
                  </span>
                  <strong className="text-sm font-semibold text-white">
                    {trip.startingPoint || "Kathmandu"}
                  </strong>
                </div>
              </div>
            </div>

            {/* Quick Action Card on Hero */}
            <div className="surface-glass-dark p-6 lg:col-span-4">
              <span className="text-xs font-medium text-slate-300">
                {messages.fromPrice}
              </span>
              <div className="mt-0.5 font-mono text-3xl font-black text-[var(--glacier-highlight)]">
                {formattedPrice}
              </div>
              <span className="mb-6 block text-xs text-slate-300">
                {messages.perPerson}
              </span>

              <div className="space-y-3">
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
                    ? `מקדמה של ${trip.depositPercent}% מאבטחת אישורי רשות. הנחות קבוצה של 5%–15% מחושבות אוטומטית.`
                    : `${trip.depositPercent}% deposit secures permits. Group discounts (5%–15%) calculate automatically.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Body */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            {/* Overview */}
            <section>
              <h2 className="text-foreground mb-4 text-2xl font-bold">
                {isHe ? "סקירת המסלול" : "Trek Overview"}
              </h2>
              <div className="text-foreground/80 space-y-4 text-sm leading-relaxed sm:text-base">
                <p>{description}</p>
              </div>
            </section>

            {/* Fixed Group Departures */}
            <section>
              <h2 className="text-foreground mb-4 flex items-center gap-2 text-2xl font-bold">
                <CalendarDays className="text-mountain-blue size-6" />
                <span>
                  {isHe ? "מועדי יציאה קבוצתית קרובים" : "Upcoming Group Departures"}
                </span>
              </h2>
              {trip.departures.length === 0 ? (
                <div className="border-border/80 bg-muted/30 rounded-2xl border p-6 text-sm">
                  <p className="text-foreground/75">
                    {isHe
                      ? "אין כרגע יציאות קבוצתיות מתוכננות למסלול זה. ניתן להזמין יציאה פרטית בתאריכים גמישים."
                      : "No scheduled group departures yet for this route. Arrange a private departure on your dates."}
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
                <div className="space-y-3">
                  {trip.departures.map((dep) => {
                    const seatsLeft = Math.max(
                      0,
                      dep.maxCapacity - dep.bookedSeats,
                    );
                    const isFull = dep.status === "FULL" || seatsLeft <= 0;
                    const depPrice = formatMoney(
                      createMoney(
                        dep.priceOverrideCents ?? trip.basePriceCents,
                        "USD",
                      ),
                      validLocale,
                    );

                    return (
                      <div
                        key={dep.id}
                        className="surface-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant={isFull ? "destructive" : "default"}>
                              {dep.status}
                            </Badge>
                            <span className="text-foreground text-sm font-bold">
                              {dateFmt.format(dep.startDate)} –{" "}
                              {dateFmt.format(dep.endDate)}
                            </span>
                          </div>
                          <p className="text-foreground/65 mt-1 text-xs">
                            {isFull
                              ? isHe
                                ? "אין מקומות פנויים ביציאה זו"
                                : "No seats remaining"
                              : isHe
                                ? `${seatsLeft} מקומות פנויים מתוך ${dep.maxCapacity}`
                                : `${seatsLeft} of ${dep.maxCapacity} seats available`}
                            {dep.notes ? ` • ${dep.notes}` : ""}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-end">
                            <span className="text-foreground block font-mono text-lg font-extrabold">
                              {depPrice}
                            </span>
                            <span className="text-foreground/55 text-[11px]">
                              {messages.perPerson}
                            </span>
                          </div>
                          {!isFull && (
                            <Link
                              href={`/${validLocale}/trip-builder?trip=${trip.slug}&departure=${dep.id}`}
                              className="bg-primary hover:bg-mountain-blue inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-colors"
                            >
                              <span>
                                {isHe ? "הצטרפו ליציאה" : "Join Departure"}
                              </span>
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

            {/* Day by Day Itinerary */}
            <section>
              <h2 className="text-foreground mb-6 text-2xl font-bold">
                {messages.itineraryHeading}
              </h2>

              <div className="space-y-4">
                {trip.itinerary.map((day) => {
                  const dayTitle = isHe ? day.titleHe : day.titleEn;
                  const dayDesc = isHe ? day.descriptionHe : day.descriptionEn;

                  return (
                    <div
                      key={day.dayNumber}
                      className="surface-card p-5 sm:p-6"
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 items-center justify-center rounded-lg bg-[var(--navy)] px-2.5 text-xs font-bold text-[var(--glacier-highlight)]">
                            {isHe ? `יום ${day.dayNumber}` : `Day ${day.dayNumber}`}
                          </span>
                          <h3 className="text-foreground text-base font-bold">
                            {dayTitle}
                          </h3>
                        </div>

                        {day.altitudeMeters && (
                          <Badge variant="outline" className="text-xs">
                            <Mountain className="size-3" />
                            <span>{day.altitudeMeters.toLocaleString()}m</span>
                          </Badge>
                        )}
                      </div>

                      <p className="text-foreground/75 mt-2 text-xs leading-relaxed sm:text-sm">
                        {dayDesc}
                      </p>

                      {(day.accommodation || day.meals) && (
                        <div className="border-border/50 text-foreground/60 mt-3 flex flex-wrap gap-4 border-t pt-3 text-xs">
                          {day.accommodation && (
                            <span>
                              <strong>{isHe ? "לינה:" : "Lodging:"}</strong>{" "}
                              {day.accommodation}
                            </span>
                          )}
                          {day.meals && (
                            <span>
                              <strong>{isHe ? "ארוחות:" : "Meals:"}</strong>{" "}
                              {day.meals}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="surface-card border-[var(--glacier)]/40 bg-[var(--glacier)]/[0.06] p-6">
                <h3 className="editorial-heading mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--navy)]">
                  <Check className="size-5 text-[var(--mountain-blue)]" />
                  <span>{messages.inclusionsHeading}</span>
                </h3>
                <ul className="text-foreground/80 space-y-2.5 text-xs sm:text-sm">
                  {inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card border-rose-500/20 bg-rose-500/[0.04] p-6">
                <h3 className="editorial-heading mb-4 flex items-center gap-2 text-lg font-semibold text-rose-950">
                  <XIcon className="size-5 text-rose-600" />
                  <span>{messages.exclusionsHeading}</span>
                </h3>
                <ul className="text-foreground/80 space-y-2.5 text-xs sm:text-sm">
                  {exclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rose-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-4">
            <div className="builder-summary-dark sticky top-24 space-y-6 p-6 sm:p-7">
              <div>
                <span className="block text-xs font-bold tracking-wide uppercase text-slate-300">
                  {isHe ? "מחיר בסיס רשמי" : "Authoritative Base Rate"}
                </span>
                <div className="mt-1 font-mono text-3xl font-black text-[var(--glacier-highlight)]">
                  {formattedPrice}
                </div>
                <span className="text-xs text-slate-300">
                  {messages.perPerson}
                </span>
              </div>

              <div className="space-y-2.5 border-t border-white/15 pt-4 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[var(--glacier)]" />
                  <span>
                    {isHe
                      ? "מדריכי הרים מורשים בנפאל"
                      : "Government Licensed Himalayan Guides"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-[var(--glacier)]" />
                  <span>
                    {isHe
                      ? "גמישות בהזזת תאריכים (עד 30 יום מראש)"
                      : "Flexible Date Changes (up to 30 days prior)"}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-1">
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
                  href={`/${validLocale}/policies`}
                  className="block text-center text-xs text-slate-300 underline hover:text-[var(--glacier-highlight)]"
                >
                  {isHe ? "תנאי הזמנה, ביטול ופרטיות" : "Booking, Cancellation & Privacy Policies"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
