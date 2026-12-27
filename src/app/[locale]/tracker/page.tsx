import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compass, ShieldCheck } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { LiveTrackerPreviewClient } from "@/features/tools/components/live-tracker-preview-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).tracker;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
    robots: { index: false, follow: false },
  };
}

export default async function TrackerPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.tracker;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        compact
        surface="dark"
        eyebrow={`${toolsCopy.common.proposedFlag} · ${copy.conceptTag}`}
        title={messages.navLiveTrackerPreview}
        description={copy.proposedBanner}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navMyTrip, href: `/${validLocale}/portal` },
          { label: messages.navLiveTrackerPreview },
        ]}
        metaChips={[
          {
            label: `${toolsCopy.common.proposedFlag} · ${toolsCopy.common.sampleBadge}`,
            icon: <Compass className="size-3.5" aria-hidden="true" />,
          },
          {
            label:
              validLocale === "he"
                ? "לא לשידור חירום פעיל"
                : "Not a live SOS signal",
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
        ]}
      />
      <LiveTrackerPreviewClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
      />
    </main>
  );
}
