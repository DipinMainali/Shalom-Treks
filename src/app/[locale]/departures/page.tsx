import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, ShieldCheck, Users } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { getUpcomingDepartures } from "@/server/db/repositories/departure-repository";
import { PageIntro } from "@/components/ui/page-intro";
import { photoUrl } from "@/features/home/home-images";
import { getToolsCopy } from "@/features/tools/tools-copy";
import {
  SAMPLE_DEPARTURES,
  type SampleDepartureRow,
} from "@/features/tools/data/curated-treks";
import { GroupDeparturesClient } from "@/features/tools/components/group-departures-client";

function mapDifficulty(raw: string): {
  en: string;
  he: string;
  level: 1 | 2 | 3 | 4 | 5;
} {
  const upper = raw.toUpperCase();
  if (upper === "EASY") return { en: "Easy", he: "קל", level: 1 };
  if (upper === "MODERATE") return { en: "Moderate", he: "בינוני", level: 2 };
  if (upper === "CHALLENGING") return { en: "Challenging", he: "מאתגר", level: 3 };
  if (upper === "DEMANDING" || upper === "STRENUOUS") {
    return { en: "Demanding", he: "תובעני", level: 4 };
  }
  if (upper === "EXPEDITION") return { en: "Expedition", he: "משלחת", level: 5 };
  return { en: raw, he: raw, level: 3 };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).departures;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
  };
}

export default async function DeparturesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.departures;

  let departuresList: SampleDepartureRow[] = SAMPLE_DEPARTURES;
  let hasLiveDepartures = false;

  try {
    if (getCatalogDataSource() !== "unconfigured") {
      const liveRows = await getUpcomingDepartures(16);
      if (liveRows.length > 0) {
        hasLiveDepartures = true;
        const mapped: SampleDepartureRow[] = liveRows.map((d) => {
          const start = d.startDate instanceof Date ? d.startDate : new Date(d.startDate);
          const monthIdx = start.getUTCMonth();
          const dayNum = String(start.getUTCDate()).padStart(2, "0");
          const dayShortEn = start.toLocaleDateString("en-US", {
            weekday: "short",
            timeZone: "UTC",
          });
          const dayShortHe = start.toLocaleDateString("he-IL", {
            weekday: "short",
            timeZone: "UTC",
          });
          const monthYearEn = start.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          });
          const monthYearHe = start.toLocaleDateString("he-IL", {
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          });
          const priceUsd = Math.round(
            (d.priceOverrideCents ?? d.trip.basePriceCents) / 100,
          );
          const isFull =
            d.status === "FULL" || d.bookedSeats >= d.maxCapacity;
          const isGuaranteed = !isFull && d.bookedSeats >= 4;

          const diff = mapDifficulty(d.trip.difficulty);

          return {
            id: d.id,
            trekSlug: d.trip.slug,
            regionEn: d.trip.destination.nameEn,
            regionHe: d.trip.destination.nameHe,
            titleEn: d.trip.titleEn,
            titleHe: d.trip.titleHe,
            dayShortEn,
            dayShortHe,
            dayNum,
            monthIndex: monthIdx,
            monthYearEn,
            monthYearHe,
            durationDays: d.trip.durationDays,
            maxAltitudeMeters: d.trip.maxAltitudeMeters ?? 4130,
            difficultyEn: diff.en,
            difficultyHe: diff.he,
            difficultyLevel: diff.level,
            style: "mixed",
            status: isFull ? "full" : isGuaranteed ? "guaranteed" : "needs-more",
            statusLabelEn: isFull
              ? "Full · waitlist"
              : isGuaranteed
                ? "Guaranteed"
                : "Open group",
            statusLabelHe: isFull
              ? "מלא · המתנה"
              : isGuaranteed
                ? "יציאה מובטחת"
                : "פתוח להרשמה",
            guideName: "Pemba S.",
            guideLangEn: "English / Hebrew support",
            guideLangHe: "אנגלית / תמיכה בעברית",
            guidePortrait: "pemba",
            mixTagsEn: [`${d.maxCapacity} max`, "Live departure"],
            mixTagsHe: [`עד ${d.maxCapacity}`, "יציאה מהמערכת"],
            bookedCount: d.bookedSeats,
            holdCount: 0,
            totalSeats: d.maxCapacity,
            priceUsd,
            roomShareOpen: true,
            isLiveRecord: true,
          };
        });
        departuresList = mapped;
      }
    }
  } catch {
    departuresList = SAMPLE_DEPARTURES;
    hasLiveDepartures = false;
  }

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        surface="dark"
        backgroundImage={photoUrl("hikersTrail", 1600)}
        eyebrow={copy.eyebrow}
        title={`${copy.heroTitle} ${copy.heroTitleAccent}`}
        description={copy.heroDesc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navGroupDepartures },
        ]}
        metaChips={[
          {
            label: `${copy.heroStats[0].val} ${copy.heroStats[0].lbl}`,
            icon: <Users className="size-3.5" aria-hidden="true" />,
          },
          {
            label: `${copy.heroStats[1].val} ${copy.heroStats[1].lbl}`,
            icon: <Calendar className="size-3.5" aria-hidden="true" />,
          },
          {
            label: `${copy.heroStats[2].val} ${copy.heroStats[2].lbl}`,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <GroupDeparturesClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
        departures={departuresList}
        hasLiveDepartures={hasLiveDepartures}
      />
    </main>
  );
}
