import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compass, Lock, Mountain } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { TrekQuizClient } from "@/features/tools/components/trek-quiz-client";
import {
  DEFAULT_QUIZ_ANSWERS,
  type QuizAltitudeChoice,
  type QuizAnswers,
  type QuizBudgetChoice,
  type QuizCultureChoice,
  type QuizDaysChoice,
  type QuizFitnessChoice,
  type QuizSeasonChoice,
  type QuizStayChoice,
} from "@/features/tools/data/curated-treks";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).findMyTrek;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
  };
}

function firstParam(val: string | string[] | undefined): string | undefined {
  if (Array.isArray(val)) return val[0];
  return val;
}

function pickValid<T extends string>(
  raw: string | undefined,
  allowed: readonly T[],
  fallback: T,
): T {
  if (raw && (allowed as readonly string[]).includes(raw)) {
    return raw as T;
  }
  return fallback;
}

export default async function FindMyTrekPage({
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
  const copy = toolsCopy.findMyTrek;
  const raw = await searchParams;

  const initialAnswers: QuizAnswers = {
    season: pickValid<QuizSeasonChoice>(
      firstParam(raw.season),
      ["oct-nov", "mar-may", "dec-feb", "flexible"],
      DEFAULT_QUIZ_ANSWERS.season,
    ),
    days: pickValid<QuizDaysChoice>(
      firstParam(raw.days),
      ["5-7", "8-10", "11-15", "16+"],
      DEFAULT_QUIZ_ANSWERS.days,
    ),
    altitude: pickValid<QuizAltitudeChoice>(
      firstParam(raw.altitude),
      ["under-3500", "up-to-4800", "5000-plus", "unsure"],
      DEFAULT_QUIZ_ANSWERS.altitude,
    ),
    fitness: pickValid<QuizFitnessChoice>(
      firstParam(raw.fitness),
      ["casual", "moderate", "active", "endurance"],
      DEFAULT_QUIZ_ANSWERS.fitness,
    ),
    stay: pickValid<QuizStayChoice>(
      firstParam(raw.stay),
      ["teahouse", "private", "comfort", "flexible"],
      DEFAULT_QUIZ_ANSWERS.stay,
    ),
    culture: pickValid<QuizCultureChoice>(
      firstParam(raw.culture),
      ["none", "kosher-veg", "shabbat-pace", "hebrew-full"],
      DEFAULT_QUIZ_ANSWERS.culture,
    ),
    budget: pickValid<QuizBudgetChoice>(
      firstParam(raw.budget),
      ["under-1000", "1000-1500", "1500-2200", "flexible"],
      DEFAULT_QUIZ_ANSWERS.budget,
    ),
  };

  const initialShowResults = firstParam(raw.view) === "results";

  return (
    <main className="w-full bg-[var(--snow)]">
      <PageIntro
        compact
        surface="paper"
        eyebrow={copy.eyebrow}
        title={`${copy.heroTitle} ${copy.heroTitleAccent}`}
        description={copy.heroDesc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navFindMyTrek },
        ]}
        metaChips={[
          {
            label: toolsCopy.common.noEmailNeeded,
            icon: <Lock className="size-3.5" aria-hidden="true" />,
          },
          {
            label: validLocale === "he" ? "התאמה לגובה" : "Altitude matched",
            icon: <Mountain className="size-3.5" aria-hidden="true" />,
          },
          {
            label: validLocale === "he" ? "כל המסלולים פתוחים" : "No hidden routes",
            icon: <Compass className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <TrekQuizClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
        initialAnswers={initialAnswers}
        initialShowResults={initialShowResults}
      />
    </main>
  );
}
