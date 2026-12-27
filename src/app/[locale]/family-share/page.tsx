import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lock, ShieldCheck } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { TOOLS_COPY, getToolsCopy } from "@/features/tools/tools-copy";
import { FamilySharePreviewClient } from "@/features/tools/components/family-share-preview-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).familyShare;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
    robots: { index: false, follow: false },
  };
}

export default async function FamilySharePreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.familyShare;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        surface="paper"
        eyebrow={`${toolsCopy.common.proposedFlag} · ${copy.readOnlyLabel}`}
        title={messages.navFamilySharePreview}
        description={copy.proposedNotice}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navMyTrip, href: `/${validLocale}/portal` },
          { label: messages.navFamilySharePreview },
        ]}
        metaChips={[
          {
            label: toolsCopy.common.proposedFlag,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
          {
            label: copy.readOnlyLabel,
            icon: <Lock className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <FamilySharePreviewClient
        initialLocale={validLocale}
        copyByLocale={{
          en: TOOLS_COPY.en.familyShare,
          he: TOOLS_COPY.he.familyShare,
        }}
        commonByLocale={{
          en: TOOLS_COPY.en.common,
          he: TOOLS_COPY.he.common,
        }}
      />
    </main>
  );
}
