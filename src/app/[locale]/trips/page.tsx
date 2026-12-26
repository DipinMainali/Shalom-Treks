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
import { resolvePageSeoMetadata } from "@/server/db/repositories/seo-repository";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { parseTripDiscoveryParams } from "@/features/trips/trip-discovery";
import { getTripsCopy } from "@/features/trips/trips-copy";
import { TripsDiscoveryClient } from "@/features/trips/components/trips-discovery-client";
import {
  ArrowRight,
  Compass,
  Languages,
  ShieldCheck,
  Sliders,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const isHe = validLocale === "he";
  const { metadata } = await resolvePageSeoMetadata({
    routeKey: "trips",
    locale: validLocale,
    fallback: {
      title: isHe
        ? "כל הטרקים והטיולים — שלום טרקס"
        : "All Treks & Tours — Shalom Treks",
      description: isHe
        ? "חפשו, סננו והשוו מסלולי טרק מובילים בנפאל."
        : "Browse, filter, and compare curated lodge-to-lodge alpine journeys and custom treks across Nepal.",
      ogImageUrl: "/images/3d/himalayan-peak-diorama.png",
    },
  });
  return metadata;
}

export default async function TripsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const copy = getTripsCopy(validLocale);

  const rawSearch = await searchParams;
  const initialFilters = parseTripDiscoveryParams(rawSearch);

  const [trips, destinations, searchOptions, tripsSeo] = await Promise.all([
    getAllTrips(),
    getAllDestinations(),
    getTripSearchOptions(),
    resolvePageSeoMetadata({
      routeKey: "trips",
      locale: validLocale,
      fallback: {
        title: "All Treks & Tours — Shalom Treks",
        description:
          "Browse, filter, and compare curated lodge-to-lodge alpine journeys and custom treks across Nepal.",
        ogImageUrl: "/images/3d/himalayan-peak-diorama.png",
      },
    }),
  ]);

  return (
    <main className="w-full">
      <JsonLdScript data={tripsSeo.jsonLd} />
      <PageIntro
        compact
        eyebrow={messages.navTrips}
        title={messages.tripsHeading}
        description={messages.tripsSubheading}
        backgroundImage={photoUrl("everestFlags", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navTrips },
        ]}
        metaChips={[
          {
            label: copy.heroChips.curated,
            icon: <Compass className="size-3.5" aria-hidden="true" />,
          },
          {
            label: copy.heroChips.usdLocked,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
          {
            label: copy.heroChips.hebrewEnglish,
            icon: <Languages className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />

      <div className="pb-16 pt-2">
        <TripsDiscoveryClient
          locale={validLocale}
          trips={trips}
          destinations={destinations.map((d) => ({
            slug: d.slug,
            nameEn: d.nameEn,
            nameHe: d.nameHe,
          }))}
          categories={searchOptions.categories}
          difficulties={searchOptions.difficulties}
          initialFilters={initialFilters}
          copy={copy}
          cardMessages={{
            days: messages.days,
            fromPrice: messages.fromPrice,
            perPerson: messages.perPerson,
            viewDetails: messages.viewDetails,
            ctaCustomize: messages.ctaCustomize,
            maxAltitude: messages.maxAltitude,
          }}
        />
      </div>

      {/* Alternating Dark Custom & Readiness Band */}
      <section className="sec sec--dark">
        <div className="container-home">
          <div className="surface-glass-dark flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-center gap-5">
              <div className="hidden size-28 shrink-0 sm:block">
                <Image
                  src="/images/3d/expedition-compass.png"
                  alt=""
                  width={128}
                  height={128}
                  unoptimized
                  className="art-3d-float art-3d-cutout size-full"
                />
              </div>
              <div className="max-w-2xl">
                <span className="sec-eyebrow">{copy.readinessBand.eyebrow}</span>
                <h2 className="sec-title mt-2 text-2xl sm:text-3xl">
                  {copy.readinessBand.title}
                </h2>
                <p className="sec-sub mt-3 text-sm sm:text-base">
                  {copy.readinessBand.subtitle}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${validLocale}/trip-builder`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-6 text-xs font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
              >
                <Sliders className="size-4" aria-hidden="true" />
                <span>{copy.readinessBand.builderCta}</span>
              </Link>
              <Link
                href={`/${validLocale}/guides`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-xs font-bold text-white transition hover:border-[var(--glacier)] hover:bg-white/15"
              >
                <span>{copy.readinessBand.guidesCta}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${validLocale}/enquiry`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                <span>{copy.readinessBand.enquiryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
