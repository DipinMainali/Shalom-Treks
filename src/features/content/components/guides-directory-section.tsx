"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { TrustPagesCopy } from "@/features/content/trust-pages-copy";
import { SAMPLE_GUIDES, type SampleGuideProfile } from "@/features/content/data/sample-guides";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  ArrowRight,
  DollarSign,
  Info,
  ShieldCheck,
  Video,
} from "lucide-react";

type RegionFilter = "all" | "everest" | "annapurna" | "langtang" | "manaslu";
type LangFilter = "all" | "en" | "he" | "ne";
type ExpFilter = "all" | "female" | "5plus" | "10plus";
type CertFilter = "all" | "nma" | "wfr" | "rescue";
type SortBy = "exp" | "treks" | "alt";

interface GuidesDirectorySectionProps {
  locale: Locale;
  copy: TrustPagesCopy["guidesDir"];
  badges: TrustPagesCopy["badges"];
}

export function GuidesDirectorySection({
  locale,
  copy,
  badges,
}: GuidesDirectorySectionProps) {
  const isHe = locale === "he";
  const [region, setRegion] = useState<RegionFilter>("all");
  const [lang, setLang] = useState<LangFilter>("all");
  const [exp, setExp] = useState<ExpFilter>("all");
  const [cert, setCert] = useState<CertFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("exp");

  const filtered = useMemo(() => {
    const list = SAMPLE_GUIDES.filter((g) => {
      if (region !== "all" && !g.regions.includes(region)) return false;
      if (lang !== "all" && !g.languages.some((l) => l.code === lang)) return false;
      if (exp === "female" && !g.isFemaleGuide) return false;
      if (exp === "5plus" && g.yearsExp < 5) return false;
      if (exp === "10plus" && g.yearsExp < 10) return false;
      if (cert !== "all" && !g.certTags.includes(cert)) return false;
      return true;
    });

    return [...list].sort((a: SampleGuideProfile, b: SampleGuideProfile) => {
      if (sortBy === "treks") return b.treksLed - a.treksLed;
      if (sortBy === "alt") return b.maxAltMeters - a.maxAltMeters;
      return b.yearsExp - a.yearsExp;
    });
  }, [region, lang, exp, cert, sortBy]);

  const resetFilters = () => {
    setRegion("all");
    setLang("all");
    setExp("all");
    setCert("all");
    setSortBy("exp");
  };

  const chipCls = (active: boolean) =>
    `sd-chip cursor-pointer text-xs ${active ? "sd-chip--active" : "hover:border-[var(--navy-900)]"}`;

  const hireIcons = [ShieldCheck, Activity, DollarSign, Video];

  const regionOptions: Array<{ id: RegionFilter; label: string }> = [
    { id: "all", label: copy.allRegions },
    { id: "everest", label: isHe ? "אוורסט" : "Everest" },
    { id: "annapurna", label: isHe ? "אנאפורנה" : "Annapurna" },
    { id: "langtang", label: isHe ? "לנגטנג" : "Langtang" },
    { id: "manaslu", label: isHe ? "מנאסלו" : "Manaslu" },
  ];

  const langOptions: Array<{ id: LangFilter; label: string }> = [
    { id: "all", label: copy.allLangs },
    { id: "en", label: isHe ? "אנגלית" : "English" },
    { id: "he", label: isHe ? "עברית (עברית)" : "Hebrew (עברית)" },
    { id: "ne", label: isHe ? "נפאלית" : "Nepali" },
  ];

  const certOptions: Array<{ id: CertFilter; label: string }> = [
    { id: "all", label: copy.allCerts },
    { id: "nma", label: isHe ? "רישיון NMA" : "NMA Licensed" },
    { id: "wfr", label: "WFR" },
    { id: "rescue", label: isHe ? "חילוץ בגובה" : "High-Altitude Rescue" },
  ];

  return (
    <div id="guides-directory" className="space-y-14 scroll-mt-24">
      {/* T3a Hero Header + Mosaic */}
      <section className="sd-card sd-card--pad-lg bg-[var(--paper)]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="sd-eyebrow">{copy.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.title}</h2>
            <p className="sd-lead">{copy.subtitle}</p>
            <div className="grid grid-cols-2 gap-4 border-t border-[var(--stone-200)] pt-5 sm:grid-cols-4">
              {copy.stats.map((st) => (
                <div key={st.label}>
                  <b className="sd-display block text-2xl text-[var(--navy-900)]">
                    <bdi dir="ltr">{st.value}</bdi>
                  </b>
                  <span className="mt-1 block text-xs text-[var(--ink-500)]">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="sd-xs sd-muted">{copy.statsNote}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <div className="sd-photo-card aspect-[4/5] row-span-2">
              <Image
                src={guidePortraitUrl("pemba", 700)}
                alt={copy.heroAltPemba}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover object-top"
              />
              <div className="sd-photo-card__scrim" />
              <div className="sd-photo-card__body p-3">
                <span className="sd-chip sd-chip--glass text-[11px]">
                  {isHe ? "פמבה ס. · אוורסט · להמחשה" : "Pemba S. · Everest · Illustrative"}
                </span>
              </div>
            </div>
            <div className="sd-photo-card aspect-[4/3]">
              <Image
                src={guidePortraitUrl("sita", 600)}
                alt={copy.heroAltSita}
                fill
                sizes="(max-width: 1024px) 50vw, 18vw"
                className="object-cover object-top"
              />
              <div className="sd-photo-card__scrim" />
              <div className="sd-photo-card__body p-3">
                <span className="sd-chip sd-chip--glass text-[11px]">
                  {isHe ? "סיטה ג. · אנאפורנה" : "Sita G. · Annapurna"}
                </span>
              </div>
            </div>
            <div className="sd-photo-card aspect-[4/3]">
              <Image
                src={photoUrl("mountainRidgeHike", 600)}
                alt={copy.heroAltTrail}
                fill
                sizes="(max-width: 1024px) 50vw, 18vw"
                className="object-cover"
              />
              <div className="sd-photo-card__scrim" />
              <div className="sd-photo-card__body p-3">
                <span className="sd-chip sd-chip--glass text-[11px]">
                  {isHe ? "חומבו · אנאפורנה · לנגטנג" : "Khumbu · Annapurna · Langtang"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mandatory Illustrative Disclaimer */}
      <div className="sd-sample-banner">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-5 shrink-0 text-[var(--blue-600)]" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-[var(--navy-900)] sm:text-sm">
            {copy.disclaimerText}
          </p>
        </div>
        <span className="sd-proposed-flag shrink-0">{copy.disclaimerBadge}</span>
      </div>

      {/* Interactive Filter Bar */}
      <div className="sd-card sd-card--pad space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="sd-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
              {copy.filterRegion}
            </span>
            {regionOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRegion(opt.id)}
                className={chipCls(region === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="sd-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
              {copy.filterLang}
            </span>
            {langOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={chipCls(lang === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="sd-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
              {copy.filterExp}
            </span>
            <button
              type="button"
              onClick={() => setExp("all")}
              className={chipCls(exp === "all")}
            >
              {copy.expAll}
            </button>
            <button
              type="button"
              onClick={() => setExp("female")}
              className={chipCls(exp === "female")}
            >
              <span>{copy.expFemale}</span>
              <span className="sd-proposed-flag text-[9px]">
                {badges.proposed}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setExp("5plus")}
              className={chipCls(exp === "5plus")}
            >
              {copy.exp5Plus}
            </button>
            <button
              type="button"
              onClick={() => setExp("10plus")}
              className={chipCls(exp === "10plus")}
            >
              {copy.exp10Plus}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="sd-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
              {copy.filterCert}
            </span>
            {certOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCert(opt.id)}
                className={chipCls(cert === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-3 text-xs text-[var(--ink-500)]">
          <span>
            {copy.showingTemplate
              .replace("{shown}", String(filtered.length))
              .replace("{total}", String(SAMPLE_GUIDES.length))}
          </span>
          <label className="flex items-center gap-2">
            <span>{copy.sortLabel}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="rounded-full border border-[var(--stone-300)] bg-white px-3 py-1 text-xs font-semibold text-[var(--navy-900)]"
            >
              {copy.sortOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* 6 Illustrative Guide Cards */}
      {filtered.length === 0 ? (
        <div className="sd-card sd-card--pad-lg flex flex-col items-center gap-3 text-center">
          <h3 className="sd-h4 text-[var(--navy-900)]">{copy.emptyTitle}</h3>
          <p className="max-w-md text-xs leading-relaxed text-[var(--ink-500)] sm:text-sm">
            {copy.emptyDesc}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="sd-btn sd-btn--outline sd-btn--sm"
          >
            {copy.resetBtn}
          </button>
        </div>
      ) : (
      <div className="sd-grid sd-g-3">
        {filtered.map((guide) => {
          const name = isHe ? guide.nameHe : guide.nameEn;
          const regionsLabel = isHe ? guide.regionsLabelHe : guide.regionsLabelEn;
          const roleBadge = isHe ? guide.roleBadgeHe : guide.roleBadgeEn;
          const bio = isHe ? guide.shortBioHe : guide.shortBioEn;
          const certs = isHe ? guide.certLabelsHe : guide.certLabelsEn;

          return (
            <article
              key={guide.slug}
              className="sd-card flex flex-col overflow-hidden"
            >
              <div className="relative h-64 bg-[var(--ice-100)]">
                <Image
                  src={guidePortraitUrl(guide.portraitKey, 700)}
                  alt={`${name} — ${badges.illustrative}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top"
                />
                <div className="sd-photo-card__scrim" />
                <div className="sd-photo-card__top">
                  <Badge variant="verified">
                    ★ <bdi dir="ltr">{guide.ratingSample}</bdi> ·{" "}
                    <bdi dir="ltr">{guide.reviewsCountSample}</bdi>
                  </Badge>
                  <Badge variant={guide.isFemaleGuide ? "rhodo" : "navy"}>
                    {roleBadge}
                  </Badge>
                </div>
                <div className="sd-photo-card__body p-4">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <h3 className="sd-h3 text-white">{name}</h3>
                      <p className="text-xs text-white/85">{regionsLabel}</p>
                    </div>
                    <span className="sd-sample-tag text-[10px]">
                      {badges.illustrative}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="grid grid-cols-3 gap-2 rounded-xl border border-[var(--line)] bg-[var(--snow)] p-2.5 text-center">
                  <div>
                    <b className="sd-mono block text-sm font-bold text-[var(--navy-900)]">
                      <bdi dir="ltr">{guide.yearsExp}</bdi> {copy.yearsShort}
                    </b>
                    <span className="text-[11px] text-[var(--ink-500)]">
                      {copy.expLabel}
                    </span>
                  </div>
                  <div>
                    <b className="sd-mono block text-sm font-bold text-[var(--navy-900)]">
                      <bdi dir="ltr">{guide.treksLed}</bdi>
                    </b>
                    <span className="text-[11px] text-[var(--ink-500)]">
                      {copy.treksLedLabel}
                    </span>
                  </div>
                  <div>
                    <b className="sd-mono block text-sm font-bold text-[var(--navy-900)]">
                      <bdi dir="ltr">{guide.maxAltMeters.toLocaleString()} m</bdi>
                    </b>
                    <span className="text-[11px] text-[var(--ink-500)]">
                      {copy.maxAltLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {guide.languages.map((l) => (
                    <span
                      key={l.code}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        l.isHebrew
                          ? "border-[var(--ok-bd)] bg-[var(--glacier-100)] text-[var(--blue-600)]"
                          : "border-[var(--stone-200)] bg-[var(--paper)] text-[var(--ink-700)]"
                      }`}
                    >
                      {isHe ? l.labelHe : l.labelEn}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {certs.map((c, idx) => (
                    <Badge key={c} variant={idx === 0 ? "ok" : "pend"}>
                      {c}
                    </Badge>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {bio}
                </p>

                <div className="flex items-center justify-between border-t border-dashed border-[var(--line)] pt-2.5 text-xs text-[var(--ink-500)]">
                  <span>{copy.licenceIdLabel}</span>
                  <span className="sd-placeholder">{badges.toSupply}</span>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href={`/${locale}/guides/${guide.slug}`}
                    className="sd-btn sd-btn--navy sd-btn--sm"
                  >
                    {copy.viewProfileBtn}
                  </Link>
                  <Link
                    href={`/${locale}/contact`}
                    className="sd-btn sd-btn--outline sd-btn--sm"
                  >
                    <Video className="size-3.5" aria-hidden="true" />
                    <span>{copy.callBtn}</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      )}

      {/* How We Hire, Train & Retain (Dark Band) */}
      <section className="sd-section sd-section--dark rounded-3xl px-6 sm:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl space-y-2">
            <span className="sd-eyebrow">{copy.hireEyebrow}</span>
            <h2 className="sd-h2 text-white">{copy.hireTitle}</h2>
            <p className="sd-lead">{copy.hireSub}</p>
          </div>
          <Badge variant="navy">{copy.hireBadge}</Badge>
        </div>

        <div className="sd-grid sd-g-4">
          {copy.hireSteps.map((st, idx) => {
            const Icon = hireIcons[idx % hireIcons.length];
            return (
              <div key={st.step} className="sd-card--dark sd-card--pad space-y-3 rounded-2xl border border-white/15">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--glacier-500)]/15 text-[var(--glacier-400)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="sd-mono text-xs font-bold text-[var(--ember-400)]">
                    {st.step}
                  </span>
                </div>
                <h3 className="sd-h4 text-white">{st.title}</h3>
                <p className="text-xs leading-relaxed text-white/75">
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Porter Welfare & Impact Banner (C4) */}
      <div className="sd-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-64 lg:col-span-5">
            <Image
              src={photoUrl("hikersTrail", 1000)}
              alt={copy.impactBannerAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 p-7 sm:p-10 lg:col-span-7">
            <span className="sd-eyebrow">{copy.impactEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.impactTitle}</h2>
            <p className="sd-lead">{copy.impactDesc}</p>
            <div className="flex flex-wrap gap-2">
              {copy.impactChips.map((chip) => (
                <span key={chip} className="sd-chip text-xs">
                  {chip}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={`/${locale}/impact`} className="sd-btn sd-btn--navy">
                <span>{copy.impactCta}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/honest-pricing`}
                className="sd-btn sd-btn--outline"
              >
                {copy.impactPricingCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
