"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Mountain, Printer, Star } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { photoUrl, type PhotoKey } from "@/features/home/home-images";
import type { ToolsCopy } from "@/features/tools/tools-copy";
import {
  CURATED_TREKS,
  formatLocalizedCurrencyUsd,
  getTrekImageUrl,
} from "@/features/tools/data/curated-treks";

type GalleryFilter = "all" | "summit" | "group" | "teahouses";

const MEMORY_PHOTOS: Array<{
  id: string;
  cat: Exclude<GalleryFilter, "all">;
  titleEn: string;
  titleHe: string;
  metaEn: string;
  metaHe: string;
  key: PhotoKey;
}> = [
  {
    id: "m1",
    cat: "summit",
    titleEn: "First light above Kala Patthar",
    titleHe: "אור ראשון מעל קאלה פאתאר",
    metaEn: "05:54 NPT · 5,644 m",
    metaHe: "05:54 NPT · 5,644 מ׳",
    key: "snowPeaksDramatic",
  },
  {
    id: "m2",
    cat: "group",
    titleEn: "Group climb above Phunki Tenga",
    titleHe: "עלייה קבוצתית מעל פונקי טנגה",
    metaEn: "Day 4 · 3,520 m",
    metaHe: "יום 4 · 3,520 מ׳",
    key: "hikersTrail",
  },
  {
    id: "m3",
    cat: "summit",
    titleEn: "Prayer flags at Base Camp",
    titleHe: "דגלי תפילה במחנה הבסיס",
    metaEn: "Day 8 · 5,364 m",
    metaHe: "יום 8 · 5,364 מ׳",
    key: "everestFlags",
  },
  {
    id: "m4",
    cat: "teahouses",
    titleEn: "Clear morning in the valley",
    titleHe: "בוקר בהיר בעמק",
    metaEn: "Day 6 · 4,410 m",
    metaHe: "יום 6 · 4,410 מ׳",
    key: "alpineLake",
  },
  {
    id: "m5",
    cat: "teahouses",
    titleEn: "Namche monastery bells",
    titleHe: "פעמוני המנזר בנאמצ׳ה",
    metaEn: "Day 3 · 3,440 m",
    metaHe: "יום 3 · 3,440 מ׳",
    key: "nepalPrayerFlags",
  },
  {
    id: "m6",
    cat: "group",
    titleEn: "Ridge walk above Dingboche",
    titleHe: "הליכה על הרכס מעל דינגבוצ׳ה",
    metaEn: "Day 6 · 4,800 m",
    metaHe: "יום 6 · 4,800 מ׳",
    key: "mountainRidgeHike",
  },
];

