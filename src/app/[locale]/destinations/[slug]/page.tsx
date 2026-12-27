import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import {
  getAllDestinations,
  getDestinationBySlug,
} from "@/server/db/repositories/destination-repository";
import {
  destinationImage,
  guidePortraitUrl,
  photoUrl,
} from "@/features/home/home-images";
import {
  getDestinationsCopy,
  type SeasonBarTone,
} from "@/features/destinations/destinations-copy";
import { TripCard } from "@/features/trips/components/trip-card";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
import {
  Sliders,
  ArrowRight,
  Compass,
  FileCheck2,
  MapPin,
  Mountain,
  ShieldCheck,
  Clock,
  Info,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  if (!process.env.DATABASE_URL) {
    return [];
  }
  try {
    const destinations = await getAllDestinations();
    return locales.flatMap((locale) =>
      destinations.map((d) => ({
        locale,
        slug: d.slug,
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
  const dest = await getDestinationBySlug(slug);
  if (!dest) return { title: "Region Not Found — Shalom Treks" };
  const isHe = locale === "he";
  return {
    title: `${isHe ? dest.nameHe : dest.nameEn} — Shalom Treks`,
    description: isHe ? dest.descriptionHe : dest.descriptionEn,
  };
}

function barToneClass(tone: SeasonBarTone): string {
  switch (tone) {
    case "peak":
      return "bg-[var(--glacier-500)] border-[var(--navy-900)]/10";
    case "good":
      return "bg-[var(--glacier-200)] border-[var(--glacier-500)]/40";
    case "fair":
      return "bg-[var(--ice-100)] border-[var(--blue-500)]/20";
    case "cold":
      return "bg-[var(--rhodo-100)] border-[var(--rhodo-500)]/30";
    case "avoid":
      return "bg-[var(--ember-100)] border-[var(--ember-500)]/35";
  }
}

export default async function DestinationDetailPage({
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
  const copy = getDestinationsCopy(validLocale);
  const isHe = validLocale === "he";

  const destination = await getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const name = isHe ? destination.nameHe : destination.nameEn;
  const desc = isHe ? destination.descriptionHe : destination.descriptionEn;
  const heroBg = destinationImage(destination.slug, destination.heroImage, 1600);

  const regionKey = (
    slug === "everest" || slug === "annapurna" || slug === "langtang"
      ? slug
      : "annapurna"
  ) as "everest" | "annapurna" | "langtang";
  const region = copy.detail.regions[regionKey];

  const coordCells = [
    {
      icon: MapPin,
      title: region.coordsLabel,
      sub: region.districtLabel,
      ltr: true,
    },
    {
      icon: Mountain,
      title: region.parkTitle,
      sub: region.parkSub,
    },
    {
      icon: Compass,
      title: region.hubTitle,
      sub: region.hubSub,
    },
    {
      icon: ShieldCheck,
      title: region.guideRuleTitle,
      sub: region.guideRuleSub,
    },
    {
      icon: Clock,
      title: region.durationRange,
      sub: region.durationSub,
      ltr: !isHe,
    },
  ];

  // SVG node coordinates for schematic corridor map
  const nodeCoords = region.mapStops.map((stop, idx) => {
    const count = region.mapStops.length;
    const x = Math.round(120 + (idx / Math.max(1, count - 1)) * 780);
    const y = Math.round(350 - (idx / Math.max(1, count - 1)) * 210 + (idx % 2 === 0 ? 18 : -16));
    return { ...stop, x, y };
  });

  const pathD =
    nodeCoords.length > 1
      ? `M ${nodeCoords[0].x} ${nodeCoords[0].y} ` +
        nodeCoords
          .slice(1)
          .map((n) => `L ${n.x} ${n.y}`)
          .join(" ")
      : "";

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        eyebrow={messages.navDestinations}
        title={name}
        description={desc}
        backgroundImage={heroBg}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          {
            label: messages.navDestinations,
            href: `/${validLocale}/destinations`,
          },
          { label: name },
        ]}
        metaChips={[
          {
            label: `${destination.trips.length} ${isHe ? "מסלולים" : "routes"}`,
            icon: <Compass className="size-3.5" aria-hidden="true" />,
          },
          {
            label: region.maxPointLabel,
            icon: <Mountain className="size-3.5" aria-hidden="true" />,
          },
          {
            label: region.coordsLabel,
            icon: <MapPin className="size-3.5" aria-hidden="true" />,
          },
        ]}
        rightSlot={
          <Link
            href={`/${validLocale}/trip-builder`}
            className="sd-btn sd-btn--ember"
          >
            <Sliders className="size-4" />
            <span>{messages.ctaCustomize}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" />
          </Link>
        }
      />

      {/* D8 5-Cell Coordinates Strip */}
      <div className="sd-container relative z-10 -mt-6 mb-10">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-lg md:grid-cols-3 lg:grid-cols-5">
          {coordCells.map(({ icon: Icon, title, sub, ltr }) => (
            <div
              key={title}
              className="flex items-center gap-3 border-b border-e border-[var(--line)] p-4 last:border-e-0 lg:border-b-0"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--glacier-100)] text-[var(--blue-600)]">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <b
                  className="sd-mono block truncate text-xs font-bold text-[var(--navy-900)] sm:text-sm"
                  dir={ltr ? "ltr" : undefined}
                >
                  {title}
                </b>
                <span className="block truncate text-[11px] text-[var(--ink-500)]">
                  {sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* D8 Schematic Regional Trail Map (Dark) */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head sd-section-head--flush">
              <span className="sd-eyebrow">{region.mapEyebrow}</span>
              <h2 className="sd-h2 text-white">{region.mapTitle}</h2>
            </div>
            <span className="sd-chip sd-chip--glass sd-chip--xs">
              {copy.detail.illustrativeMapTag}
            </span>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[var(--navy-950)] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/5 px-5 py-3">
              <Badge variant="glacier">{region.parkTitle}</Badge>
              <span className="sd-mono text-xs text-white/65" dir="ltr">
                {region.mapCaption}
              </span>
            </div>

            <div className="p-4 sm:p-6" dir="ltr">
              <svg
                viewBox="0 0 1020 430"
                className="block w-full"
                role="img"
                aria-label={region.mapTitle}
              >
                <defs>
                  <radialGradient id="sdRegGlow" cx="65%" cy="30%" r="60%">
                    <stop offset="0%" stopColor="#1c3352" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#070f1d" stopOpacity="1" />
                  </radialGradient>
                </defs>
                <rect width="1020" height="430" rx="16" fill="url(#sdRegGlow)" />

                {/* Contour lines */}
                <g fill="none" stroke="rgb(79 195 224 / 0.1)" strokeWidth="1.2">
                  <path d="M-20 370 Q 260 310 520 350 T 1040 310" />
                  <path d="M-20 270 Q 280 205 560 250 T 1040 210" />
                  <path d="M-20 170 Q 300 110 600 155 T 1040 120" />
                </g>

                {/* Trail path */}
                {pathD && (
                  <>
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#4fc3e0"
                      strokeOpacity="0.24"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#7fd6ec"
                      strokeWidth="4"
                      strokeDasharray="8 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                )}

                {/* Stops */}
                {nodeCoords.map((stop, idx) => {
                  const isEnd = idx === nodeCoords.length - 1;
                  return (
                    <g key={stop.name} transform={`translate(${stop.x}, ${stop.y})`}>
                      <circle
                        r={isEnd ? 11 : stop.highlight ? 9 : 7}
                        fill={
                          isEnd
                            ? "#e8603c"
                            : stop.highlight
                              ? "#4fc3e0"
                              : "#0b1628"
                        }
                        stroke="#ffffff"
                        strokeWidth="2.5"
                      />
                      <rect
                        x="-68"
                        y={idx % 2 === 0 ? 18 : -54}
                        width="136"
                        height="34"
                        rx="10"
                        fill={isEnd ? "#e8603c" : "rgb(11 22 40 / 0.92)"}
                        stroke={
                          isEnd
                            ? "#ffffff"
                            : stop.highlight
                              ? "#4fc3e0"
                              : "rgb(255 255 255 / 0.25)"
                        }
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y={idx % 2 === 0 ? 33 : -39}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="11.5"
                        fontWeight="700"
                      >
                        {stop.name}
                      </text>
                      <text
                        x="0"
                        y={idx % 2 === 0 ? 46 : -26}
                        textAnchor="middle"
                        fill={isEnd ? "#fde8e1" : "#7fd6ec"}
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {stop.elevation}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* D8 Permits & Flight/Road Honesty 2-Column Section */}
      <section className="sd-section">
        <div className="sd-container sd-grid sd-g-2">
          {/* Permits Card */}
          <article className="sd-card sd-card--pad-lg flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <span className="sd-eyebrow">{region.permitsEyebrow}</span>
              <h2 className="sd-h3 text-[var(--navy-900)]">
                {region.permitsTitle}
              </h2>

              <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--glacier-200)] bg-[var(--glacier-100)] p-3.5 text-xs leading-relaxed text-[var(--navy-900)]">
                <Info
                  className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]"
                  aria-hidden="true"
                />
                <span>{region.permitsBanner}</span>
              </div>

              <div className="space-y-3">
                {region.permits.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4"
                  >
                    <b className="block text-sm text-[var(--navy-900)]">
                      {p.title}
                    </b>
                    <p className="sd-xs sd-muted mt-1">{p.detail}</p>
                    <span className="sd-mono mt-2 inline-block text-[11px] font-bold text-[var(--blue-600)]">
                      {p.feeNote}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={`/${validLocale}/rules`}
              className="sd-btn sd-btn--outline sd-btn--sm self-start"
            >
              <FileCheck2 className="size-3.5" aria-hidden="true" />
              <span>
                {isHe ? "כללי הטרקים בנפאל" : "Full Nepal Trekking Rules"}
              </span>
            </Link>
          </article>

          {/* Flight / Road & Altitude Honesty Card */}
          <article className="sd-card sd-card--pad-lg flex flex-col justify-between gap-5 border-s-4 border-s-[var(--ember-500)]">
            <div className="space-y-4">
              <span className="sd-eyebrow sd-eyebrow--ember">
                {region.honestyEyebrow}
              </span>
              <h2 className="sd-h3 text-[var(--navy-900)]">
                {region.honestyTitle}
              </h2>

              <div className="divide-y divide-dashed divide-[var(--line)]">
                {region.honestySteps.map((st) => (
                  <div key={st.num} className="flex gap-3.5 py-3.5">
                    <span className="sd-mono grid size-7 shrink-0 place-items-center rounded-full bg-[var(--ember-100)] text-xs font-bold text-[var(--ember-600)]">
                      {st.num}
                    </span>
                    <div>
                      <b className="block text-sm text-[var(--navy-900)]">
                        {st.title}
                      </b>
                      <p className="sd-xs sd-muted mt-1">{st.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={`/${validLocale}/safety`}
              className="sd-btn sd-btn--navy sd-btn--sm self-start"
            >
              <span>{copy.detail.safetyCta}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>
          </article>
        </div>
      </section>

      {/* D8 Culture & Shabbat Stop Note (R-C1) */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container">
          <div className="sd-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[15rem] bg-[var(--navy-900)] lg:col-span-4">
                <Image
                  src={photoUrl("snowyMountains", 900)}
                  alt={region.shabbatTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 p-6 sm:p-8 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="sd-eyebrow">{region.shabbatEyebrow}</span>
                  <Badge variant="pend">R-C1</Badge>
                </div>
                <h2 className="sd-h3 text-[var(--navy-900)]">
                  {region.shabbatTitle}
                </h2>
                <p className="sd-small text-[var(--ink-700)]">
                  {region.shabbatBody}
                </p>
                <p className="sd-xs sd-muted">{region.shabbatNote}</p>
                <Link
                  href={`/${validLocale}/guides#kosher`}
                  className="sd-btn sd-btn--navy sd-btn--sm"
                >
                  <span>{copy.detail.shabbatCta}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Routes in this Region */}
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="sd-eyebrow">
              {messages.destinationAvailableRoutes}
            </span>
            <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
              {isHe
                ? `מסלולים מובילים באזור ${name}`
                : `Featured Routes in ${name}`}
            </h2>
          </div>
        </div>

        <div className="trip-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {destination.trips.map((trip) => {
            const tripWithMeta = {
              ...trip,
              destination: {
                slug: destination.slug,
                nameEn: destination.nameEn,
                nameHe: destination.nameHe,
              },
            };
            return (
              <TripCard
                key={trip.id}
                trip={tripWithMeta}
                locale={validLocale}
                messages={messages}
              />
            );
          })}
        </div>
      </div>

      {/* D8 12-Month Best-Season Bar Chart */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container">
          <div className="sd-card sd-card--pad-lg">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="sd-eyebrow">{messages.bestSeasons}</span>
                <h2 className="sd-h3 mt-2 text-[var(--navy-900)]">
                  {copy.detail.seasonHeading}
                </h2>
                <p className="sd-xs sd-muted mt-1">{copy.detail.seasonSub}</p>
              </div>
              <Link
                href={`/${validLocale}/season-planner`}
                className="sd-btn sd-btn--outline sd-btn--sm"
              >
                <span>{copy.detail.seasonPlannerCta}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>

            <div className="mt-6 overflow-x-auto pb-2">
              <div className="min-w-[34rem]">
                <div className="grid h-40 grid-cols-12 items-end gap-2 border-b border-[var(--line)] pb-2">
                  {region.months.map((m) => (
                    <div
                      key={m.label}
                      className="flex h-full flex-col items-center justify-end gap-1.5"
                    >
                      <span
                        className="sd-mono shrink-0 text-[10px] text-[var(--ink-500)]"
                        dir="ltr"
                      >
                        {m.temp}
                      </span>
                      <div className="flex w-full flex-1 items-end">
                        <div
                          className={`w-full rounded-t-lg border ${barToneClass(m.tone)}`}
                          style={{ height: `${m.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-12 gap-2 text-center">
                  {region.months.map((m) => (
                    <span
                      key={m.label}
                      className={`sd-mono text-[11px] uppercase ${
                        m.tone === "peak"
                          ? "font-bold text-[var(--navy-900)]"
                          : "text-[var(--ink-500)]"
                      }`}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-xs text-[var(--ink-700)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-3 rounded-xs bg-[var(--glacier-500)]" />
                {copy.detail.monthLegend.peak}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-3 rounded-xs bg-[var(--glacier-200)]" />
                {copy.detail.monthLegend.good}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-3 rounded-xs bg-[var(--rhodo-100)]" />
                {copy.detail.monthLegend.cold}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-3 rounded-xs bg-[var(--ember-100)]" />
                {copy.detail.monthLegend.avoid}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* D8 Regional Guide Cards (Illustrative / Placeholder) */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head sd-section-head--flush">
              <span className="sd-eyebrow">{copy.detail.guidesEyebrow}</span>
              <h2 className="sd-h2 text-white">{copy.detail.guidesHeading}</h2>
              <p className="sd-lead">{copy.detail.guidesSub}</p>
            </div>
            <Link
              href={`/${validLocale}/guides#directory`}
              className="sd-btn sd-btn--glacier sd-btn--sm"
            >
              {copy.detail.guidesCta}
            </Link>
          </div>

          <div className="sd-grid sd-g-3">
            {region.guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/${validLocale}/guides/${guide.slug}`}
                className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 transition hover:border-[var(--glacier-400)]"
              >
                <div className="relative h-56 bg-[var(--navy-900)]">
                  <Image
                    src={guidePortraitUrl(guide.portrait, 520)}
                    alt={guide.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                  <Badge variant="navy" className="absolute start-3 top-3">
                    {guide.specialty}
                  </Badge>
                </div>
                <div className="space-y-2 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <b className="sd-h4 text-white">{guide.name}</b>
                    <span className="sd-mono text-[11px] text-[var(--glacier-400)]">
                      {guide.languages}
                    </span>
                  </div>
                  <p className="text-sm italic text-white/80">
                    “{guide.quote}”
                  </p>
                  <div className="pt-2">
                    <span className="sd-placeholder">
                      {isHe ? "רישיון [להשלמה]" : "Licence [to supply]"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="sd-card--glass mt-6 flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-2.5 text-xs text-white/85">
              <span className="sd-dot sd-dot--live" aria-hidden="true" />
              <span>{copy.detail.guidesPlaceholderBanner}</span>
            </div>
            <span className="sd-proposed-flag">
              {copy.detail.guidesPlaceholderBadge}
            </span>
          </div>
        </div>
      </section>

      {/* Alternating Dark Readiness Strip */}
      <section className="sec sec--dark">
        <div className="container-home">
          <div className="surface-glass-dark flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <span className="sec-eyebrow">
                {isHe ? "הכנה למסלול" : "Corridor Readiness"}
              </span>
              <h2 className="sec-title mt-2 text-2xl sm:text-3xl">
                {isHe
                  ? `מתכננים יציאה לאזור ${name}?`
                  : `Preparing for ${name}?`}
              </h2>
              <p className="sec-sub mt-3 text-sm sm:text-base">
                {isHe
                  ? "בדקו את דרישות האישורים והתאקלמות הגובה, או שלחו לנו פנייה למסלול פרטי בתאריכים שלכם."
                  : "Review official trail permits and acclimatization guidance, or send a custom enquiry for tailored dates."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${validLocale}/guides#permits`}
                className="sd-btn sd-btn--glacier"
              >
                <FileCheck2 className="size-4" aria-hidden="true" />
                <span>
                  {isHe ? "מדריך אישורים ובטיחות" : "Permits & Safety Guide"}
                </span>
              </Link>
              <Link
                href={`/${validLocale}/enquiry`}
                className="sd-btn sd-btn--glass"
              >
                <span>{messages.navEnquiry}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
