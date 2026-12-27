"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { GuidesContent } from "@/features/content/guides-content";
import { getTrustPagesCopy } from "@/features/content/trust-pages-copy";
import { GuidesDirectorySection } from "@/features/content/components/guides-directory-section";
import { TravelerTrustSidebarCard } from "@/components/ui/traveler-trust-sidebar-card";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  ArrowRight,
  Backpack,
  Check,
  FileCheck2,
  Filter,
  HeartPulse,
  HelpCircle,
  Info,
  MapPin,
  Moon,
  Mountain,
  Search,
  ShieldCheck,
  Sun,
  Users,
  Utensils,
} from "lucide-react";

type GuideTopic =
  | "all"
  | "regions"
  | "permits"
  | "altitude"
  | "packing"
  | "kosher"
  | "faq";

interface GuidesExplorerClientProps {
  locale: Locale;
  content: GuidesContent;
  cta: {
    title: string;
    desc: string;
    builderBtn: string;
    enquiryBtn: string;
  };
}

export function GuidesExplorerClient({
  locale,
  content,
  cta,
}: GuidesExplorerClientProps) {
  const isHe = locale === "he";
  const [topic, setTopic] = useState<GuideTopic>("all");
  const [query, setQuery] = useState("");
  const trustCopy = getTrustPagesCopy(locale);

  const q = query.trim().toLowerCase();

  const matches = (text: string) => !q || text.toLowerCase().includes(q);

  const visible = useMemo(() => {
    const show = (id: Exclude<GuideTopic, "all">) =>
      topic === "all" || topic === id;
    return {
      regions: show("regions"),
      permits: show("permits"),
      altitude: show("altitude"),
      packing: show("packing"),
      kosher: show("kosher"),
      faq: show("faq"),
    };
  }, [topic]);

  const topicButtons: Array<{ id: GuideTopic; label: string }> = [
    { id: "all", label: isHe ? "כל המדריכים" : "All Guides" },
    ...content.toc.map((item) => ({
      id: item.id as GuideTopic,
      label: item.label,
    })),
  ];

  const pillClass = (active: boolean) =>
    `inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
      active
        ? "bg-[var(--navy)] text-[var(--glacier-highlight)] shadow-sm"
        : "border border-[var(--border-color)] bg-[var(--cloud-white)] text-[var(--navy)]/85 hover:border-[var(--mountain-blue)] hover:bg-[var(--ice-blue)]/70"
    }`;

  const rc1 = content.kosher.israeliHub;

  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="discovery-grid">
        {/* Sticky Filter & Topic Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="surface-card space-y-5 p-5">
            <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3.5">
              <Filter
                className="size-4 text-[var(--mountain-blue)]"
                aria-hidden="true"
              />
              <h2 className="editorial-heading text-base font-bold text-[var(--navy)]">
                {isHe ? "נושאי הכנה" : "Guide Topics"}
              </h2>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-3">
              <Image
                src="/images/3d/trek-pack-gear.png"
                alt=""
                width={56}
                height={56}
                unoptimized
                className="art-3d-float art-3d-cutout--soft size-13 shrink-0"
              />
              <p className="text-xs font-medium leading-snug text-[var(--navy)]/80">
                {isHe
                  ? "סננו את כל המידע החשוב לפני העלייה לשביל."
                  : "Quickly filter essential trek prep."}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)] px-3 py-2 focus-within:border-[var(--glacier)] focus-within:bg-white">
              <Search
                className="size-3.5 shrink-0 text-[var(--secondary-text)]"
                aria-hidden="true"
              />
              <input
                id="guides-search"
                name="q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isHe
                    ? "חיפוש: TIMS, גובה, כשרות..."
                    : "Search TIMS, altitude, gear..."
                }
                className="w-full bg-transparent text-xs text-[var(--navy)] outline-none placeholder:text-[var(--secondary-text)]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {topicButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setTopic(btn.id)}
                  className={pillClass(topic === btn.id)}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="border-t border-[var(--border-color)] pt-3">
              <a
                href="#guides-directory"
                className="sd-btn sd-btn--outline sd-btn--sm sd-btn--block"
              >
                <Users className="size-3.5" aria-hidden="true" />
                <span>
                  {isHe ? "לרשימת המדריכים" : "Meet the Guides"}
                </span>
              </a>
            </div>
          </div>

          <TravelerTrustSidebarCard
            locale={locale}
            artSrc="/images/3d/ops-command-globe.png"
          />
        </aside>

        {/* Filtered Guide Content */}
        <div className="min-w-0 space-y-12">
          {visible.regions && (
            <section id="regions" className="space-y-5 scroll-mt-24">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="sec-eyebrow">{content.regions.eyebrow}</p>
                  <h2 className="sec-title">{content.regions.title}</h2>
                </div>
                <Image
                  src="/images/3d/himalayan-peak-island.png"
                  alt=""
                  width={76}
                  height={76}
                  unoptimized
                  className="art-3d-float art-3d-cutout--soft hidden size-16 shrink-0 sm:block"
                />
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {content.regions.items
                  .filter((r) =>
                    matches(`${r.name} ${r.character} ${r.bestFor}`),
                  )
                  .map((region) => (
                    <article
                      key={region.slug}
                      className="surface-card flex flex-col justify-between p-5"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                            <Mountain className="size-4" />
                          </span>
                          <Badge variant="outline">{region.seasons}</Badge>
                        </div>
                        <h3 className="editorial-heading text-lg font-bold text-[var(--navy)]">
                          {region.name}
                        </h3>
                        <p className="mt-1 text-xs font-bold text-[var(--mountain-blue)]">
                          {region.elevation}
                        </p>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--secondary-text)]">
                          {region.character}
                        </p>
                      </div>
                      <Link
                        href={`/${locale}/destinations/${region.slug}`}
                        className="sec-link mt-4 text-xs"
                      >
                        <span>
                          {isHe ? "למסלולי האזור" : "Explore routes"}
                        </span>
                        <ArrowRight className="size-3.5 rtl:rotate-180" />
                      </Link>
                    </article>
                  ))}
              </div>
            </section>
          )}

          {visible.permits && (
            <section id="permits" className="space-y-5 scroll-mt-24">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="sec-eyebrow">{content.permits.eyebrow}</p>
                  <h2 className="sec-title">{content.permits.title}</h2>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/${locale}/rules`}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    <span>
                      {isHe ? "מדריך חוקי נפאל" : "Full Rules Explainer"}
                    </span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </Link>
                  <Image
                    src="/images/3d/alpine-portal-pass.png"
                    alt=""
                    width={76}
                    height={76}
                    unoptimized
                    className="art-3d-float art-3d-cutout--soft hidden size-16 shrink-0 sm:block"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {content.permits.items
                  .filter((i) => matches(`${i.title} ${i.detail}`))
                  .map((item) => (
                    <div key={item.title} className="surface-card p-5">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--navy)] text-[var(--glacier-highlight)]">
                          <FileCheck2 className="size-4" />
                        </span>
                        <h3 className="text-sm font-bold text-[var(--navy)]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--secondary-text)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {visible.altitude && (
            <section id="altitude" className="space-y-5 scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="sec-eyebrow">{content.altitude.eyebrow}</p>
                  <h2 className="sec-title">{content.altitude.title}</h2>
                </div>
                <Link
                  href={`/${locale}/safety`}
                  className="sd-btn sd-btn--outline sd-btn--sm"
                >
                  <span>
                    {isHe ? "מרכז הבטיחות" : "Safety Center"}
                  </span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {content.altitude.pillars
                  .filter((p) => matches(`${p.title} ${p.text}`))
                  .map((pillar) => (
                    <div key={pillar.title} className="surface-card p-5">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                          <HeartPulse className="size-4" />
                        </span>
                        <h3 className="text-sm font-bold text-[var(--navy)]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--secondary-text)]">
                        {pillar.text}
                      </p>
                    </div>
                  ))}
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-[var(--mountain-blue)]/25 bg-[var(--ice-blue)]/65 p-4">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[var(--mountain-blue)]" />
                <p className="text-xs leading-relaxed text-[var(--primary-text)]">
                  <strong>{content.altitude.warningTitle}:</strong>{" "}
                  {content.altitude.warningText}
                </p>
              </div>
            </section>
          )}

          {visible.packing && (
            <section id="packing" className="space-y-5 scroll-mt-24">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="sec-eyebrow">{content.packing.eyebrow}</p>
                  <h2 className="sec-title">{content.packing.title}</h2>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/${locale}/packing-list`}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    <span>
                      {isHe
                        ? "רשימת ציוד אינטראקטיבית"
                        : "Interactive Packing List"}
                    </span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </Link>
                  <Image
                    src="/images/3d/trek-pack-gear.png"
                    alt=""
                    width={76}
                    height={76}
                    unoptimized
                    className="art-3d-float art-3d-cutout--soft hidden size-16 shrink-0 sm:block"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {content.packing.categories.map((cat) => (
                  <div key={cat.title} className="surface-card p-5">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--navy)] text-[var(--glacier-highlight)]">
                        <Backpack className="size-4" />
                      </span>
                      <h3 className="text-sm font-bold text-[var(--navy)]">
                        {cat.title}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-xs text-[var(--primary-text)]">
                      {cat.items
                        .filter((entry) => matches(`${cat.title} ${entry}`))
                        .map((entry) => (
                          <li key={entry} className="flex items-start gap-2">
                            <Check className="mt-0.5 size-3.5 shrink-0 text-[var(--mountain-blue)]" />
                            <span>{entry}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {visible.kosher && (
            <section id="kosher" className="space-y-8 scroll-mt-24">
              <div>
                <p className="sec-eyebrow">{content.kosher.eyebrow}</p>
                <h2 className="sec-title">{content.kosher.title}</h2>
                <p className="mt-1 text-sm text-[var(--ink-500)]">
                  {content.kosher.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {content.kosher.points
                  .filter((pt) => matches(`${pt.title} ${pt.text}`))
                  .map((point) => (
                    <div key={point.title} className="surface-card p-5">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--ice-blue)] text-[var(--mountain-blue)]">
                          <Utensils className="size-4" />
                        </span>
                        <h3 className="text-sm font-bold text-[var(--navy)]">
                          {point.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--secondary-text)]">
                        {point.text}
                      </p>
                    </div>
                  ))}
              </div>

              {/* R-C1 Woven Israeli Trekker Logistics */}
              <div className="space-y-6 rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8">
                <div className="space-y-2">
                  <span className="sd-eyebrow">{rc1.eyebrow}</span>
                  <h3 className="sd-h3 text-[var(--navy-900)]">
                    {rc1.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-700)]">
                    {rc1.subheadline}
                  </p>
                </div>

                {/* 4-Step Hebrew Pre-Trek Briefing Strip */}
                <div className="sd-card sd-card--pad grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {rc1.briefingStrip.map((step) => (
                    <div
                      key={step.stepCode}
                      className="space-y-1 border-b border-[var(--line)] pb-3 last:border-b-0 sm:border-b-0 sm:border-e sm:pe-3 sm:pb-0 sm:last:border-e-0"
                    >
                      <span className="sd-mono text-[11px] font-bold text-[var(--ember-600)]">
                        {step.stepCode}
                      </span>
                      <b className="block text-sm text-[var(--navy-900)]">
                        {step.title}
                      </b>
                      <span className="block text-xs text-[var(--ink-500)]">
                        {step.detail}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Kosher Honesty Callout + 3-Tier Framework */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-5">
                    <div className="sd-card sd-card--ember-tint sd-card--pad space-y-2">
                      <div className="flex items-center gap-2 text-[var(--ember-600)]">
                        <Info className="size-4 shrink-0" aria-hidden="true" />
                        <b className="text-sm">{rc1.honestyTitle}</b>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--ink-700)]">
                        {rc1.honestyText}
                      </p>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--line)]">
                      <Image
                        src="/israel-nepal-flag-panorama.png"
                        alt={
                          isHe
                            ? "שילוב תכנון מישראל לנפאל"
                            : "Israel and Nepal trekking logistics"
                        }
                        fill
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 lg:col-span-7">
                    {rc1.tiers.map((tier, idx) => (
                      <div key={tier.title} className="sd-card sd-card--pad space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <b className="text-sm font-bold text-[var(--navy-900)]">
                            {tier.title}
                          </b>
                          <Badge variant={idx === 2 ? "warn" : idx === 0 ? "ok" : "pend"}>
                            {tier.badge}
                          </Badge>
                        </div>
                        <p className="text-xs text-[var(--ink-500)]">
                          {tier.subtitle}
                        </p>
                        <ul className="grid grid-cols-1 gap-1.5 border-t border-dashed border-[var(--line)] pt-2 text-xs text-[var(--ink-700)] sm:grid-cols-2">
                          {tier.items.map((item) => (
                            <li key={item} className="flex items-start gap-1.5">
                              <Check className="mt-0.5 size-3 shrink-0 text-[var(--blue-600)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shabbat Pacing Timeline */}
                <div className="space-y-4">
                  <div>
                    <h4 className="sd-h4 text-[var(--navy-900)]">
                      {rc1.shabbatTitle}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)]">
                      {rc1.shabbatSubtitle}
                    </p>
                  </div>
                  <div className="sd-grid sd-g-3">
                    {rc1.shabbatDays.map((day) => (
                      <article
                        key={day.tag}
                        className={`rounded-2xl border p-5 ${
                          day.isRest
                            ? "border-transparent bg-[var(--navy-900)] text-white"
                            : "border-[var(--line)] bg-white text-[var(--ink-900)]"
                        }`}
                      >
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <Badge variant={day.isRest ? "glacier" : "ember"}>
                            {day.tag}
                          </Badge>
                          {day.isRest ? (
                            <Moon className="size-4 text-[var(--glacier-400)]" />
                          ) : (
                            <Sun className="size-4 text-[var(--ember-500)]" />
                          )}
                        </div>
                        <h5 className="text-sm font-bold">{day.title}</h5>
                        <p
                          className={`mt-1 text-xs leading-relaxed ${
                            day.isRest ? "text-white/75" : "text-[var(--ink-500)]"
                          }`}
                        >
                          {day.summary}
                        </p>
                        <div className="mt-3 space-y-2 border-t border-dashed border-current/15 pt-3">
                          {day.steps.map((st) => (
                            <div
                              key={st.time}
                              className="flex items-start gap-2.5 text-xs"
                            >
                              <bdi
                                dir="ltr"
                                className={`sd-mono shrink-0 font-bold ${
                                  day.isRest
                                    ? "text-[var(--glacier-400)]"
                                    : "text-[var(--blue-600)]"
                                }`}
                              >
                                {st.time}
                              </bdi>
                              <span>{st.text}</span>
                            </div>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-dashed border-[var(--stone-300)] bg-white p-4 text-xs text-[var(--ink-700)]">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
                    <span>{rc1.shabbatLimitsNote}</span>
                  </div>
                </div>

                {/* Chabad Factual Proximity */}
                <div className="space-y-4">
                  <div>
                    <h4 className="sd-h4 text-[var(--navy-900)]">
                      {rc1.chabadTitle}
                    </h4>
                    <p className="mt-1 text-xs text-[var(--ink-500)]">
                      {rc1.chabadSubtitle}
                    </p>
                  </div>
                  <div className="sd-sample-banner">
                    <span className="text-xs leading-relaxed">
                      {rc1.chabadDisclaimer}
                    </span>
                  </div>
                  <div className="sd-grid sd-g-2">
                    {rc1.chabadCards.map((card) => (
                      <article key={card.title} className="sd-card sd-card--pad space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--blue-600)]">
                            <MapPin className="size-3.5" aria-hidden="true" />
                            {card.area}
                          </span>
                          <Badge variant="pend">
                            {isHe ? "מידע מיקומי" : "Location note"}
                          </Badge>
                        </div>
                        <h5 className="text-sm font-bold text-[var(--navy-900)]">
                          {card.title}
                        </h5>
                        <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                          {card.summary}
                        </p>
                        <div className="space-y-1.5 border-t border-dashed border-[var(--line)] pt-2 text-xs">
                          {card.rows.map((r) => (
                            <div
                              key={r.label}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className="text-[var(--ink-500)]">
                                {r.label}
                              </span>
                              {r.isPlaceholder ? (
                                <span className="sd-placeholder">{r.value}</span>
                              ) : (
                                <span className="font-semibold text-[var(--navy-900)]">
                                  {r.value}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Post-Army Smart Budget Checklist */}
                <div className="space-y-3">
                  <div>
                    <h4 className="sd-h4 text-[var(--navy-900)]">
                      {rc1.postArmyTitle}
                    </h4>
                    <p className="mt-1 text-xs text-[var(--ink-500)]">
                      {rc1.postArmySubtitle}
                    </p>
                  </div>
                  <div className="sd-grid sd-g-2">
                    {rc1.postArmyCards.map((item) => (
                      <div key={item.title} className="sd-card sd-card--pad space-y-1.5">
                        <b className="text-sm text-[var(--navy-900)]">
                          {item.title}
                        </b>
                        <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {visible.faq && (
            <section id="faq" className="space-y-5 scroll-mt-24">
              <div>
                <p className="sec-eyebrow">{content.faq.eyebrow}</p>
                <h2 className="sec-title">{content.faq.title}</h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {content.faq.items
                  .filter((item) => matches(`${item.q} ${item.a}`))
                  .map((item) => (
                    <div key={item.q} className="surface-card p-5">
                      <div className="flex items-start gap-3">
                        <HelpCircle className="mt-0.5 size-4 shrink-0 text-[var(--mountain-blue)]" />
                        <div>
                          <h3 className="text-sm font-bold text-[var(--navy)]">
                            {item.q}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--secondary-text)]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {/* T3a Meet the Guides Directory */}
          <GuidesDirectorySection
            locale={locale}
            copy={trustCopy.guidesDir}
            badges={trustCopy.badges}
          />

          <div className="builder-summary-dark flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="editorial-heading text-2xl font-bold text-white sm:text-3xl">
                {cta.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-200/85">
                {cta.desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/trip-builder`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-6 text-sm font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
              >
                <span>{cta.builderBtn}</span>
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${locale}/enquiry`}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-bold text-white transition hover:border-[var(--glacier)] hover:bg-white/15"
              >
                {cta.enquiryBtn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
