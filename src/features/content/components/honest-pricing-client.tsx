"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { TrustPagesCopy } from "@/features/content/trust-pages-copy";
import { photoUrl } from "@/features/home/home-images";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Backpack,
  Check,
  DollarSign,
  Info,
  ShieldCheck,
  Snowflake,
  X,
} from "lucide-react";

interface HonestPricingClientProps {
  locale: Locale;
  copy: TrustPagesCopy["honestPricing"];
  badges: TrustPagesCopy["badges"];
}

const BDI_TOKEN_RE =
  /((?:~?\+?\$[\d,]+(?:[–-]~?\$?[\d,]+)?)|NPR\s[\d,]+|\d[\d,.]*(?:[–-]\d[\d,.]*)?\s?(?:m|kg)\b|SpO₂|Lake Louise|e-TIMS|ACAP|TIMS)/g;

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

export function HonestPricingClient({
  locale,
  copy,
  badges,
}: HonestPricingClientProps) {
  const [selectedRouteId, setSelectedRouteId] = useState<"ebc" | "abc" | "langtang">("ebc");
  const [selectedPlanId, setSelectedPlanId] = useState<string>("deposit");

  const activeRoute =
    copy.routes.find((r) => r.id === selectedRouteId) ?? copy.routes[0];

  const donutSegments = useMemo(() => {
    const total = activeRoute.totalUsd;
    return activeRoute.items.reduce<
      Array<
        (typeof activeRoute.items)[number] & {
          dashArray: string;
          dashOffset: number;
          cumulative: number;
        }
      >
    >((acc, item) => {
      const prevCumulative = acc.length > 0 ? acc[acc.length - 1].cumulative : 0;
      const dashLen = Math.max(item.amountUsd - 4, 2);
      acc.push({
        ...item,
        dashArray: `${dashLen} ${total}`,
        dashOffset: -prevCumulative,
        cumulative: prevCumulative + item.amountUsd,
      });
      return acc;
    }, []);
  }, [activeRoute]);

  const porterIcons = [DollarSign, Backpack, ShieldCheck, Snowflake];

  return (
    <div className="space-y-16 pb-16">
      {/* 01 · Interactive Route Switcher, SVG Donut & 8-Row Ledger */}
      <section id="breakdown" className="sd-container scroll-mt-24 pt-4">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2">
            <span className="sd-eyebrow">{copy.breakdownEyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.breakdownTitle}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={copy.tabsAriaLabel}
            className="flex flex-wrap gap-2"
          >
            {copy.routes.map((route) => {
              const active = route.id === activeRoute.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRouteId(route.id)}
                  className={`sd-chip cursor-pointer ${
                    active
                      ? "sd-chip--active"
                      : "hover:border-[var(--navy-900)]"
                  }`}
                >
                  <bdi dir="ltr">{route.chipLabel}</bdi>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Inline SVG Donut Card */}
          <div className="sd-card sd-card--elevated flex flex-col items-center gap-5 p-7 sm:p-9 lg:col-span-5">
            <div className="flex w-full items-center justify-between gap-2">
              <b className="sd-h4 text-[var(--navy-900)]">
                {copy.daySplitBefore}
                <bdi dir="ltr">{activeRoute.days}</bdi>
                {copy.daySplitAfter}
              </b>
              <Badge variant="ok">
                <bdi dir="ltr">
                  ${activeRoute.totalUsd.toLocaleString()} · 100.0%
                </bdi>
              </Badge>
            </div>

            <div className="relative h-72 w-72 sm:h-80 sm:w-80">
              <svg
                viewBox="0 0 360 360"
                className="h-full w-full"
                role="img"
                aria-label={copy.donutAriaTemplate.replace(
                  "{title}",
                  activeRoute.ledgerTitle,
                )}
              >
                <circle
                  cx="180"
                  cy="180"
                  r="126"
                  fill="none"
                  stroke="#e3e7ee"
                  strokeWidth="44"
                />
                <g
                  transform="rotate(-90 180 180)"
                  fill="none"
                  strokeWidth="44"
                  strokeLinecap="butt"
                >
                  {donutSegments.map((seg) => (
                    <circle
                      key={seg.title}
                      cx="180"
                      cy="180"
                      r="126"
                      stroke={seg.color}
                      pathLength={activeRoute.totalUsd}
                      strokeDasharray={seg.dashArray}
                      strokeDashoffset={seg.dashOffset}
                    />
                  ))}
                </g>
              </svg>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <bdi
                  dir="ltr"
                  className="sd-mono text-4xl font-bold tracking-tight text-[var(--navy-900)] sm:text-5xl"
                >
                  ${activeRoute.totalUsd.toLocaleString()}
                </bdi>
                <span className="mt-2 text-[11px] font-bold uppercase tracking-widest text-[var(--ink-500)]">
                  {copy.allInLabel}
                </span>
                <span className="sd-mono mt-2 rounded-full border border-[var(--glacier-200)] bg-[var(--glacier-100)] px-3 py-1 text-xs font-semibold text-[var(--blue-600)]">
                  {copy.accountedLabel}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 text-xs text-[var(--ink-500)]">
              <span>
                <bdi dir="ltr" className="font-bold text-[var(--navy-900)]">
                  {activeRoute.trailPct}
                </bdi>{" "}
                {copy.summaryGroupsLabel[0]}
              </span>
              <span>·</span>
              <span>
                <bdi dir="ltr" className="font-bold text-[var(--navy-900)]">
                  {activeRoute.opsPct}
                </bdi>{" "}
                {copy.summaryGroupsLabel[1]}
              </span>
              <span>·</span>
              <span>
                <bdi dir="ltr" className="font-bold text-[var(--navy-900)]">
                  {activeRoute.marginPct}
                </bdi>{" "}
                {copy.summaryGroupsLabel[2]}
              </span>
            </div>
          </div>

          {/* 8-Row Itemized Ledger */}
          <div className="sd-receipt lg:col-span-7">
            <div className="sd-receipt__head">
              <div>
                <b className="block text-base font-bold">
                  {activeRoute.ledgerTitle}
                </b>
                <span className="text-xs text-white/75">
                  {activeRoute.ledgerSub}
                </span>
              </div>
              <bdi
                dir="ltr"
                className="sd-mono rounded-full bg-white/15 px-3 py-1 text-xs font-semibold"
              >
                {activeRoute.refCode}
              </bdi>
            </div>

            <div className="sd-receipt__body divide-y divide-dashed divide-[var(--line)]">
              {activeRoute.items.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-12 items-center gap-3 py-3"
                >
                  <div className="col-span-1 flex justify-center">
                    <span
                      className="size-3.5 rounded-sm"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                  <div className="col-span-7">
                    <b className="block text-xs font-bold text-[var(--navy-900)] sm:text-sm">
                      {item.title}
                    </b>
                    <span className="block text-[11px] text-[var(--ink-500)] sm:text-xs">
                      {renderBdiText(item.desc)}
                    </span>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--ice-100)]">
                      <span
                        className="block h-full rounded-full"
                        style={{
                          width: `${item.pct}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                  <bdi
                    dir="ltr"
                    className="sd-mono col-span-2 text-end text-sm font-bold text-[var(--navy-900)]"
                  >
                    ${item.amountUsd}
                  </bdi>
                  <bdi
                    dir="ltr"
                    className="sd-mono col-span-2 text-end text-xs text-[var(--ink-500)]"
                  >
                    {item.pct.toFixed(1)}%
                  </bdi>
                </div>
              ))}
            </div>

            <div className="sd-receipt__total flex-wrap">
              <div className="max-w-md">
                <b className="block text-sm text-[var(--navy-900)]">
                  {activeRoute.ledgerTitle}
                </b>
                <span className="text-xs text-[var(--ink-500)]">
                  {activeRoute.footNote}
                </span>
              </div>
              <div className="flex items-baseline gap-4">
                <bdi dir="ltr" className="sd-mono text-2xl font-bold text-[var(--navy-900)]">
                  ${activeRoute.totalUsd.toLocaleString()}
                </bdi>
                <bdi dir="ltr" className="sd-mono text-xs font-bold text-[var(--blue-600)]">
                  100.0%
                </bdi>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Porter Wage & Insurance Commitment (Dark) */}
      <section className="sd-section sd-section--dark">
        <div className="sd-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <span className="sd-eyebrow">{copy.porterBand.eyebrow}</span>
              <h2 className="sd-h2 text-white">{copy.porterBand.title}</h2>
              <p className="sd-lead">{copy.porterBand.subtitle}</p>
            </div>

            <div className="sd-grid sd-g-2">
              {copy.porterBand.tiles.map((tile, idx) => {
                const Icon = porterIcons[idx % porterIcons.length];
                return (
                  <div
                    key={tile.title}
                    className="space-y-2 rounded-2xl border border-white/15 bg-white/5 p-5"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--glacier-500)]/15 text-[var(--glacier-400)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <b className="block text-sm font-bold text-white">
                      {tile.title}
                    </b>
                    <p className="text-xs leading-relaxed text-white/75">
                      {tile.desc}{" "}
                      {tile.placeholder && (
                        <span className="sd-placeholder ms-1">
                          {tile.placeholder}
                        </span>
                      )}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="sd-card--glass sd-card--pad-lg space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="sd-eyebrow">
                {renderBdiText(copy.porterBand.cardEyebrow)}
              </span>
              <span className="sd-proposed-flag">
                {copy.porterBand.cardAuditFlag}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <bdi dir="ltr" className="sd-mono text-4xl font-bold text-white">
                {copy.porterBand.cardAmount}
              </bdi>
              <span className="text-xs text-white/75">
                {copy.porterBand.cardSub}
              </span>
            </div>

            <div className="space-y-2.5 border-t border-white/15 pt-4">
              {copy.porterBand.cardRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span className="text-white/85">{row.label}</span>
                  {row.placeholder ? (
                    <span className="sd-placeholder">{row.value}</span>
                  ) : (
                    <span className="sd-mono font-bold text-[var(--glacier-400)]">
                      {row.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 border-t border-white/15 pt-3 text-xs text-white/75">
              <Info className="mt-0.5 size-4 shrink-0 text-[var(--glacier-400)]" />
              <span>{copy.porterBand.cardFoot}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Low-Quote Comparison Table */}
      <section className="sd-section sd-section--stone">
        <div className="sd-container space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="sd-eyebrow">{copy.comparison.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.comparison.title}
            </h2>
            <p className="sd-lead">{copy.comparison.subtitle}</p>
          </div>

          <div className="sd-card sd-card--elevated overflow-hidden rounded-3xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--line)]">
                    <th className="p-5 text-start font-bold text-[var(--navy-900)]">
                      {copy.comparison.colItem}
                    </th>
                    <th className="w-1/3 bg-[var(--snow)] p-5 text-start font-bold text-[var(--ink-700)]">
                      {copy.comparison.colLow}
                    </th>
                    <th className="w-1/3 bg-[var(--navy-900)] p-5 text-start font-bold text-white">
                      {renderBdiText(copy.comparison.colUs)}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {copy.comparison.rows.map((row) => (
                    <tr
                      key={row.item}
                      className="border-b border-dashed border-[var(--line)]"
                    >
                      <td className="p-4 font-bold text-[var(--navy-900)]">
                        {row.item}
                      </td>
                      <td className="bg-[var(--snow)]/60 p-4 text-xs text-[var(--ink-700)] sm:text-sm">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              row.lowKind === "x"
                                ? "bg-[var(--err-bg)] text-[var(--err-fg)]"
                                : "bg-[var(--ember-100)] text-[var(--ember-600)]"
                            }`}
                          >
                            {row.lowKind === "x" ? (
                              <X className="size-3" />
                            ) : (
                              "!"
                            )}
                          </span>
                          <span>{renderBdiText(row.low)}</span>
                        </span>
                      </td>
                      <td className="bg-[var(--glacier-100)]/45 p-4 text-xs font-semibold text-[var(--navy-900)] sm:text-sm">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              row.usKind === "ok"
                                ? "bg-[var(--glacier-500)] text-[var(--navy-900)]"
                                : "bg-[var(--ember-100)] text-[var(--ember-600)]"
                            }`}
                          >
                            {row.usKind === "ok" ? (
                              <Check className="size-3" />
                            ) : (
                              "i"
                            )}
                          </span>
                          <span>{renderBdiText(row.us)}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-[var(--navy-900)]">
                    <td className="bg-[var(--snow)] p-5">
                      <b className="block text-[var(--navy-900)]">
                        {copy.comparison.footTitle}
                      </b>
                      <span className="text-xs text-[var(--ink-500)]">
                        {copy.comparison.footSub}
                      </span>
                    </td>
                    <td className="bg-[var(--snow)] p-5">
                      <bdi
                        dir="ltr"
                        className="sd-mono block text-base font-bold text-[var(--navy-900)]"
                      >
                        {copy.comparison.footLowVal}
                      </bdi>
                      <span className="text-xs text-[var(--ink-500)]">
                        {copy.comparison.footLowSub}
                      </span>
                    </td>
                    <td className="bg-[var(--navy-900)] p-5 text-white">
                      <bdi dir="ltr" className="sd-mono block text-xl font-bold">
                        {copy.comparison.footUsVal}
                      </bdi>
                      <span className="text-xs text-white/75">
                        {copy.comparison.footUsSub}
                      </span>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="sd-card sd-card--pad space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <b className="text-sm text-[var(--navy-900)]">
                {renderBdiText(copy.comparison.excludedTitle)}
              </b>
              <Badge variant="pend">{copy.comparison.excludedBadge}</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              {copy.comparison.excludedItems.map((ex) => (
                <span key={ex} className="sd-chip text-xs">
                  {renderBdiText(ex)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Suggested Tipping Guide */}
      <section className="sd-container space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="sd-eyebrow">{copy.tipping.eyebrow}</span>
          <h2 className="sd-h2 text-[var(--navy-900)]">{copy.tipping.title}</h2>
          <p className="sd-lead">{copy.tipping.subtitle}</p>
        </div>

        <div className="sd-grid sd-g-3">
          {copy.tipping.cards.map((card) => (
            <article key={card.role} className="sd-card sd-card--pad flex flex-col gap-3">
              <span className="sd-eyebrow text-[11px]">{card.role}</span>
              <div className="flex items-baseline gap-2">
                <bdi
                  dir="ltr"
                  className="sd-mono text-2xl font-bold text-[var(--navy-900)]"
                >
                  {card.rate}
                </bdi>
                <span className="text-xs text-[var(--ink-500)]">{card.unit}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--ink-500)] sm:text-sm">
                {renderBdiText(card.desc)}
              </p>
              <div className="mt-auto border-t border-dashed border-[var(--line)] pt-2.5 text-xs text-[var(--ink-500)]">
                {renderBdiText(card.approx)}
              </div>
            </article>
          ))}
        </div>

        <div className="sd-sample-banner">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 size-4 shrink-0 text-[var(--blue-600)]" />
            <span className="text-xs leading-relaxed sm:text-sm">
              {renderBdiText(copy.tipping.note)}
            </span>
          </div>
          <Badge variant="verified">{copy.tipping.badge}</Badge>
        </div>
      </section>

      {/* 05 · 14-Day Price Lock & Authoritative USD vs Display-Only ILS */}
      <section className="sd-section sd-section--sunk">
        <div className="sd-container sd-grid sd-g-2">
          <div className="sd-card sd-card--pad-lg flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.lockFx.lockEyebrow}</span>
              <Badge variant="ok">
                <bdi dir="ltr">{copy.lockFx.lockRef}</bdi>
              </Badge>
            </div>
            <h3 className="sd-h3 text-[var(--navy-900)]">
              {copy.lockFx.lockTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-500)]">
              {copy.lockFx.lockText}
            </p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap gap-2">
                {copy.lockFx.lockBadges.map((b) => (
                  <Badge key={b} variant="pend">
                    {b}
                  </Badge>
                ))}
              </div>
              <span className="sd-proposed-flag">
                {copy.lockFx.lockProposed}
              </span>
            </div>
          </div>

          <div className="sd-card sd-card--pad-lg flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="sd-eyebrow">{copy.lockFx.fxEyebrow}</span>
              <Badge variant="navy">{copy.lockFx.fxBadge}</Badge>
            </div>
            <h3 className="sd-h3 text-[var(--navy-900)]">
              {copy.lockFx.fxTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-500)]">
              {copy.lockFx.fxText}
            </p>

            <div className="mt-auto space-y-3 rounded-2xl border border-dashed border-[var(--stone-300)] bg-[var(--snow)] p-4">
              <div className="flex items-center justify-between gap-3 border-b border-dashed border-[var(--line)] pb-3">
                <div>
                  <b className="block text-xs font-bold text-[var(--navy-900)]">
                    {copy.lockFx.fxAuthLabel}
                  </b>
                  <span className="text-[11px] text-[var(--ink-500)]">
                    {copy.lockFx.fxAuthSub}
                  </span>
                </div>
                <bdi
                  dir="ltr"
                  className="sd-mono text-lg font-bold text-[var(--navy-900)]"
                >
                  {copy.lockFx.fxAuthVal}
                </bdi>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <b className="block text-xs font-bold text-[var(--navy-900)]">
                    {copy.lockFx.fxIlsLabel}
                  </b>
                  <span className="text-[11px] text-[var(--ink-500)]">
                    {copy.lockFx.fxIlsSub}
                  </span>
                </div>
                <span className="sd-placeholder">
                  {copy.lockFx.fxIlsPlaceholder}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Payment Schedule Strip */}
      <section className="sd-container space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="sd-eyebrow">{copy.schedule.eyebrow}</span>
            <h2 className="sd-h2 text-[var(--navy-900)]">
              {copy.schedule.title}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-500)]">
            <span>{copy.schedule.subtitleNote}</span>
            <span className="sd-proposed-flag">{badges.openDecision}</span>
          </div>
        </div>

        <div className="sd-grid sd-g-3">
          {copy.schedule.plans.map((plan) => {
            const active = selectedPlanId === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`sd-card relative flex cursor-pointer flex-col gap-3 p-6 text-start transition ${
                  active
                    ? "border-2 border-[var(--navy-900)] shadow-lg"
                    : "hover:border-[var(--navy-900)]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <Badge variant={active ? "ok" : "pend"}>{plan.badge}</Badge>
                  {active && (
                    <span className="flex size-6 items-center justify-center rounded-full bg-[var(--navy-900)] text-white">
                      <Check className="size-3.5" />
                    </span>
                  )}
                </div>
                <h3 className="sd-h3 text-[var(--navy-900)]">{plan.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {plan.desc}
                </p>

                <div className="mt-auto w-full space-y-2 border-t border-dashed border-[var(--line)] pt-3 text-xs">
                  {plan.steps.map((st) => (
                    <div
                      key={st.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-[var(--ink-700)]">{st.label}</span>
                      <bdi dir="ltr" className="sd-mono font-bold text-[var(--navy-900)]">
                        {st.amount}
                      </bdi>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--line)] pt-2 font-bold text-[var(--navy-900)]">
                    <span>{plan.totalLabel}</span>
                    <bdi dir="ltr" className="sd-mono">
                      {plan.totalVal}
                    </bdi>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="sd-container">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--navy-900)] text-white shadow-xl">
          <Image
            src={photoUrl("snowRidge", 1400)}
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
                href={`/${locale}/trip-builder`}
                className="sd-btn sd-btn--ember sd-btn--lg"
              >
                <span>{copy.cta.btnBuilder}</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/rules`}
                className="sd-btn sd-btn--glass sd-btn--lg"
              >
                {copy.cta.btnRules}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
