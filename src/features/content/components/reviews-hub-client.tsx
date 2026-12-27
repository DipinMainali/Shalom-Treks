"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { TrustPagesCopy } from "@/features/content/trust-pages-copy";
import { guidePortraitUrl, photoUrl } from "@/features/home/home-images";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Check,
  Info,
  Mail,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

interface ReviewsHubClientProps {
  locale: Locale;
  copy: TrustPagesCopy["reviews"];
  badges: TrustPagesCopy["badges"];
}

export function ReviewsHubClient({
  locale,
  copy,
  badges,
}: ReviewsHubClientProps) {
  const [selectedPersona, setSelectedPersona] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [sortBy, setSortBy] = useState("helpful");

  const filteredReviews = useMemo(() => {
    const list = copy.items.filter((item) => {
      if (selectedPersona !== "all" && !item.personas.includes(selectedPersona)) {
        return false;
      }
      if (selectedTopic !== "all" && !item.topics.includes(selectedTopic)) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "rating-low") return a.rating - b.rating;
      if (sortBy === "rating-high") return b.rating - a.rating;
      return b.helpfulCount - a.helpfulCount;
    });
  }, [copy.items, selectedPersona, selectedTopic, sortBy]);

  const resetFilters = () => {
    setSelectedPersona("all");
    setSelectedTopic("all");
    setSortBy("helpful");
  };

  const avatarToneClass = (tone: "dawn" | "rhodo" | "blue" | "glacier") => {
    if (tone === "rhodo") return "bg-[var(--rhodo-600)]";
    if (tone === "blue") return "bg-[var(--navy-900)]";
    if (tone === "glacier") return "bg-[var(--blue-600)]";
    return "sd-avatar-initials";
  };

  const verifyIcons = [Mail, ShieldCheck, SlidersHorizontal, MessageSquare];

  return (
    <div className="space-y-16 pb-16">
      {/* Dual Filter Dock */}
      <div className="sd-container relative z-10 -mt-7">
        <div className="sd-card sd-card--elevated sd-card--pad space-y-4 rounded-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="sd-mono w-32 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
              {copy.filterPersonaLabel}
            </span>
            {copy.personas.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPersona(p.id)}
                className={`sd-chip cursor-pointer text-xs ${
                  selectedPersona === p.id
                    ? "sd-chip--active"
                    : "hover:border-[var(--navy-900)]"
                }`}
              >
                <span>{p.label}</span>
                <bdi dir="ltr" className="sd-mono text-[11px] opacity-75">
                  {p.count}
                </bdi>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="sd-mono w-32 shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-400)]">
              {copy.filterTopicLabel}
            </span>
            {copy.topics.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTopic(t.id)}
                className={`sd-chip cursor-pointer text-xs ${
                  selectedTopic === t.id
                    ? "border-[var(--glacier-500)] bg-[var(--glacier-100)] text-[var(--blue-600)]"
                    : "bg-[var(--snow)] hover:border-[var(--navy-900)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <strong className="text-[var(--navy-900)]">
                {copy.showingPrefix}{" "}
                <bdi dir="ltr" className="sd-mono">
                  {filteredReviews.length}
                </bdi>
              </strong>
              <Badge variant="sample">{badges.sample} / {badges.illustrative}</Badge>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-[var(--ink-500)]">
                <span>{copy.sortLabel}</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full border border-[var(--stone-300)] bg-white px-3 py-1 text-xs font-semibold text-[var(--navy-900)]"
                >
                  {copy.sortOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer font-bold text-[var(--blue-600)] hover:underline"
              >
                {copy.resetLabel}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Reviews Grid */}
      <section className="sd-container space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="sd-eyebrow">{copy.sectionEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.sectionTitle}</h2>
          </div>
          <span className="sd-proposed-flag">{copy.sampleFlag}</span>
        </div>

        {filteredReviews.length === 0 ? (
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
              {copy.resetLabel}
            </button>
          </div>
        ) : (
        <div className="sd-grid sd-g-2">
          {filteredReviews.map((rev) => (
            <article
              key={rev.id}
              className="sd-card flex flex-col gap-4 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`sd-avatar flex items-center justify-center font-bold text-white ${avatarToneClass(
                      rev.avatarTone,
                    )}`}
                  >
                    {rev.initials}
                  </span>
                  <div>
                    <b className="block text-sm font-bold text-[var(--navy-900)]">
                      {rev.author}
                    </b>
                    <span className="text-xs text-[var(--ink-500)]">
                      {rev.locationDate}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <bdi
                    dir="ltr"
                    className="text-sm tracking-widest text-[var(--ember-500)]"
                    aria-label={copy.ratingAriaTemplate.replace(
                      "{rating}",
                      String(rev.rating),
                    )}
                  >
                    {"★".repeat(rev.rating)}
                    <span className="text-[var(--stone-300)]">
                      {"★".repeat(5 - rev.rating)}
                    </span>
                  </bdi>
                  <Badge variant="sample">
                    <bdi dir="ltr">{rev.verifiedRef}</bdi>
                  </Badge>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {rev.personas.map((pid) => {
                  const found = copy.personas.find((p) => p.id === pid);
                  return (
                    <Badge key={pid} variant="rhodo">
                      {found?.label ?? pid}
                    </Badge>
                  );
                })}
                {rev.topics.map((tid) => {
                  const found = copy.topics.find((t) => t.id === tid);
                  return (
                    <span
                      key={tid}
                      className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-700)]"
                    >
                      {found?.label ?? tid}
                    </span>
                  );
                })}
              </div>

              <p className="sd-h4 text-base text-[var(--navy-900)]">
                {rev.quote}
              </p>
              <p className="text-xs leading-relaxed text-[var(--ink-500)] sm:text-sm">
                {rev.body}
              </p>

              {rev.proposedFeatureNote && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="sd-proposed-flag">{badges.proposed}</span>
                  <span className="text-xs text-[var(--ink-500)]">
                    {rev.proposedFeatureNote}
                  </span>
                </div>
              )}

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--line)] pt-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--snow)] py-1 ps-1 pe-3 text-xs text-[var(--ink-700)]">
                  <Image
                    src={guidePortraitUrl(rev.guideKey, 100)}
                    alt={rev.guideName}
                    width={24}
                    height={24}
                    className="size-6 rounded-full object-cover object-top"
                  />
                  <span>
                    {copy.guidePrefix} <b>{rev.guideName}</b>
                  </span>
                </span>
                <span className="sd-mono text-xs text-[var(--ink-500)]">
                  {copy.helpfulLabel} (<bdi dir="ltr">{rev.helpfulCount}</bdi>)
                </span>
              </div>

              <div className="rounded-xl border-s-4 border-s-[var(--glacier-500)] bg-[var(--snow)] p-3.5 text-xs">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <b className="text-[var(--navy-900)]">{rev.replyAuthor}</b>
                  <span className="text-[var(--ink-400)]">{rev.replyTime}</span>
                </div>
                <p className="leading-relaxed text-[var(--ink-700)]">
                  {rev.replyText}
                </p>
              </div>
            </article>
          ))}
        </div>
        )}
      </section>

      {/* Candid 3-Star Review Spotlight */}
      <section id="honest-review" className="sd-section sd-section--stone scroll-mt-24">
        <div className="sd-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.spotlight.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.spotlight.title}
              </h2>
              <p className="sd-lead">{copy.spotlight.subtitle}</p>
            </div>
            <Badge variant="pend">{copy.spotlight.badge}</Badge>
          </div>

          <div className="sd-card sd-card--elevated overflow-hidden rounded-3xl border-[var(--stone-300)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col gap-4 border-s-4 border-s-[var(--navy-900)] p-7 sm:p-9 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <bdi
                      dir="ltr"
                      className="text-lg tracking-widest text-[var(--ember-500)]"
                    >
                      ★★★<span className="text-[var(--stone-300)]">★★</span>
                    </bdi>
                    <bdi
                      dir="ltr"
                      className="sd-mono font-bold text-[var(--navy-900)]"
                    >
                      {copy.spotlight.ratingText}
                    </bdi>
                  </div>
                  <Badge variant="sample">
                    <bdi dir="ltr">{copy.spotlight.refBadge}</bdi>
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {copy.spotlight.tags.map((tg) => (
                    <span
                      key={tg}
                      className="rounded-full border border-[var(--line)] bg-[var(--snow)] px-3 py-1 text-xs font-semibold text-[var(--ink-700)]"
                    >
                      {tg}
                    </span>
                  ))}
                </div>

                <h3 className="sd-h3 text-[var(--navy-900)]">
                  {copy.spotlight.headline}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-700)]">
                  {copy.spotlight.body1}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink-700)]">
                  {copy.spotlight.body2}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-4">
                  <div className="flex items-center gap-3">
                    <span className="sd-avatar flex items-center justify-center bg-[var(--navy-900)] font-bold text-white">
                      JR
                    </span>
                    <div>
                      <b className="block text-sm text-[var(--navy-900)]">
                        {copy.spotlight.author}
                      </b>
                      <span className="text-xs text-[var(--ink-500)]">
                        {copy.spotlight.authorMeta}
                      </span>
                    </div>
                  </div>
                  <Badge variant="outline">{copy.spotlight.guideLabel}</Badge>
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t border-[var(--glacier-200)] bg-[var(--glacier-100)] p-7 sm:p-9 lg:col-span-5 lg:border-t-0 lg:border-s">
                <div className="flex items-center gap-3">
                  <Image
                    src={guidePortraitUrl("yael", 160)}
                    alt={copy.spotlight.replyAuthor}
                    width={44}
                    height={44}
                    className="sd-avatar object-cover object-top"
                  />
                  <div>
                    <b className="block text-sm text-[var(--navy-900)]">
                      {copy.spotlight.replyAuthor}
                    </b>
                    <span className="text-xs text-[var(--ink-500)]">
                      {copy.spotlight.replyRole} · {copy.spotlight.replyTime}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--ink-900)] sm:text-sm">
                  {copy.spotlight.replyIntro}
                </p>

                <span className="sd-mono text-[11px] font-bold uppercase tracking-wider text-[var(--blue-600)]">
                  {copy.spotlight.changesHeading}
                </span>

                <div className="space-y-2.5">
                  {copy.spotlight.changes.map((chg) => (
                    <div
                      key={chg.title}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--glacier-200)] bg-white p-3"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--navy-900)] text-white">
                        <Check className="size-3" />
                      </span>
                      <div>
                        <b className="block text-xs font-bold text-[var(--navy-900)]">
                          {chg.title}
                        </b>
                        <span className="text-xs text-[var(--ink-500)]">
                          {chg.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-2">
                  <Badge variant="ok">{copy.spotlight.shippedBadge}</Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="sd-grid sd-g-3">
            {copy.spotlight.statsCards.map((sc) => (
              <div
                key={sc.label}
                className="sd-card sd-card--pad flex items-center justify-between gap-3"
              >
                <div>
                  <span className="block text-xs text-[var(--ink-500)]">
                    {sc.label}
                  </span>
                  <b className="sd-mono text-xl font-bold text-[var(--navy-900)]">
                    <bdi dir="ltr">{sc.value}</bdi>
                  </b>
                </div>
                {sc.isProposed ? (
                  <span className="sd-proposed-flag">{sc.badge}</span>
                ) : (
                  <Badge variant="pend">{sc.badge}</Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topic Score Breakdown (Dark) */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="sd-eyebrow">{copy.topicScores.eyebrow}</span>
            <h2 className="sd-h2 text-white">{copy.topicScores.title}</h2>
            <p className="sd-lead">{copy.topicScores.subtitle}</p>
            <div className="flex flex-wrap gap-2">
              {copy.topicScores.chips.map((ch) => (
                <span key={ch} className="sd-chip sd-chip--glass text-xs">
                  {ch}
                </span>
              ))}
            </div>
          </div>

          <div className="sd-card--dark sd-card--pad-lg space-y-3 rounded-3xl border border-white/15 lg:col-span-7">
            {copy.topicScores.rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-12 items-center gap-3 border-b border-white/10 py-2.5 last:border-b-0"
              >
                <div className="col-span-5 sm:col-span-4">
                  <b className="block text-xs font-bold text-white sm:text-sm">
                    {row.label}
                  </b>
                  {row.sub && (
                    <span className="text-[11px] text-white/60">{row.sub}</span>
                  )}
                </div>
                <div className="col-span-5 sm:col-span-6">
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                    <span
                      className={`block h-full rounded-full ${
                        row.ember
                          ? "bg-[var(--ember-500)]"
                          : "bg-[var(--glacier-400)]"
                      }`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
                <bdi
                  dir="ltr"
                  className={`sd-mono col-span-2 text-end text-sm font-bold ${
                    row.ember
                      ? "text-[var(--ember-400)]"
                      : "text-[var(--glacier-400)]"
                  }`}
                >
                  {row.score}
                </bdi>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Verification Policy */}
      <section className="sd-container space-y-8">
        <div className="sd-section-head sd-section-head--center">
          <span className="sd-eyebrow">{copy.verifyPolicy.eyebrow}</span>
          <h2 className="sd-h2 text-[var(--navy-900)]">
            {copy.verifyPolicy.title}
          </h2>
          <p className="sd-lead">{copy.verifyPolicy.subtitle}</p>
        </div>

        <div className="sd-grid sd-g-4">
          {copy.verifyPolicy.steps.map((st, idx) => {
            const Icon = verifyIcons[idx % verifyIcons.length];
            const isLast = idx === copy.verifyPolicy.steps.length - 1;
            return (
              <article
                key={st.step}
                className={`sd-card sd-card--pad flex flex-col gap-3 ${
                  isLast ? "sd-card--tint" : ""
                }`}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--glacier-100)] text-[var(--blue-600)]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="sd-mono text-[11px] font-bold text-[var(--ember-600)]">
                  {st.step}
                </span>
                <h3 className="sd-h4 text-[var(--navy-900)]">{st.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {st.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="sd-sample-banner">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
            <span className="text-xs leading-relaxed">
              {copy.verifyPolicy.bannerText}
            </span>
          </div>
          <span className="sd-proposed-flag">
            {copy.verifyPolicy.bannerFlag}
          </span>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="sd-container">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--navy-900)] text-white shadow-xl">
          <Image
            src={photoUrl("everestFlags", 1400)}
            alt={copy.ctaBannerAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="relative z-10 max-w-2xl space-y-5 p-8 sm:p-14">
            <span className="sd-eyebrow">{copy.cta.eyebrow}</span>
            <h2 className="sd-h1 text-white">{copy.cta.title}</h2>
            <p className="sd-lead text-white/85">{copy.cta.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/guides#guides-directory`}
                className="sd-btn sd-btn--ember sd-btn--lg"
              >
                <span>{copy.cta.btnGuides}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/about`}
                className="sd-btn sd-btn--glass sd-btn--lg"
              >
                {copy.cta.btnCreds}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
