import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Award, Camera } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { PostTripMemoriesClient } from "@/features/tools/components/post-trip-memories-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).memories;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
    robots: { index: false, follow: false },
  };
}

export default async function MemoriesPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.memories;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        surface="dark"
        eyebrow={copy.heroBadge}
        title={messages.navMemoriesPreview}
        description={copy.heroDesc}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navMyTrip, href: `/${validLocale}/portal` },
          { label: messages.navMemoriesPreview },
        ]}
        metaChips={[
          {
            label: toolsCopy.common.sampleBadge,
            icon: <Camera className="size-3.5" aria-hidden="true" />,
          },
          {
            label: copy.printCertBtn,
            icon: <Award className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <PostTripMemoriesClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
      />
    </main>
  );
}
