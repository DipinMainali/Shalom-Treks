import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { HonestPricingClient } from "@/features/content/components/honest-pricing-client";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
import { ArrowDown } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getTrustPagesCopy(locale as Locale).honestPricing;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function HonestPricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const validLocale = locale as Locale;
  const messages = getMessages(validLocale);
  const trustCopy = getTrustPagesCopy(validLocale);
  const copy = trustCopy.honestPricing;
  const badges = trustCopy.badges;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.subtitle}
        backgroundImage={photoUrl("snowRidge", 1800)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navHonestPricing },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <a href="#breakdown" className="sd-btn sd-btn--ember sd-btn--lg">
              <span>{copy.heroCtaLedger}</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link
              href={`/${validLocale}/trip-builder`}
              className="sd-btn sd-btn--glass sd-btn--lg"
            >
              {copy.heroCtaBuilder}
            </Link>
          </div>
        }
        rightSlot={
          <div className="sd-card--glass sd-card--pad w-full max-w-md space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.heroCardTitle}</span>
              <Badge variant="navy">{copy.heroCardBadge}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {copy.heroMinis.map((mini) => (
                <div
                  key={mini.label}
                  className="rounded-xl border border-white/15 bg-white/5 p-3.5"
                >
                  <span className="block text-[11px] text-white/70">
                    {mini.label}
                  </span>
                  <bdi
                    dir="ltr"
                    className="sd-mono mt-1 block text-xl font-bold text-white"
                  >
                    {mini.value}
                  </bdi>
                  <span className="block text-[11px] text-white/65">
                    {mini.sub}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] leading-relaxed text-white/75">
              {copy.heroNote}
            </p>
          </div>
        }
      />

      <HonestPricingClient
        locale={validLocale}
        copy={copy}
        badges={badges}
      />
    </main>
  );
}
