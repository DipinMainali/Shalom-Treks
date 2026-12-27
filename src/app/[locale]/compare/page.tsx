import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layers, ShieldCheck } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { getAllTrips } from "@/server/db/repositories/trip-repository";
import { PageIntro } from "@/components/ui/page-intro";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { CURATED_TREKS, type CuratedTrek } from "@/features/tools/data/curated-treks";
import { CompareTreksClient } from "@/features/tools/components/compare-treks-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).compare;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
  };
}

export default async function ComparePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.compare;
  const raw = await searchParams;

  const slugsParam = Array.isArray(raw.slugs) ? raw.slugs[0] : raw.slugs;
  const initialSlugs = slugsParam
    ? slugsParam
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  // Safely merge live catalog numbers if configured; fail open to static CURATED_TREKS
  let mergedTreks: CuratedTrek[] = CURATED_TREKS;
  try {
    if (getCatalogDataSource() !== "unconfigured") {
      const dbTrips = await getAllTrips();
      if (dbTrips.length > 0) {
        const bySlug = new Map(dbTrips.map((t) => [t.slug, t]));
        mergedTreks = CURATED_TREKS.map((curated) => {
          const live = bySlug.get(curated.slug);
          if (!live) return curated;
          const livePrice = Math.round(live.basePriceCents / 100);
          return {
            ...curated,
            titleEn: live.titleEn || curated.titleEn,
            titleHe: live.titleHe || curated.titleHe,
            durationDays: live.durationDays || curated.durationDays,
            maxAltitudeMeters:
              live.maxAltitudeMeters ?? curated.maxAltitudeMeters,
            priceUsd: livePrice > 0 ? livePrice : curated.priceUsd,
            depositUsd:
              livePrice > 0
                ? Math.round(livePrice * 0.2)
                : curated.depositUsd,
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
        surface="stone"
        eyebrow={copy.eyebrow}
        title={`${copy.heroTitle} ${copy.heroTitleAccent}`}
        description={copy.heroDesc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navCompareTreks },
        ]}
        metaChips={[
          {
            label: validLocale === "he" ? "עד 3 מסלולים" : "Up to 3 treks",
            icon: <Layers className="size-3.5" aria-hidden="true" />,
          },
          {
            label: copy.licensedNote,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <CompareTreksClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
        treks={mergedTreks}
        initialSlugs={initialSlugs}
      />
    </main>
  );
}
