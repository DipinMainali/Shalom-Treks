import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { NepalRulesClient } from "@/features/content/components/nepal-rules-client";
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
  const copy = getTrustPagesCopy(locale as Locale).rules;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function NepalRulesPage({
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
  const copy = getTrustPagesCopy(validLocale).rules;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.subtitle}
        backgroundImage={photoUrl("nepalPrayerFlags", 1800)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navNepalRules },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <a href="#permits" className="sd-btn sd-btn--ember sd-btn--lg">
              <span>{copy.ctaPermits}</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href="#doc-checklist" className="sd-btn sd-btn--glass sd-btn--lg">
              {copy.ctaChecklist}
            </a>
          </div>
        }
        rightSlot={
          <div className="sd-card--glass sd-card--pad w-full max-w-md space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.summaryTitle}</span>
              <Badge variant="navy">{copy.summaryBadge}</Badge>
            </div>
            <div className="divide-y divide-white/10">
              {copy.summaryItems.map((item) => (
                <div key={item.num} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                  <bdi
                    dir="ltr"
                    className="sd-mono flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--glacier-500)]/20 text-xs font-bold text-[var(--glacier-400)]"
                  >
                    {item.num}
                  </bdi>
                  <div>
                    <b className="block text-xs font-bold text-white">
                      {item.title}
                    </b>
                    <span className="mt-0.5 block text-xs leading-relaxed text-white/75">
                      {item.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <NepalRulesClient locale={validLocale} copy={copy} />
    </main>
  );
}
