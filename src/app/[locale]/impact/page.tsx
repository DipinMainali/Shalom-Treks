import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { photoUrl } from "@/features/home/home-images";
import { PageIntro } from "@/components/ui/page-intro";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  ArrowRight,
  Backpack,
  Clock,
  DollarSign,
  Droplets,
  Mountain,
  ShieldCheck,
  Snowflake,
  Trash2,
  Utensils,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getTrustPagesCopy(locale as Locale).impact;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function ImpactPage({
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
  const copy = trustCopy.impact;
  const badges = trustCopy.badges;

  const standardIcon = (
    kind: "weight" | "wage" | "insurance" | "gear" | "dining",
  ) => {
    if (kind === "weight") return Backpack;
    if (kind === "wage") return DollarSign;
    if (kind === "insurance") return ShieldCheck;
    if (kind === "gear") return Snowflake;
    return Utensils;
  };

  const pledgeIcons = [Droplets, Trash2, Mountain, Clock];

  return (
    <main className="w-full bg-[var(--paper)]">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.subtitle}
        backgroundImage={photoUrl("mountainLandscape", 1800)}
        breadcrumbs={[
          { label: messages.navHome, href: `/${validLocale}` },
          { label: messages.navImpactPorters },
        ]}
        actions={
          <div className="flex flex-wrap gap-2">
            {copy.chips.map((ch) => (
              <span key={ch} className="sd-chip sd-chip--glass text-xs">
                {ch}
              </span>
            ))}
          </div>
        }
        rightSlot={
          <div className="sd-card--glass sd-card--pad w-full max-w-md space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.glanceTitle}</span>
              <Badge variant="navy">{copy.glanceBadge}</Badge>
            </div>
            <div className="divide-y divide-white/10">
              {copy.glanceRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <span className="text-white/75">{row.label}</span>
                  {row.kind === "mono" && (
                    <bdi dir="ltr" className="sd-mono font-bold text-[var(--glacier-400)]">
                      {row.value}
                    </bdi>
                  )}
                  {row.kind === "warn" && (
                    <Badge variant="warn">{row.value}</Badge>
                  )}
                  {row.kind === "proposed" && (
                    <span className="sd-proposed-flag">{row.value}</span>
                  )}
                  {row.kind === "placeholder" && (
                    <span className="sd-placeholder">{row.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* 5 Trailhead Porter Standards + Accountability Box */}
      <section className="sd-section">
        <div className="sd-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.standards.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.standards.title}
              </h2>
              <p className="sd-lead">{copy.standards.subtitle}</p>
            </div>
            <Badge variant="ok">{copy.standards.badge}</Badge>
          </div>

          <div className="sd-grid sd-g-3">
            {copy.standards.cards.map((card) => {
              const Icon = standardIcon(card.kind);
              const isWeight = card.kind === "weight";
              return (
                <article
                  key={card.num}
                  className="sd-card sd-card--pad flex flex-col gap-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`flex size-11 items-center justify-center rounded-xl ${
                        isWeight
                          ? "bg-[var(--ember-100)] text-[var(--ember-600)]"
                          : "bg-[var(--glacier-100)] text-[var(--blue-600)]"
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="sd-mono text-xs font-bold text-[var(--ink-400)]">
                      {card.num}
                    </span>
                  </div>

                  <h3 className="sd-h3 text-[var(--navy-900)]">{card.title}</h3>
                  <p className="text-xs leading-relaxed text-[var(--ink-500)] sm:text-sm">
                    {card.desc}
                  </p>

                  {card.kind === "weight" && (
                    <div className="mt-auto space-y-2 border-t border-dashed border-[var(--line)] pt-3">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[var(--ink-500)]">
                          {copy.standards.weightLegendOur}
                        </span>
                        <bdi dir="ltr" className="sd-mono text-[var(--blue-600)]">
                          {copy.standards.weightMax}
                        </bdi>
                      </div>
                      <div className="flex h-3 overflow-hidden rounded-full bg-[var(--ice-100)]">
                        <span className="w-[29%] bg-[var(--glacier-500)]" />
                        <span className="w-[29%] border-s-2 border-white bg-[var(--navy-900)]" />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[var(--ink-500)]">
                          {copy.standards.weightLegendBad}
                        </span>
                        <bdi dir="ltr" className="sd-mono text-[var(--ember-600)]">
                          {copy.standards.weightBadVal}
                        </bdi>
                      </div>
                      <div className="flex h-3 overflow-hidden rounded-full bg-[var(--ice-100)]">
                        <span className="w-[92%] bg-[var(--ember-500)]" />
                      </div>
                    </div>
                  )}

                  {card.kind === "wage" && (
                    <div className="mt-auto space-y-2 border-t border-dashed border-[var(--line)] pt-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--ink-500)]">
                          {copy.standards.wageLabel}
                        </span>
                        <span className="sd-placeholder">
                          {validLocale === "he"
                            ? "[NPR/day לאספקה]"
                            : "[NPR/day to supply]"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--ink-500)]">
                          {copy.standards.wageTransparencyLabel}
                        </span>
                        <span className="sd-mono font-bold text-[var(--blue-600)]">
                          {copy.standards.wageTransparencyVal}
                        </span>
                      </div>
                    </div>
                  )}

                  {card.kind === "insurance" && (
                    <div className="mt-auto space-y-2 border-t border-dashed border-[var(--line)] pt-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--ink-500)]">
                          {copy.standards.insPartnerLabel}
                        </span>
                        <span className="sd-placeholder">{badges.toSupply}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--ink-500)]">
                          {copy.standards.insPolicyLabel}
                        </span>
                        <span className="sd-placeholder">{badges.toSupply}</span>
                      </div>
                    </div>
                  )}

                  {card.badges && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {card.badges.map((b) => (
                        <Badge key={b} variant="ok">
                          {b}
                        </Badge>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}

            {/* 6th Accountability Box */}
            <aside className="sd-card sd-card--dark sd-card--pad flex flex-col gap-3.5 border-0 bg-[var(--navy-900)] text-white">
              <span className="sd-eyebrow">{copy.standards.auditEyebrow}</span>
              <h3 className="sd-h3 text-white">{copy.standards.auditTitle}</h3>
              <p className="text-xs leading-relaxed text-white/75 sm:text-sm">
                {copy.standards.auditDesc}
              </p>
              <div className="mt-auto space-y-2 border-t border-white/15 pt-3 text-xs">
                {copy.standards.auditRows.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-white/75">{r.label}</span>
                    {r.placeholder ? (
                      <span className="sd-placeholder">{r.value}</span>
                    ) : (
                      <span className="sd-mono font-bold text-[var(--glacier-400)]">
                        {r.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Illustrative Impact KPIs */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="sd-eyebrow">{copy.kpis.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.kpis.title}</h2>
            </div>
            <Badge variant="warn">{copy.kpis.badge}</Badge>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-[var(--ember-500)] bg-[var(--ember-100)] px-6 py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[var(--ember-600)]" />
              <div className="text-xs leading-relaxed text-[var(--navy-900)] sm:text-sm">
                <strong>{copy.kpis.bannerTitle}</strong>{" "}
                {copy.kpis.bannerText}
              </div>
            </div>
            <span className="sd-proposed-flag">{copy.kpis.bannerPlaceholder}</span>
          </div>

          <div className="sd-grid sd-g-4">
            {copy.kpis.cards.map((kpi) => (
              <div
                key={kpi.label}
                className="sd-card sd-card--pad flex flex-col gap-2 border-dashed border-[var(--glacier-500)]"
              >
                <span className="text-xs font-semibold text-[var(--ink-500)]">
                  {kpi.label}
                </span>
                <bdi
                  dir="ltr"
                  className="sd-mono text-3xl font-bold text-[var(--navy-900)]"
                >
                  {kpi.value}
                </bdi>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                  {kpi.tag === "illustrative" && (
                    <Badge variant="warn">{badges.illustrative}</Badge>
                  )}
                  {kpi.tag === "placeholder" && (
                    <span className="sd-placeholder">{kpi.sub}</span>
                  )}
                  {kpi.tag !== "placeholder" && (
                    <span className="text-xs text-[var(--ink-500)]">
                      {kpi.sub}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="sd-card sd-card--pad flex flex-wrap items-center justify-between gap-4">
            <div>
              <b className="block text-sm text-[var(--navy-900)]">
                {copy.kpis.scopeTitle}
              </b>
              <span className="text-xs text-[var(--ink-500)]">
                {copy.kpis.scopeText}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[var(--ink-500)]">
                {copy.kpis.scopeReviewerLabel}
              </span>
              <span className="sd-placeholder">
                {copy.kpis.scopeReviewerPlaceholder}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Leave No Trace & Plastic Reduction */}
      <section className="sd-section">
        <div className="sd-container space-y-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="sd-photo-card relative min-h-96 lg:col-span-5">
              <Image
                src={photoUrl("mountainRidgeHike", 1000)}
                alt={copy.lnt.photoAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="sd-photo-card__scrim" />
              <div className="sd-photo-card__body p-5">
                <div className="sd-card--glass space-y-1.5 rounded-2xl p-4">
                  <span className="sd-eyebrow">{copy.lnt.photoEyebrow}</span>
                  <b className="block text-base text-white">
                    {copy.lnt.photoTitle}
                  </b>
                  <span className="block text-xs text-white/75">
                    {copy.lnt.photoSub}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="space-y-2">
                <span className="sd-eyebrow">{copy.lnt.eyebrow}</span>
                <h2 className="sd-h2 text-[var(--navy-900)]">
                  {copy.lnt.title}
                </h2>
                <p className="sd-lead">{copy.lnt.subtitle}</p>
              </div>

              <div className="divide-y divide-dashed divide-[var(--line)]">
                {copy.lnt.pledges.map((pl, idx) => {
                  const Icon = pledgeIcons[idx % pledgeIcons.length];
                  return (
                    <div
                      key={pl.title}
                      className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0"
                    >
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                          idx === 3
                            ? "bg-[var(--ember-100)] text-[var(--ember-600)]"
                            : "bg-[var(--glacier-100)] text-[var(--blue-600)]"
                        }`}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <b className="block text-sm text-[var(--navy-900)]">
                          {pl.title}
                        </b>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)] sm:text-sm">
                          {pl.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="sd-grid sd-g-4">
            {copy.lnt.swaps.map((sw, idx) => (
              <div
                key={sw.step}
                className="rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4 space-y-1.5"
              >
                <span
                  className={`sd-mono text-[11px] font-bold ${
                    idx === 0
                      ? "text-[var(--ember-600)]"
                      : "text-[var(--blue-600)]"
                  }`}
                >
                  {sw.step}
                </span>
                <b className="block text-sm text-[var(--navy-900)]">
                  {sw.title}
                </b>
                <span className="block text-xs text-[var(--ink-500)]">
                  {sw.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposed Community Co-Funding Cards */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="sd-eyebrow">{copy.community.eyebrow}</span>
              <span className="sd-proposed-flag">{badges.proposed}</span>
            </div>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.community.title}
            </h2>
            <p className="sd-lead">{copy.community.subtitle}</p>
          </div>

          <div className="sd-grid sd-g-3">
            {copy.community.cards.map((card) => (
              <article
                key={card.code}
                className="sd-card sd-card--pad flex flex-col gap-3 border-2 border-dashed border-[#efb9cb]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="sd-proposed-flag">{badges.proposed}</span>
                  <span className="sd-mono text-xs text-[var(--ink-400)]">
                    {card.code}
                  </span>
                </div>
                <h3 className="sd-h4 text-[var(--navy-900)]">{card.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--ink-500)] sm:text-sm">
                  {card.desc}
                </p>
                <div className="mt-auto space-y-2 border-t border-dashed border-[var(--line)] pt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--ink-500)]">
                      {validLocale === "he" ? "שותף מקומי" : "Local partner"}
                    </span>
                    <span className="sd-placeholder">{card.partnerLabel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--ink-500)]">
                      {validLocale === "he" ? "סטטוס מימון" : "Funding status"}
                    </span>
                    <Badge variant="pend">{card.statusLabel}</Badge>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sister Transparency Links to T5 & T1 */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container space-y-8">
          <div className="max-w-xl space-y-2">
            <span className="sd-eyebrow">{copy.links.eyebrow}</span>
            <h2 className="sd-h2 text-white">{copy.links.title}</h2>
            <p className="sd-lead">{copy.links.subtitle}</p>
          </div>

          <div className="sd-grid sd-g-2">
            <article className="flex flex-col gap-4 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-9">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="ok">{copy.links.pricingBadge}</Badge>
                <span className="sd-mono text-xs text-white/60">
                  {copy.links.pricingMonoTag}
                </span>
              </div>
              <h3 className="sd-h3 text-white">{copy.links.pricingTitle}</h3>
              <p className="text-sm leading-relaxed text-white/75">
                {copy.links.pricingDesc}
              </p>
              <div className="flex items-center justify-between border-y border-white/15 py-3 text-xs">
                <span className="text-white/75">
                  {copy.links.pricingSampleLabel}
                </span>
                <bdi
                  dir="ltr"
                  className="sd-mono font-bold text-[var(--glacier-400)]"
                >
                  {copy.links.pricingSampleVal}
                </bdi>
              </div>
              <Link
                href={`/${validLocale}/honest-pricing`}
                className="sd-btn sd-btn--glacier mt-auto self-start"
              >
                <span>{copy.links.pricingCta}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </article>

            <article className="flex flex-col gap-4 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-9">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="warn">{copy.links.credBadge}</Badge>
                <span className="sd-mono text-xs text-white/60">
                  {copy.links.credMonoTag}
                </span>
              </div>
              <h3 className="sd-h3 text-white">{copy.links.credTitle}</h3>
              <p className="text-sm leading-relaxed text-white/75">
                {copy.links.credDesc}
              </p>
              <div className="flex flex-wrap gap-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  DoT: <span className="sd-placeholder">{badges.toSupply}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  PAN: <span className="sd-placeholder">{badges.toSupply}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  TAAN: <span className="sd-placeholder">{badges.toSupply}</span>
                </span>
              </div>
              <Link
                href={`/${validLocale}/about`}
                className="sd-btn sd-btn--glass mt-auto self-start"
              >
                <span>{copy.links.credCta}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
