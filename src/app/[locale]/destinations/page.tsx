import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { resolvePageSeoMetadata } from "@/server/db/repositories/seo-repository";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { DestinationsExplorerClient } from "@/features/destinations/components/destinations-explorer-client";
import {
  ArrowRight,
  Mountain,
  Compass,
  Sliders,
  FileCheck2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const isHe = validLocale === "he";
  const { metadata } = await resolvePageSeoMetadata({
    routeKey: "destinations",
    locale: validLocale,
    fallback: {
      title: isHe
        ? "יעדים ואזורי טרק — שלום טרקס"
        : "Destinations & Regions — Shalom Treks",
      description: isHe
        ? "גלו את אזורי הטרקים המובילים בנפאל: אנאפורנה, אוורסט חומבו ולאנגטנג."
        : "Explore the premiere trekking regions of Nepal: Annapurna, Everest Khumbu, and Langtang.",
      ogImageUrl: "/himalayan-trekking-panorama.png",
    },
  });
  return metadata;
}

export default async function DestinationsPage({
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

  const [destinations, destSeo] = await Promise.all([
    getAllDestinations(),
    resolvePageSeoMetadata({
      routeKey: "destinations",
      locale: validLocale,
      fallback: {
        title: "Destinations & Regions — Shalom Treks",
        description:
          "Explore the premiere trekking regions of Nepal: Annapurna, Everest Khumbu, and Langtang.",
      },
    }),
  ]);

  return (
    <main className="w-full">
      <JsonLdScript data={destSeo.jsonLd} />
      <PageIntro
        compact
        eyebrow={messages.navDestinations}
        title={messages.destinationsHeading}
        description={messages.destinationsSubheading}
        backgroundImage={photoUrl("annapurnaFlags", 1600)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navDestinations },
        ]}
        metaChips={[
          {
            label: isHe ? "3 אזורי הימלאיה מרכזיים" : "3 Signature Corridors",
            icon: <Mountain className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "אישורי TIMS ושמורות" : "TIMS & Park Permits",
            icon: <FileCheck2 className="size-3.5" aria-hidden="true" />,
          },
          {
            label: isHe ? "מסלולים קבוצתיים ופרטיים" : "Group & Private",
            icon: <Compass className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />

      <DestinationsExplorerClient
        locale={validLocale}
        destinations={destinations.map((dest) => ({
          slug: dest.slug,
          nameEn: dest.nameEn,
          nameHe: dest.nameHe,
          descriptionEn: dest.descriptionEn,
          descriptionHe: dest.descriptionHe,
          heroImage: dest.heroImage,
          trips: dest.trips.map((t) => ({
            id: t.id,
            slug: t.slug,
            titleEn: t.titleEn,
            titleHe: t.titleHe,
            difficulty: t.difficulty,
            bestSeasons: t.bestSeasons,
          })),
        }))}
        labels={{
          availableRoutes: messages.destinationAvailableRoutes,
          exploreOne: messages.destinationExploreOne,
          exploreMany: messages.destinationExploreMany,
        }}
      />

      <section className="sec sec--dark">
        <div className="container-home">
          <div className="surface-glass-dark flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <span className="sec-eyebrow">
                {isHe ? "השוואת אזורים" : "Region Comparison"}
              </span>
              <h2 className="sec-title mt-2 text-2xl sm:text-3xl">
                {isHe
                  ? "איזה אזור מתאים לקצב ולעונה שלכם?"
                  : "Not sure which Himalayan corridor fits your season?"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${validLocale}/trips`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-6 text-xs font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
              >
                <Compass className="size-4" aria-hidden="true" />
                <span>{messages.ctaExplore}</span>
              </Link>
              <Link
                href={`/${validLocale}/guides`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-xs font-bold text-white transition hover:border-[var(--glacier)] hover:bg-white/15"
              >
                <span>{messages.navGuides}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${validLocale}/trip-builder`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                <Sliders className="size-3.5" aria-hidden="true" />
                <span>{messages.ctaCustomize}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
