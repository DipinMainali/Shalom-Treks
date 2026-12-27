import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { SafetyCenterClient } from "@/features/content/components/safety-center-client";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ShieldCheck } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getTrustPagesCopy(locale as Locale).safety;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function SafetyPage({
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
  const copy = trustCopy.safety;
  const badges = trustCopy.badges;
  const isHe = validLocale === "he";

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.subtitle}
        backgroundImage={photoUrl("snowPeaksDramatic", 1800)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navSafetyCenter },
        ]}
        metaChips={[
          {
            label: `${copy.chipText} · ${badges.toSupply}`,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <a href="#ams-ladder" className="sd-btn sd-btn--glacier sd-btn--lg">
              <span>{isHe ? "לסולם מחלת הגבהים" : "Read the AMS ladder"}</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href="#insurance" className="sd-btn sd-btn--glass sd-btn--lg">
              {isHe ? "בדיקת ביטוח חילוץ" : "Verify your insurance"}
            </a>
          </div>
        }
        rightSlot={
          <div className="sd-card--glass sd-card--pad w-full max-w-md space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.rulesTitle}</span>
              <Badge variant="navy">{copy.rulesBadge}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {copy.rulesStats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-xl border border-white/15 bg-white/5 p-3.5"
                >
                  <bdi
                    dir="ltr"
                    className="sd-mono block text-xl font-bold text-[var(--glacier-400)]"
                  >
                    {st.value}
                  </bdi>
                  <span className="mt-1 block text-xs leading-snug text-white/75">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs text-white/75">
              <span>{copy.dutyLineLabel}</span>
              <span className="sd-placeholder">{badges.toSupply}</span>
            </div>
          </div>
        }
      />

      <SafetyCenterClient
        locale={validLocale}
        copy={copy}
        badges={badges}
      />
    </main>
  );
}
