"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { GuidesContent } from "@/features/content/guides-content";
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
  Mountain,
  Search,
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

  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="discovery-grid">
        {/* Sticky Filter & Topic Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="surface-card space-y-5 p-5">
            <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-3.5">
              <Filter className="size-4 text-[var(--mountain-blue)]" aria-hidden="true" />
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
              <Search className="size-3.5 shrink-0 text-[var(--secondary-text)]" aria-hidden="true" />
              <input
                id="guides-search"
                name="q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isHe ? "חיפוש: TIMS, גובה, כשרות..." : "Search TIMS, altitude, gear..."}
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
          </div>

          <TravelerTrustSidebarCard
            locale={locale}
            artSrc="/images/3d/ops-command-globe.png"
          />
        </aside>

        {/* Filtered Guide Content */}
        <div className="min-w-0 space-y-12">
          {visible.regions && (
            <section id="regions" className="space-y-5">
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
                  .filter((r) => matches(`${r.name} ${r.character} ${r.bestFor}`))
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
                        <span>{isHe ? "למסלולי האזור" : "Explore routes"}</span>
                        <ArrowRight className="size-3.5 rtl:rotate-180" />
                      </Link>
                    </article>
                  ))}
              </div>
            </section>
          )}

          {visible.permits && (
            <section id="permits" className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="sec-eyebrow">{content.permits.eyebrow}</p>
                  <h2 className="sec-title">{content.permits.title}</h2>
                </div>
                <Image
                  src="/images/3d/alpine-portal-pass.png"
                  alt=""
                  width={76}
                  height={76}
                  unoptimized
                  className="art-3d-float art-3d-cutout--soft hidden size-16 shrink-0 sm:block"
                />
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
            <section id="altitude" className="space-y-5">
              <div>
                <p className="sec-eyebrow">{content.altitude.eyebrow}</p>
                <h2 className="sec-title">{content.altitude.title}</h2>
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
            <section id="packing" className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="sec-eyebrow">{content.packing.eyebrow}</p>
                  <h2 className="sec-title">{content.packing.title}</h2>
                </div>
                <Image
                  src="/images/3d/trek-pack-gear.png"
                  alt=""
                  width={76}
                  height={76}
                  unoptimized
                  className="art-3d-float art-3d-cutout--soft hidden size-16 shrink-0 sm:block"
                />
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
            <section id="kosher" className="space-y-5">
              <div>
                <p className="sec-eyebrow">{content.kosher.eyebrow}</p>
                <h2 className="sec-title">{content.kosher.title}</h2>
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
            </section>
          )}

          {visible.faq && (
            <section id="faq" className="space-y-5">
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
