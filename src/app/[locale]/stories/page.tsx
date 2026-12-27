import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOpen, Camera, ShieldCheck } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { photoUrl } from "@/features/home/home-images";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { StoriesJournalClient } from "@/features/tools/components/stories-journal-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).stories;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
  };
}

export default async function StoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.stories;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        surface="dark"
        backgroundImage={photoUrl("alpineLake", 1600)}
        eyebrow={copy.eyebrow}
        title={`${copy.heroTitle} ${copy.heroTitleAccent}`}
        description={copy.heroDesc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navStories },
        ]}
        metaChips={[
          {
            label: `\u2066${copy.stats[0].val}\u2069 ${copy.stats[0].lbl}`,
            icon: <Camera className="size-3.5" aria-hidden="true" />,
          },
          {
            label: `\u2066${copy.stats[2].val}\u2069 ${copy.stats[2].lbl}`,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
          {
            label: `\u2066${copy.stats[3].val}\u2069 ${copy.stats[3].lbl}`,
            icon: <BookOpen className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <StoriesJournalClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
      />
    </main>
  );
}
