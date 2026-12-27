"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { TrustPagesCopy } from "@/features/content/trust-pages-copy";
import { photoUrl } from "@/features/home/home-images";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Check,
  FileText,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
  Upload,
  UserCheck,
} from "lucide-react";

interface NepalRulesClientProps {
  locale: Locale;
  copy: TrustPagesCopy["rules"];
}

const BDI_TOKEN_RE =
  /((?:~?\+?\$[\d,]+(?:[–-]~?\$?[\d,]+)?)|NPR\s[\d,]+|\d[\d,.]*(?:[–-]\d[\d,.]*)?\s?(?:m|kg|mm)\b|SpO₂|Lake Louise|e-TIMS|ACAP|MCAP|RAP|TIMS)/g;

function renderBdiText(text: string) {
  const parts = text.split(BDI_TOKEN_RE);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <bdi key={`${idx}-${part}`} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

export function NepalRulesClient({ locale, copy }: NepalRulesClientProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const item of copy.checklist.items) {
      init[item.id] = item.defaultDone;
    }
    return init;
  });

  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const doneCount = Object.values(checkedDocs).filter(Boolean).length;
  const totalCount = copy.checklist.items.length;
  const progressPct = Math.round((doneCount / Math.max(totalCount, 1)) * 100);

  const etimsIcons = [Upload, FileText, QrCode, ShieldCheck];

  return (
    <div className="space-y-16 pb-16">
      {/* 01 · Mandatory Guide Callout + Licence Card */}
      <section className="sd-container pt-4">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          <div className="sd-card sd-card--pad-lg flex flex-col gap-5 border-s-4 border-s-[var(--navy-900)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.mandatory.eyebrow}</span>
              <Badge variant="ok">{copy.mandatory.badge}</Badge>
            </div>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.mandatory.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-700)]">
              {copy.mandatory.body}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {copy.mandatory.tiles.map((tile) => (
                <div
                  key={tile.title}
                  className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-3.5"
                >
                  <b className="block text-xs font-bold text-[var(--navy-900)]">
                    {tile.title}
                  </b>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--ink-500)]">
                    {tile.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="sd-card sd-card--dark sd-card--pad-lg flex flex-col justify-between gap-4 border-0 bg-[var(--navy-900)] text-white lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.mandatory.cardEyebrow}</span>
              <Badge variant="navy">{copy.mandatory.cardBadge}</Badge>
            </div>
            <p className="text-xs leading-relaxed text-white/80">
              {copy.mandatory.cardSub}
            </p>

            <div className="space-y-3 rounded-2xl border border-white/20 bg-white/10 p-4">
              <div className="flex items-center justify-between gap-2">
                <b className="text-xs tracking-wider text-white">
                  {copy.mandatory.cardTitle}
                </b>
                <ShieldCheck className="size-4 text-[var(--glacier-400)]" />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[var(--glacier-200)]">
                  <UserCheck className="size-6" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <span className="block text-[11px] text-white/70">
                    {copy.mandatory.cardFieldLabel}
                  </span>
                  <span className="sd-placeholder">
                    {copy.mandatory.cardPlaceholder}
                  </span>
                  <span className="block text-[11px] text-white/70">
                    {copy.mandatory.cardFoot}
                  </span>
                </div>
              </div>
            </div>

            <Link
              href={`/${locale}/about`}
              className="sd-btn sd-btn--glacier sd-btn--sm self-start"
            >
              <span>{copy.mandatory.cardCta}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 · Permits by Region Table */}
      <section id="permits" className="sd-section sd-section--sunk scroll-mt-24">
        <div className="sd-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.permitsTable.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.permitsTable.title}
              </h2>
              <p className="sd-lead">{copy.permitsTable.subtitle}</p>
            </div>
            <Badge variant="pend">{copy.permitsTable.badge}</Badge>
          </div>

          <div className="sd-card sd-card--elevated overflow-hidden rounded-3xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--navy-900)] text-white">
                    {copy.permitsTable.headers.map((h) => (
                      <th
                        key={h}
                        className="px-5 py-4 text-start text-xs font-bold uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.permitsTable.rows.map((row, idx) => (
                    <tr
                      key={row.region}
                      className={`border-b border-[var(--line)] last:border-b-0 ${
                        idx % 2 === 1 ? "bg-[var(--snow)]/60" : "bg-white"
                      }`}
                    >
                      <td className="p-4 align-top">
                        <b className="block text-[var(--navy-900)]">
                          {row.region}
                        </b>
                        <span className="text-xs text-[var(--ink-500)]">
                          {row.routes}
                        </span>
                      </td>
                      <td className="p-4 align-top text-xs leading-relaxed text-[var(--ink-700)] sm:text-sm">
                        {row.permits}
                      </td>
                      <td className="p-4 align-top">
                        <Badge variant={row.timsTone}>{row.timsBadge}</Badge>
                        <span className="mt-1.5 block text-xs text-[var(--ink-500)]">
                          {row.timsNote}
                        </span>
                      </td>
                      <td className="p-4 align-top">
                        <bdi
                          dir="ltr"
                          className="sd-mono block font-bold text-[var(--navy-900)]"
                        >
                          {row.fees}
                        </bdi>
                        <span className="mt-1 block text-xs text-[var(--ink-500)]">
                          {renderBdiText(row.feesNote)}
                        </span>
                      </td>
                      <td className="p-4 align-top">
                        <b
                          className={`block text-xs font-bold ${
                            row.restricted
                              ? "text-[var(--ember-600)]"
                              : "text-[var(--navy-900)]"
                          }`}
                        >
                          {row.minGroup}
                        </b>
                        <span className="mt-1 block text-xs text-[var(--ink-500)]">
                          {row.minNote}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-500)]">
            <span>
              {copy.permitsTable.footLeft}{" "}
              <span className="sd-placeholder ms-1">
                {copy.permitsTable.footPlaceholder}
              </span>
            </span>
            <Badge variant="verified">{copy.permitsTable.footRightBadge}</Badge>
          </div>
        </div>
      </section>

      {/* 03 · 4-Step e-TIMS Flow */}
      <section className="sd-container space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="sd-eyebrow">{copy.etims.eyebrow}</span>
          <h2 className="sd-h2 text-[var(--navy-900)]">{copy.etims.title}</h2>
          <p className="sd-lead">{copy.etims.subtitle}</p>
        </div>

        <div className="sd-grid sd-g-4">
          {copy.etims.steps.map((st, idx) => {
            const Icon = etimsIcons[idx % etimsIcons.length];
            const isLast = idx === copy.etims.steps.length - 1;
            return (
              <article
                key={st.num}
                className={`sd-card sd-card--pad flex flex-col gap-3 ${
                  isLast ? "sd-card--tint" : ""
                }`}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--glacier-100)] text-[var(--blue-600)]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="sd-mono text-[11px] font-bold text-[var(--ember-600)]">
                  {st.num}
                </span>
                <h3 className="sd-h4 text-[var(--navy-900)]">{st.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {st.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 04 · Peak Climbing Refundable Garbage Deposits (Dark) */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="sd-eyebrow">{copy.peaks.eyebrow}</span>
              <h2 className="sd-h2 text-white">{copy.peaks.title}</h2>
              <p className="sd-lead">{copy.peaks.subtitle}</p>
            </div>
            <Badge variant="navy">{copy.peaks.badge}</Badge>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/15 bg-white/5">
            <table className="w-full min-w-[660px] border-collapse text-sm text-white/90">
              <thead>
                <tr className="border-b border-white/15 bg-white/10 text-[var(--glacier-400)]">
                  {copy.peaks.headers.map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3.5 text-start text-xs font-bold uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.peaks.rows.map((row) => (
                  <tr
                    key={row.category}
                    className="border-b border-white/10 last:border-b-0"
                  >
                    <td className="px-5 py-4 font-bold text-white">
                      {renderBdiText(row.category)}
                    </td>
                    <td className="px-5 py-4 text-xs text-white/75">
                      {renderBdiText(row.peaks)}
                    </td>
                    <td className="px-5 py-4">
                      <bdi
                        dir="ltr"
                        className={`sd-mono text-base font-bold ${
                          row.ember
                            ? "text-[var(--ember-400)]"
                            : "text-[var(--glacier-400)]"
                        }`}
                      >
                        {row.deposit}
                      </bdi>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold">
                      <bdi dir="ltr">{row.authority}</bdi>
                    </td>
                    <td className="px-5 py-4 text-xs text-white/75">
                      {renderBdiText(row.note)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="sd-xs sd-muted">{copy.peaks.footnote}</p>
        </div>
      </section>

      {/* 05 · Interactive Required Documents Checklist */}
      <section id="doc-checklist" className="sd-container scroll-mt-24">
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="sd-eyebrow">{copy.checklist.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.checklist.title}
            </h2>
            <p className="sd-lead">{copy.checklist.subtitle}</p>

            <div className="sd-card sd-card--pad space-y-3">
              <div className="flex items-center justify-between text-xs">
                <b className="text-[var(--navy-900)]">
                  {copy.checklist.progressLabel}
                </b>
                <bdi
                  dir="ltr"
                  className="sd-mono font-bold text-[var(--blue-600)]"
                >
                  {doneCount} / {totalCount}
                </bdi>
              </div>
              <div className="sd-progress">
                <span style={{ width: `${progressPct}%` }} />
              </div>
              <p className="sd-xs sd-muted">{copy.checklist.progressHint}</p>
            </div>

            <div className="flex justify-center pt-2">
              <Image
                src="/images/3d/alpine-portal-pass.png"
                alt=""
                width={220}
                height={220}
                unoptimized
                className="art-3d-float art-3d-cutout size-48"
              />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {copy.checklist.items.map((item) => {
              const isDone = !!checkedDocs[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleDoc(item.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 text-start transition ${
                    isDone
                      ? "border-[var(--ok-bd)] bg-[var(--glacier-100)]"
                      : "border-[var(--line)] bg-white hover:border-[var(--navy-900)]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border ${
                        isDone
                          ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-white"
                          : "border-[var(--stone-300)] bg-white"
                      }`}
                    >
                      {isDone && <Check className="size-3.5" />}
                    </span>
                    <div>
                      <b className="block text-sm font-bold text-[var(--navy-900)]">
                        {renderBdiText(item.title)}
                      </b>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-500)]">
                        {renderBdiText(item.desc)}
                      </p>
                    </div>
                  </div>
                  <Badge variant={item.tone} className="shrink-0">
                    {item.badge}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 · Timeline of Rule Changes */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <span className="sd-eyebrow">{copy.timeline.eyebrow}</span>
              <h2 className="sd-h2 text-[var(--navy-900)]">
                {copy.timeline.title}
              </h2>
            </div>
            <span className="sd-xs sd-muted">{copy.timeline.note}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {copy.timeline.items.map((item) => (
              <div key={item.year} className="sd-card sd-card--pad space-y-2">
                <span
                  className={`inline-block size-3.5 rounded-full border-2 ${
                    item.isNow
                      ? "border-[var(--ember-500)] bg-[var(--ember-100)]"
                      : "border-[var(--glacier-500)] bg-[var(--glacier-500)]"
                  }`}
                />
                <bdi
                  dir="ltr"
                  className="sd-mono block text-xs font-bold text-[var(--ember-600)]"
                >
                  {item.year}
                </bdi>
                <b className="block text-sm text-[var(--navy-900)]">
                  {item.title}
                </b>
                <span className="block text-xs leading-relaxed text-[var(--ink-500)]">
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · Regulatory FAQ Accordion */}
      <section className="sd-container">
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="sd-eyebrow">{copy.faq.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">{copy.faq.title}</h2>
            <p className="sd-lead">{copy.faq.subtitle}</p>
            <Link href={`/${locale}/contact`} className="sd-btn sd-btn--outline">
              <span>{copy.faq.cta}</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {copy.faq.items.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`sd-card overflow-hidden transition ${
                    isOpen ? "border-[var(--glacier-500)] shadow-md" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-start"
                  >
                    <span className="text-sm font-bold text-[var(--navy-900)] sm:text-base">
                      {item.q}
                    </span>
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border ${
                        isOpen
                          ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-white"
                          : "border-[var(--line)] bg-[var(--snow)] text-[var(--blue-600)]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="size-3.5" />
                      ) : (
                        <Plus className="size-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--line)] bg-[var(--snow)]/60 px-5 py-4 text-xs leading-relaxed text-[var(--ink-700)] sm:text-sm">
                      {renderBdiText(item.a)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Reassurance Banner */}
      <section className="sd-container">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--navy-900)] text-white shadow-xl">
          <Image
            src={photoUrl("nepalPrayerFlags", 1400)}
            alt={copy.ctaBannerAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="relative z-10 max-w-2xl space-y-5 p-8 sm:p-14">
            <span className="sd-eyebrow">{copy.ctaBanner.eyebrow}</span>
            <h2 className="sd-h1 text-white">{copy.ctaBanner.title}</h2>
            <p className="sd-lead text-white/85">{copy.ctaBanner.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/trips`}
                className="sd-btn sd-btn--ember sd-btn--lg"
              >
                <span>{copy.ctaBanner.btnTrips}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="sd-btn sd-btn--glass sd-btn--lg"
              >
                {copy.ctaBanner.btnContact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
