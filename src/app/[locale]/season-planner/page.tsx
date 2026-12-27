import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, CloudSun } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { getAllTrips } from "@/server/db/repositories/trip-repository";
import { PageIntro } from "@/components/ui/page-intro";
import { photoUrl } from "@/features/home/home-images";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { CURATED_TREKS, type CuratedTrek } from "@/features/tools/data/curated-treks";
import { SeasonPlannerClient } from "@/features/tools/components/season-planner-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).seasonPlanner;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
  };
}

export default async function SeasonPlannerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.seasonPlanner;

  let mergedTreks: CuratedTrek[] = CURATED_TREKS;
  try {
    if (getCatalogDataSource() !== "unconfigured") {
      const dbTrips = await getAllTrips();
      if (dbTrips.length > 0) {
        const bySlug = new Map(dbTrips.map((t) => [t.slug, t]));
        mergedTreks = CURATED_TREKS.map((curated) => {
          const live = bySlug.get(curated.slug);
          if (!live) return curated;
          return {
            ...curated,
            titleEn: live.titleEn || curated.titleEn,
            titleHe: live.titleHe || curated.titleHe,
            durationDays: live.durationDays || curated.durationDays,
            maxAltitudeMeters:
              live.maxAltitudeMeters ?? curated.maxAltitudeMeters,
          };
        });
      }
    }
  } catch {
    mergedTreks = CURATED_TREKS;
  }

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        surface="dark"
        backgroundImage={photoUrl("annapurnaPeaks", 1600)}
        eyebrow={copy.eyebrow}
        title={`${copy.heroTitle} ${copy.heroTitleAccent}`}
        description={copy.heroDesc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navSeasonPlanner },
        ]}
        metaChips={[
          {
            label: copy.noSignupBadge,
            icon: <CloudSun className="size-3.5" aria-hidden="true" />,
          },
          {
            label: validLocale === "he" ? "פסח וסוכות" : "Passover & Sukkot",
            icon: <Calendar className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <SeasonPlannerClient
        locale={validLocale}
        copy={copy}
        treks={mergedTreks}
      />
    </main>
  );
}