export function PostTripMemoriesClient({
  locale,
  copy,
  common,
}: {
  locale: Locale;
  copy: ToolsCopy["memories"];
  common: ToolsCopy["common"];
}) {
  const isHe = locale === "he";
  const [certName, setCertName] = useState<string>(copy.certDefaultName);
  const [certRoute, setCertRoute] = useState<string>(copy.certRouteDefault);
  const [certFormatIdx, setCertFormatIdx] = useState<number>(0);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("all");
  const [previewStars, setPreviewStars] = useState<number>(5);
  const [selectedPrompts, setSelectedPrompts] = useState<string[]>([
    copy.reviewPrompts[0],
    copy.reviewPrompts[1],
  ]);

  const filteredPhotos = useMemo(() => {
    if (galleryFilter === "all") return MEMORY_PHOTOS;
    return MEMORY_PHOTOS.filter((p) => p.cat === galleryFilter);
  }, [galleryFilter]);

  const nextTreks = useMemo(() => {
    return CURATED_TREKS.filter((t) =>
      ["annapurna-circuit", "gokyo-lakes", "manaslu-circuit"].includes(t.slug),
    );
  }, []);

  const togglePrompt = (p: string) => {
    setSelectedPrompts((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    );
  };

  return (
    <div className="w-full">
      {/* ================= CELEBRATORY HERO ================= */}
      <section className="relative overflow-hidden py-16 text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src={photoUrl("summitHiker", 1600)}
            alt={copy.heroAltImg}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgb(7 15 29 / 88%) 0%, rgb(20 38 64 / 68%) 52%, rgb(194 65 107 / 32%) 100%)",
            }}
          />
        </div>

        <div className="sd-container grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.45fr_0.55fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="sd-chip sd-chip--glass text-xs">
                <span className="sd-dot sd-dot--live" />
                <span>{copy.heroBadge}</span>
              </span>
              <span className="sd-mono text-xs text-white/75">
                <bdi dir="ltr">REF ST-2026-0891</bdi>
              </span>
            </div>
            <h2 className="sd-display text-white">
              {copy.heroTitle}{" "}
              <span className="sd-italic-accent">{copy.heroTitleAccent}</span>
            </h2>
            <p className="sd-lead max-w-2xl text-white/85">{copy.heroDesc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="sd-btn sd-btn--ember sd-btn--lg"
              >
                <Printer className="size-4" aria-hidden="true" />
                <span>{copy.printCertBtn}</span>
              </button>
              <a href="#memories-gallery" className="sd-btn sd-btn--glass sd-btn--lg">
                {copy.jumpGalleryBtn}
              </a>
            </div>
          </div>

          {/* Summit Patch */}
          <div className="flex flex-col items-center justify-center rounded-full border-2 border-[var(--glacier-400)]/50 bg-[var(--navy-950)]/75 p-6 text-center backdrop-blur-md lg:size-56 lg:justify-self-end">
            <Mountain className="size-8 text-[var(--ember-400)]" aria-hidden="true" />
            <div className="sd-mono mt-1 text-3xl font-bold text-white">
              <bdi dir="ltr">5,644 m</bdi>
            </div>
            <div className="mt-1 text-[11px] font-bold uppercase tracking-widest text-[var(--glacier-400)]">
              {isHe ? "קאלה פאתאר · דוגמה" : "Kala Patthar · Sample"}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TELEMETRY SUMMARY DOCK ================= */}
      <section className="sd-container relative z-10 -mt-7">
        <div className="sd-card grid grid-cols-2 divide-y divide-[var(--line)] rounded-3xl p-2 shadow-xl sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {copy.telemetry.map((t, idx) => (
            <div key={t.lbl} className="space-y-1 p-4">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-500)]">
                {t.lbl}
              </span>
              <b
                className="sd-mono block text-2xl font-bold"
                style={{
                  color:
                    idx === 2
                      ? "var(--ember-600)"
                      : idx === 4
                        ? "var(--blue-600)"
                        : "var(--navy-900)",
                }}
              >
                <bdi dir="ltr">{t.val}</bdi>
              </b>
              <span className="text-xs font-semibold text-[var(--blue-600)]">
                {t.sub}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CUSTOMIZABLE & PRINTABLE CERTIFICATE ================= */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container">
          <div className="sd-section-head">
            <span className="sd-eyebrow">{copy.certEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.certTitle}</h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.45fr_0.55fr]">
            {/* Certificate Frame */}
            <div
              className={`mx-auto w-full rounded-lg border-8 border-[var(--navy-900)] bg-[var(--paper)] p-3 shadow-2xl transition-all ${
                certFormatIdx === 1
                  ? "max-w-sm"
                  : certFormatIdx === 2
                    ? "max-w-lg"
                    : "max-w-none"
              }`}
            >
              <div
                className={`relative border border-[var(--stone-300)] px-6 text-center sm:px-12 ${
                  certFormatIdx === 1
                    ? "flex min-h-[34rem] flex-col justify-center py-12"
                    : certFormatIdx === 2
                      ? "py-8"
                      : "py-10"
                }`}
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, var(--glacier-100) 0%, transparent 48%), var(--paper)",
                }}
              >
                <div className="flex justify-center">
                  <Image
                    src="/shalom_treks_logo.svg"
                    alt="Shalom Treks"
                    width={160}
                    height={38}
                    className="h-9 w-auto"
                  />
                </div>
                <div className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--blue-600)]">
                  {copy.certHeader}
                </div>
                <p className="sd-small sd-muted mt-3">{copy.certPreName}</p>
                <div className="sd-display my-3 text-4xl italic text-[var(--navy-900)] sm:text-5xl">
                  {certName || copy.certDefaultName}
                </div>
                <p className="sd-small sd-muted">{copy.certPostName}</p>
                <div className="sd-h3 mt-2 text-[var(--navy-900)]">
                  {certRoute}
                </div>

                <div className="sd-mono mt-4 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[var(--stone-200)] bg-white px-5 py-2 text-xs font-bold text-[var(--navy-900)]">
                  <span>
                    <bdi dir="ltr">{copy.certDate}</bdi>
                  </span>
                  <span className="text-[var(--stone-300)]">|</span>
                  <span className="text-[var(--ember-600)]">
                    <bdi dir="ltr">5,644 M (18,519 FT)</bdi>
                  </span>
                  <span className="text-[var(--stone-300)]">|</span>
                  <span>{copy.certLocation}</span>
                </div>

                <div className="mt-8 grid grid-cols-1 items-end gap-6 sm:grid-cols-3">
                  <div className="text-center">
                    <div className="sd-display text-xl italic text-[var(--navy-800)]">
                      Pemba S.
                    </div>
                    <div className="my-1.5 h-px bg-[var(--navy-700)]" />
                    <b className="block text-xs text-[var(--navy-900)]">
                      {copy.certGuideSig}
                    </b>
                    <span className="sd-placeholder mt-1 text-[10px]">
                      [to supply]
                    </span>
                  </div>

                  <div className="mx-auto grid size-24 place-items-center rounded-full border-2 border-dashed border-[var(--glacier-500)] bg-white p-2 text-center text-[9px] font-extrabold uppercase text-[var(--navy-900)]">
                    <Award className="size-4 text-[var(--blue-600)]" aria-hidden="true" />
                    <span>{copy.certSealText}</span>
                  </div>

                  <div className="text-center">
                    <div className="flex justify-center">
                      <span className="sd-placeholder text-[11px]">
                        {copy.certDirectorPlaceholder}
                      </span>
                    </div>
                    <div className="my-1.5 h-px bg-[var(--navy-700)]" />
                    <b className="block text-xs text-[var(--navy-900)]">
                      {copy.certDirectorSig}
                    </b>
                    <span className="sd-xs sd-muted">Shalom Treks · KTM</span>
                  </div>
                </div>

                <div className="sd-mono mt-6 text-[10px] tracking-wider text-[var(--ink-500)]">
                  {copy.certSampleFooter} · {copy.certDoTPlaceholder}
                </div>
              </div>
            </div>

            {/* Certificate Customizer Controls */}
            <div className="sd-card sd-card--pad-lg space-y-5 rounded-3xl">
              <div>
                <span className="sd-eyebrow">{copy.certControlsTitle}</span>
                <h3 className="sd-h4 mt-1 text-[var(--navy-900)]">
                  {copy.printCertBtn}
                </h3>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-[var(--ink-700)]">
                  {copy.certNameInputLabel}
                </span>
                <input
                  type="text"
                  value={certName}
                  onChange={(e) => setCertName(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3 text-sm font-semibold text-[var(--navy-900)]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-[var(--ink-700)]">
                  {copy.certRouteSelectLabel}
                </span>
                <select
                  value={certRoute}
                  onChange={(e) => setCertRoute(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3 text-sm font-semibold text-[var(--navy-900)]"
                >
                  <option value={copy.certRouteDefault}>
                    {copy.certRouteDefault}
                  </option>
                  {CURATED_TREKS.map((t) => {
                    const label = isHe ? t.titleHe : t.titleEn;
                    return (
                      <option key={t.slug} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </label>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[var(--ink-700)]">
                  {copy.certFormatLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {copy.certFormats.map((fmt, idx) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCertFormatIdx(idx)}
                      className={`sd-chip cursor-pointer text-xs ${
                        certFormatIdx === idx ? "sd-chip--active" : ""
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="sd-btn sd-btn--navy sd-btn--block"
              >
                <Printer className="size-4" aria-hidden="true" />
                <span>{copy.printCertBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FILTERED TRAIL PHOTO GALLERY ================= */}
      <section id="memories-gallery" className="sd-section">
        <div className="sd-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.galleryEyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.galleryTitle}</h2>
            </div>
            <span className="sd-sample-tag">{common.sampleBadge}</span>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {(["all", "summit", "group", "teahouses"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setGalleryFilter(key)}
                className={`sd-chip cursor-pointer ${
                  galleryFilter === key ? "sd-chip--active" : ""
                }`}
              >
                {copy.galleryFilters[key]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((ph) => (
              <div key={ph.id} className="sd-photo-card h-64">
                <Image
                  src={photoUrl(ph.key, 900)}
                  alt={isHe ? ph.titleHe : ph.titleEn}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
                <div className="sd-photo-card__scrim" />
                <div className="sd-photo-card__body">
                  <b className="text-base">{isHe ? ph.titleHe : ph.titleEn}</b>
                  <span className="sd-mono text-xs text-white/80">
                    <bdi dir="ltr">{isHe ? ph.metaHe : ph.metaEn}</bdi>
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="sd-xs sd-muted mt-4">{copy.galleryDisclaimer}</p>
        </div>
      </section>

      {/* ================= POST-TRIP REVIEW PREVIEW & REFERRAL ================= */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container grid grid-cols-1 gap-7 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Review Form Preview */}
          <div className="sd-card sd-card--pad-lg space-y-5 rounded-3xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="sd-eyebrow">{copy.reviewEyebrow}</span>
                <h3 className="sd-h3 mt-1 text-[var(--navy-900)]">
                  {copy.reviewTitle}
                </h3>
              </div>
              <span className="sd-sample-tag">{common.sampleBadge}</span>
            </div>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((starVal) => (
                <button
                  key={starVal}
                  type="button"
                  onClick={() => setPreviewStars(starVal)}
                  aria-label={`${starVal} stars`}
                  className="cursor-pointer"
                >
                  <Star
                    className="size-7"
                    style={{
                      fill:
                        starVal <= previewStars
                          ? "var(--ember-500)"
                          : "var(--ice-100)",
                      color:
                        starVal <= previewStars
                          ? "var(--ember-600)"
                          : "var(--stone-300)",
                    }}
                  />
                </button>
              ))}
              <span className="sd-mono text-sm font-bold text-[var(--navy-900)]">
                <bdi dir="ltr">{previewStars}/5</bdi>
              </span>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[var(--ink-700)]">
                {copy.reviewPromptLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {copy.reviewPrompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePrompt(p)}
                    className={`sd-chip cursor-pointer text-xs ${
                      selectedPrompts.includes(p) ? "sd-chip--active" : ""
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--stone-300)] bg-[var(--paper)] p-4 text-sm text-[var(--ink-700)]">
              {copy.reviewPlaceholderText}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-3">
              <span className="sd-xs sd-muted">{copy.reviewSubmitPreview}</span>
              <Link href={`/${locale}/reviews`} className="sd-btn sd-btn--outline sd-btn--sm">
                {isHe ? "לכל הביקורות" : "Open Reviews Hub"}
              </Link>
            </div>
          </div>

          {/* Alumni & Referral Card */}
          <div
            className="flex flex-col justify-between gap-5 rounded-3xl p-7 text-white"
            style={{ background: "var(--grad-night)" }}
          >
            <div className="space-y-3">
              <span className="sd-eyebrow" style={{ color: "var(--glacier-400)" }}>
                {copy.referralEyebrow}
              </span>
              <h3 className="sd-h3 text-white">{copy.referralTitle}</h3>
            </div>

            <div className="space-y-3 rounded-2xl border border-dashed border-[var(--glacier-400)]/45 bg-white/5 p-5">
              {copy.referralRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="text-white/80">{row.label}</span>
                  <span className="sd-placeholder">{row.val}</span>
                </div>
              ))}
            </div>

            <Link href={`/${locale}/stories`} className="sd-btn sd-btn--glacier">
              {isHe ? "ליומן הסיפורים מהשביל" : "Explore Trail Stories"}
            </Link>
          </div>
        </div>
      </section>

      {/* ================= NEXT PROGRESSION ROUTES ================= */}
      <section className="sd-section">
        <div className="sd-container">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="sd-section-head mb-0">
              <span className="sd-eyebrow">{copy.nextEyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">{copy.nextTitle}</h2>
              <p className="sd-lead">{copy.nextSub}</p>
            </div>
            <Link href={`/${locale}/trips`} className="sd-btn sd-btn--outline">
              {common.allTreksBtn}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {nextTreks.map((t) => (
              <article
                key={t.slug}
                className="sd-card flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative h-48">
                  <Image
                    src={getTrekImageUrl(t, 800)}
                    alt={isHe ? t.titleHe : t.titleEn}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-center justify-between">
                    <span className="sd-eyebrow">
                      {isHe ? t.regionHe : t.regionEn}
                    </span>
                    <span className="sd-diff" data-level={t.difficultyLevel}>
                      <span className="sd-diff__bars">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    </span>
                  </div>
                  <h3 className="sd-h3 text-xl text-[var(--navy-900)]">
                    {isHe ? t.titleHe : t.titleEn}
                  </h3>
                  <p className="sd-xs sd-muted flex-1">
                    {isHe ? t.taglineHe : t.taglineEn}
                  </p>
                  <div className="flex items-center justify-between border-t border-dashed border-[var(--line)] pt-3">
                    <b className="sd-mono text-lg text-[var(--navy-900)]">
                      <bdi dir="ltr">
                        {formatLocalizedCurrencyUsd(t.priceUsd, locale)}
                      </bdi>
                    </b>
                    <Link
                      href={`/${locale}/trips/${t.slug}`}
                      className="sd-btn sd-btn--navy sd-btn--sm"
                    >
                      {isHe ? "צפייה במסלול" : "View itinerary"}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
