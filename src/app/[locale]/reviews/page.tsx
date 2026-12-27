import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { ReviewsHubClient } from "@/features/content/components/reviews-hub-client";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getTrustPagesCopy(locale as Locale).reviews;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function ReviewsPage({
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
  const copy = trustCopy.reviews;
  const badges = trustCopy.badges;

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.subtitle}
        backgroundImage={photoUrl("hikersTrail", 1800)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navVerifiedReviews },
        ]}
        metaChips={[
          {
            label: `${badges.sample} / ${badges.illustrative}`,
            icon: <ShieldCheck className="size-3.5" aria-hidden="true" />,
          },
        ]}
        actions={
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-white/75">
              {copy.extTitle}
            </span>
            <div className="flex flex-wrap gap-2">
              {copy.extPlatforms.map((plat) => (
                <span key={plat} className="sd-chip sd-chip--glass text-xs">
                  <span>{plat}</span>
                  <span className="sd-placeholder">{badges.toSupply}</span>
                </span>
              ))}
            </div>
          </div>
        }
        rightSlot={
          <div className="sd-card--glass sd-card--pad w-full max-w-md space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.summaryTitle}</span>
              <Badge variant="navy">{copy.summaryBadge}</Badge>
            </div>

            <div className="flex items-end gap-4">
              <bdi
                dir="ltr"
                className="sd-display text-5xl font-bold leading-none text-white"
              >
                {copy.summaryBig}
              </bdi>
              <div className="space-y-1">
                <bdi
                  dir="ltr"
                  className="block text-sm tracking-widest text-[var(--ember-400)]"
                >
                  ★★★★★
                </bdi>
                <span className="block text-xs text-white/80">
                  {copy.summaryCount}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {copy.distRows.map((row) => (
                <div
                  key={row.stars}
                  className="grid grid-cols-12 items-center gap-2 text-xs"
                >
                  <bdi dir="ltr" className="sd-mono col-span-2 text-white/85">
                    {row.stars}
                  </bdi>
                  <div className="col-span-6 h-2 overflow-hidden rounded-full bg-white/15">
                    <span
                      className={`block h-full rounded-full ${
                        row.cool
                          ? "bg-[var(--glacier-400)]"
                          : "bg-[var(--ember-500)]"
                      }`}
                      style={{ width: `${row.pctWidth}%` }}
                    />
                  </div>
                  <bdi
                    dir="ltr"
                    className="sd-mono col-span-2 text-end text-white/90"
                  >
                    {row.count}
                  </bdi>
                  <bdi
                    dir="ltr"
                    className="sd-mono col-span-2 text-end text-white/60"
                  >
                    {row.pctText}
                  </bdi>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs">
              <span className="text-white/70">{copy.summaryBreakdown}</span>
              <a
                href="#honest-review"
                className="font-bold text-[var(--glacier-400)] hover:underline"
              >
                {copy.jump3Star}
              </a>
            </div>
          </div>
        }
      />

      <ReviewsHubClient
        locale={validLocale}
        copy={copy}
        badges={badges}
      />
    </main>
  );
}
