"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Mountain,
  Send,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import type { PriceCalculationResult } from "@/features/pricing/pricing-engine";
import { Button } from "@/components/ui/button";
import {
  BuilderStep,
  TripBuilderCopy,
  TripOption,
} from "@/features/trip-builder/trip-builder-copy";

interface BuilderLiveSummaryProps {
  currentTrip: TripOption | undefined;
  travelersCount: number;
  calculation: PriceCalculationResult;
  pricingError: string | null;
  activeStep: BuilderStep;
  quoteSubmitted: boolean;
  locale: Locale;
  copy: TripBuilderCopy;
  onGoToStep: (step: BuilderStep) => void;
  onScrollToForm: () => void;
}

export function BuilderLiveSummary({
  currentTrip,
  travelersCount,
  calculation,
  pricingError,
  activeStep,
  quoteSubmitted,
  locale,
  copy,
  onGoToStep,
  onScrollToForm,
}: BuilderLiveSummaryProps) {
  const isHe = locale === "he";
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const depositPercent = currentTrip?.depositPercent ?? 20;
  const depositCents = Math.round(
    (calculation.netTotal.amountCents * depositPercent) / 100,
  );

  const summaryBody = (
    <>
      {/* Selected Trip Preview Banner */}
      {currentTrip && (
        <div className="mb-5 flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/6 p-3">
          {currentTrip.imageUrl && (
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={currentTrip.imageUrl}
                alt={isHe ? currentTrip.titleHe : currentTrip.titleEn}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <span className="block text-[10px] font-bold tracking-wider uppercase text-[var(--glacier-highlight)]">
              {isHe
                ? currentTrip.destination.nameHe
                : currentTrip.destination.nameEn}
            </span>
            <h3 className="truncate text-sm font-bold text-white">
              {isHe ? currentTrip.titleHe : currentTrip.titleEn}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3 text-[var(--glacier)]" />
                {calculation.durationDays} {copy.summary.daysUnit}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="size-3 text-[var(--glacier)]" />
                {travelersCount} {copy.summary.travelersUnit}
              </span>
              {currentTrip.maxAltitudeMeters && (
                <span className="inline-flex items-center gap-1">
                  <Mountain className="size-3 text-[var(--glacier)]" />
                  {currentTrip.maxAltitudeMeters.toLocaleString()}m
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Discount Pill */}
      {calculation.totalDiscountAmount.amountCents > 0 && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--glacier)]/30 bg-[var(--glacier)]/12 px-3.5 py-2 text-xs">
          <span className="font-semibold text-[var(--glacier-highlight)]">
            {calculation.appliedRuleSummary}
          </span>
          <span className="shrink-0 font-mono font-bold text-white">
            -{formatMoney(calculation.totalDiscountAmount, locale)}
          </span>
        </div>
      )}

      {/* Line Items */}
      <div className="space-y-2.5 border-b border-white/12 pb-4 text-xs">
        <span className="block text-[10px] font-bold tracking-wider uppercase text-slate-400">
          {copy.summary.lineItemsHeading}
        </span>
        {calculation.lineItems.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-4"
          >
            <span className="leading-snug text-slate-200">{item.label}</span>
            <span className="shrink-0 font-mono font-semibold text-white">
              {formatMoney(item.totalPrice, locale)}
            </span>
          </div>
        ))}
      </div>

      {/* Subtotals */}
      <div className="space-y-2 border-b border-white/12 py-4 text-xs">
        <div className="flex justify-between text-slate-300">
          <span>{copy.summary.baseSubtotal}</span>
          <span className="font-mono font-semibold text-white">
            {formatMoney(calculation.baseSubtotal, locale)}
          </span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>{copy.summary.addonsSubtotal}</span>
          <span className="font-mono font-semibold text-white">
            {formatMoney(calculation.addonsSubtotal, locale)}
          </span>
        </div>
        {calculation.seasonalSurcharge.amountCents > 0 && (
          <div className="flex justify-between text-sky-200">
            <span>{copy.summary.seasonalSurcharge}</span>
            <span className="font-mono font-semibold">
              +{formatMoney(calculation.seasonalSurcharge, locale)}
            </span>
          </div>
        )}
        {calculation.totalDiscountAmount.amountCents > 0 && (
          <div className="flex justify-between font-semibold text-[var(--glacier-highlight)]">
            <span>{copy.summary.discountsLabel}</span>
            <span className="font-mono">
              -{formatMoney(calculation.totalDiscountAmount, locale)}
            </span>
          </div>
        )}
      </div>

      {/* Grand Total */}
      <div className="py-5">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <span className="block text-[11px] font-bold tracking-wider uppercase text-slate-300">
              {copy.summary.totalUsdLabel}
            </span>
            <span className="mt-0.5 block text-xs text-slate-400">
              {formatMoney(calculation.perPersonTotal, locale)}{" "}
              {copy.summary.perPersonSuffix}
            </span>
          </div>
          <div className="text-end">
            <span className="font-mono text-3xl font-black text-[var(--glacier-highlight)]">
              {formatMoney(calculation.netTotal, locale)}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-white/6 px-3 py-2 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-[var(--glacier)]" />
            {copy.summary.depositLabel} ({depositPercent}%):
          </span>
          <span className="font-mono font-bold text-white">
            {formatMoney(createMoney(depositCents, "USD"), locale)}
          </span>
        </div>
      </div>

      {/* Action CTA */}
      {activeStep < 4 ? (
        <Button
          type="button"
          disabled={Boolean(pricingError)}
          onClick={() => onGoToStep(4)}
          className="h-12 w-full rounded-full bg-[var(--glacier)] text-sm font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
        >
          <Send className="size-4" />
          <span>{copy.summary.jumpToReviewBtn}</span>
        </Button>
      ) : (
        <div className="rounded-xl border border-white/12 bg-white/6 p-3 text-center text-xs text-slate-200">
          {copy.summary.completeLeftHint}
        </div>
      )}

      <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-400">
        {copy.summary.noDepositFootnote}
      </p>
    </>
  );

  return (
    <>
      {/* Desktop Sticky Dark Summary */}
      <aside className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
        <div className="builder-summary-dark p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-slate-300">
              {copy.summary.title}
            </h2>
            <span className="rounded-full border border-[var(--glacier)]/35 bg-[var(--glacier)]/12 px-2.5 py-0.5 text-[10px] font-bold text-[var(--glacier-highlight)]">
              {copy.summary.provisionalBadge}
            </span>
          </div>
          {summaryBody}
        </div>
      </aside>

      {/* Mobile Compact Bottom Bar + Expandable Drawer */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        {mobileExpanded && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-[var(--glacier)]/30 bg-[var(--navy)] px-4 pt-4 pb-5 text-white shadow-2xl">
            <div className="mx-auto max-w-2xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-wider uppercase text-[var(--glacier-highlight)]">
                  {copy.summary.title}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(false)}
                  aria-label={copy.summary.mobileCollapseLabel}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white"
                >
                  <X className="size-3.5" />
                  <span>{copy.summary.mobileCollapseLabel}</span>
                </button>
              </div>
              {summaryBody}
            </div>
          </div>
        )}

        <div className="border-t border-white/15 bg-[var(--navy)]/96 px-4 py-3 text-white backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              className="flex items-center gap-2.5 text-start"
            >
              <div>
                <span className="block text-[10px] font-bold tracking-wider uppercase text-slate-300">
                  {copy.summary.totalUsdLabel}
                </span>
                <span className="font-mono text-lg font-black text-[var(--glacier-highlight)]">
                  {formatMoney(calculation.netTotal, locale)}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-200">
                {mobileExpanded ? (
                  <ChevronDown className="size-3.5" />
                ) : (
                  <ChevronUp className="size-3.5" />
                )}
                <span>
                  {mobileExpanded
                    ? copy.summary.mobileCollapseLabel
                    : copy.summary.mobileExpandLabel}
                </span>
              </span>
            </button>

            {activeStep < 4 ? (
              <Button
                type="button"
                disabled={Boolean(pricingError)}
                onClick={() => {
                  setMobileExpanded(false);
                  onGoToStep((activeStep + 1) as BuilderStep);
                }}
                className="h-10 shrink-0 rounded-full bg-[var(--glacier)] px-5 text-xs font-extrabold text-[var(--navy)]"
              >
                <span>
                  {activeStep === 3
                    ? copy.summary.mobileReviewBtn
                    : copy.summary.mobileNextBtn}
                </span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Button>
            ) : !quoteSubmitted ? (
              <Button
                type="button"
                onClick={() => {
                  setMobileExpanded(false);
                  onScrollToForm();
                }}
                className="h-10 shrink-0 rounded-full bg-[var(--glacier)] px-5 text-xs font-extrabold text-[var(--navy)]"
              >
                {copy.summary.mobileFormBtn}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
