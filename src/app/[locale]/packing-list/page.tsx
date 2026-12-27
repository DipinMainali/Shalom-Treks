import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Backpack, Lock, ShieldCheck } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PageIntro } from "@/components/ui/page-intro";
import { getToolsCopy } from "@/features/tools/tools-copy";
import { PackingListClient } from "@/features/tools/components/packing-list-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale: Locale = isLocale(locale) ? locale : "en";
  const copy = getToolsCopy(validLocale).packingList;
  return {
    title: copy.seoTitle,
    description: copy.seoDesc,
  };
}

export default async function PackingListPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const toolsCopy = getToolsCopy(validLocale);
  const copy = toolsCopy.packingList;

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
          { label: messages.navPackingList },
        ]}
        metaChips={[
          {
            label: toolsCopy.common.noEmailNeeded,
            icon: <Lock className="size-3.5" aria-hidden="true" />,
          },
          {
            label: validLocale === "he" ? "מגבלת סבל: 10.0 ק״ג" : "Porter cap: 10.0 kg",
            icon: <Backpack className="size-3.5" aria-hidden="true" />,
          },
          {
            label:
              validLocale === "he"
                ? "אחסון חינם בקטמנדו"
                : "Free Thamel luggage storage",
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
        ]}
        rightSlot={
          <div className="hidden w-40 shrink-0 lg:block">
            <Image
              src="/images/3d/trek-pack-gear.png"
              alt=""
              width={160}
              height={160}
              unoptimized
              className="aspect-square w-full object-contain"
            />
          </div>
        }
      />
      <PackingListClient
        locale={validLocale}
        copy={copy}
        common={toolsCopy.common}
      />
    </main>
  );
}
