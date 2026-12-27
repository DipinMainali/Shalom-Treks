import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Activity, Lock, Printer } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { photoUrl } from "@/features/home/home-images";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { ReadinessPlanClient } from "@/features/tools/components/readiness-plan-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).readiness;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
  };
}

export default async function ReadinessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.readiness;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        surface="dark"
        backgroundImage={photoUrl("mountainRidgeHike", 1400)}
        eyebrow={copy.eyebrow}
        title={`${copy.heroTitle} ${copy.heroTitleAccent}`}
        description={copy.heroDesc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navReadinessCheck },
        ]}
        metaChips={[
          {
            label: toolsCopy.common.noEmailNeeded,
            icon: <Lock className="size-3.5" aria-hidden="true" />,
          },
          {
            label: validLocale === "he" ? "תוכנית ל-8 שבועות" : "8-week plan",
            icon: <Activity className="size-3.5" aria-hidden="true" />,
          },
          {
            label: toolsCopy.common.printBtn,
            icon: <Printer className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <ReadinessPlanClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
      />
    </main>
  );
}
