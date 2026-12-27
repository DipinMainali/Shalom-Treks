"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Lock,
  Mountain,
  ReceiptText,
  Send,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import {
  CurrencyCode,
  createMoney,
  formatMoney,
} from "@/lib/money/currency";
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
  selectedCurrency?: CurrencyCode;
  calculation: PriceCalculationResult;
  pricingError: string | null;
  disableContinue?: boolean;
  activeStep: BuilderStep;
  quoteSubmitted: boolean;
  locale: Locale;
  copy: TripBuilderCopy;
  onGoToStep: (step: BuilderStep) => void;
  onScrollToForm: () => void;
  onRemoveAddon?: (slug: string) => void;
  onClearAddons?: () => void;
}

export function BuilderLiveSummary({
  currentTrip,
  travelersCount,
  selectedCurrency = "USD",
  calculation,
  pricingError,
  disableContinue = false,
  activeStep,
  quoteSubmitted,
  locale,
  copy,
  onGoToStep,
  onScrollToForm,
  onRemoveAddon,
  onClearAddons,
}: BuilderLiveSummaryProps) {
  const isHe = locale === "he";
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const depositPercent = currentTrip?.depositPercent ?? 20;
  const showDepositPreview =
    depositPercent > 0 && currentTrip?.bookingMode !== "ENQUIRY_ONLY";
  const depositCents = Math.round(
    (calculation.netTotal.amountCents * depositPercent) / 100,
  );

  const summaryBody = (
    <div className="sd-receipt border-0 shadow-none">
      {/* Selected Trip Preview Banner */}
      {currentTrip && (
        <div className="m-4 flex items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-3">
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
            <span className="block text-[10px] font-bold tracking-wider uppercase text-[var(--blue-600)]">
              {isHe
                ? currentTrip.destination.nameHe
                : currentTrip.destination.nameEn}
            </span>
            <h3 className="truncate text-sm font-bold text-[var(--navy-900)]">
              {isHe ? currentTrip.titleHe : currentTrip.titleEn}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-[var(--ink-500)]">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3 text-[var(--blue-600)]" />
                {calculation.durationDays} {copy.summary.daysUnit}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="size-3 text-[var(--blue-600)]" />
                {travelersCount} {copy.summary.travelersUnit}
              </span>
              {currentTrip.maxAltitudeMeters && (
                <span className="sd-mono inline-flex items-center gap-1">
                  <Mountain className="size-3 text-[var(--blue-600)]" />
                  <bdi dir="ltr">{currentTrip.maxAltitudeMeters.toLocaleString()} m</bdi>
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Discount Pill */}
      {calculation.totalDiscountAmount.amountCents > 0 && (
        <div className="mx-4 mb-2 flex items-center justify-between gap-3 rounded-xl border border-[var(--ok-bd)] bg-[var(--ok-bg)] px-3.5 py-2 text-xs">
          <span className="font-semibold text-[var(--blue-600)]">
            {calculation.appliedRuleSummary}
          </span>
          <bdi dir="ltr" className="sd-mono shrink-0 font-bold text-[var(--navy-900)]">
            -{formatMoney(calculation.totalDiscountAmount, locale)}
          </bdi>
        </div>
      )}

      {/* Line Items with Fine-Grained Deselection */}
      <div className="sd-receipt__body">
        <div className="flex items-center justify-between gap-2 pb-1">
          <span className="sd-receipt__group p-0">
            {copy.summary.lineItemsHeading}
          </span>
          {!quoteSubmitted &&
            onClearAddons &&
            calculation.lineItems.some((i) => i.type === "ADDON") && (
              <button
                type="button"
                onClick={onClearAddons}
                className="text-[11px] font-bold text-[var(--err-fg)] underline"
              >
                {copy.summary.clearAddonsLink}
              </button>
            )}
        </div>

        {calculation.lineItems.map((item) => {
          const isAddon =
            item.type === "ADDON" && item.id.startsWith("addon-");
          const addonSlug = isAddon ? item.id.replace(/^addon-/, "") : "";

          return (
            <div
              key={item.id}
              className="sd-receipt__line sd-receipt__line--inc items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                {(item.type === "BASE_TRIP" || item.type === "EXTRA_DAYS") && (
                  <span className="shrink-0 rounded bg-[var(--glacier-100)] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[var(--blue-600)]">
                    {copy.summary.coreItemBadge}
                  </span>
                )}
                <span className="truncate text-xs text-[var(--ink-900)]">
                  {item.label}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <bdi dir="ltr" className="sd-mono text-xs">
                  {formatMoney(item.totalPrice, locale)}
                </bdi>
                {isAddon && !quoteSubmitted && onRemoveAddon && (
                  <button
                    type="button"
                    aria-label={`${copy.summary.removeItemAria}: ${item.label}`}
                    onClick={() => onRemoveAddon(addonSlug)}
                    className="flex size-5 items-center justify-center rounded-full bg-[var(--snow)] text-[var(--ink-700)] transition hover:bg-[var(--err-bg)] hover:text-[var(--err-fg)]"
                  >
                    <X className="size-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Subtotals */}
        <div className="mt-2 space-y-1.5 pt-2 text-xs">
          <div className="flex justify-between text-[var(--ink-500)]">
            <span>{copy.summary.baseSubtotal}</span>
            <bdi dir="ltr" className="sd-mono font-semibold text-[var(--navy-900)]">
              {formatMoney(calculation.baseSubtotal, locale)}
            </bdi>
          </div>
          <div className="flex justify-between text-[var(--ink-500)]">
            <span>{copy.summary.addonsSubtotal}</span>
            <bdi dir="ltr" className="sd-mono font-semibold text-[var(--navy-900)]">
              {formatMoney(calculation.addonsSubtotal, locale)}
            </bdi>
          </div>
          {calculation.seasonalSurcharge.amountCents > 0 && (
            <div className="flex justify-between text-[var(--blue-600)]">
              <span>{copy.summary.seasonalSurcharge}</span>
              <bdi dir="ltr" className="sd-mono font-semibold">
                +{formatMoney(calculation.seasonalSurcharge, locale)}
              </bdi>
            </div>
          )}
          {calculation.totalDiscountAmount.amountCents > 0 && (
            <div className="flex justify-between font-semibold text-[var(--blue-600)]">
              <span>{copy.summary.discountsLabel}</span>
              <bdi dir="ltr" className="sd-mono">
                -{formatMoney(calculation.totalDiscountAmount, locale)}
              </bdi>
            </div>
          )}
        </div>

        <div className="sd-receipt__group mt-2">
          {copy.summary.receiptNotIncludedLabel}
        </div>
        <div className="sd-receipt__line sd-receipt__line--opt border-b-0 text-xs">
          <span>{copy.summary.receiptInsuranceLabel}</span>
          <span className="sd-mono">{copy.summary.receiptInsuranceVal}</span>
        </div>
      </div>

      {/* Grand Total */}
      <div className="sd-receipt__total">
        <div>
          <span className="block text-[11px] font-bold tracking-wider uppercase text-[var(--ink-500)]">
            {copy.summary.totalUsdLabel}
          </span>
          <span className="mt-0.5 block text-xs text-[var(--ink-500)]">
            <bdi dir="ltr" className="sd-mono">
              {formatMoney(calculation.perPersonTotal, locale)}
            </bdi>{" "}
            {copy.summary.perPersonSuffix}
          </span>
        </div>
        <bdi dir="ltr" className="sd-mono">
          {formatMoney(calculation.netTotal, locale)}
        </bdi>
      </div>

      <div className="space-y-3 bg-[var(--snow)] px-5 pb-5">
        {showDepositPreview && (
          <div className="flex items-center justify-between rounded-xl border border-[var(--ok-bd)] bg-[var(--glacier-100)] px-3 py-2 text-[11px] text-[var(--navy-900)]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="size-3.5 text-[var(--blue-600)]" />
              {copy.summary.depositLabel} ({depositPercent}%):
            </span>
            <bdi dir="ltr" className="sd-mono font-bold text-[var(--blue-600)]">
              {formatMoney(createMoney(depositCents, "USD"), locale)}
            </bdi>
          </div>
        )}

        <p
          className={`rounded-xl border px-3 py-2 text-[11px] leading-relaxed ${
            selectedCurrency !== "USD"
              ? "border-[var(--glacier-500)] bg-[var(--glacier-100)] text-[var(--navy-900)]"
              : "border-[var(--line)] bg-white text-[var(--ink-500)]"
          }`}
        >
          {copy.summary.fxPolicyNote}
        </p>

        {/* Action CTA */}
        {activeStep < 4 ? (
          <Button
            type="button"
            variant="ember"
            disabled={Boolean(pricingError) || disableContinue}
            onClick={() => onGoToStep(4)}
            className="h-12 w-full rounded-full text-sm font-extrabold shadow-[var(--sh-ember)]"
          >
            <Send className="size-4" />
            <span>{copy.summary.jumpToReviewBtn}</span>
          </Button>
        ) : (
          <div className="rounded-xl border border-[var(--line)] bg-white p-3 text-center text-xs text-[var(--ink-700)]">
            {copy.summary.completeLeftHint}
          </div>
        )}

        <p className="text-center text-[11px] leading-relaxed text-[var(--ink-500)]">
          {copy.summary.noDepositFootnote}
        </p>
      </div>
      <div className="sd-receipt__edge" />
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Summit Dawn Receipt */}
      <aside className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
        <div className="sd-receipt">
          <div className="sd-receipt__head">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--glacier-500)]/20 text-[var(--glacier-400)]">
                <ReceiptText className="size-4" />
              </span>
              <div>
                <h2 className="text-xs font-extrabold tracking-wider uppercase text-white">
                  {copy.summary.title}
                </h2>
                <span className="text-[11px] text-white/70">
                  {copy.summary.provisionalBadge}
                </span>
              </div>
            </div>
            <span className="sd-badge sd-badge--verified">
              <Lock className="size-3" />
              {copy.summary.receiptLockedBadge}
            </span>
          </div>
          {summaryBody}
        </div>
      </aside>

      {/* Mobile Compact Bottom Bar + Expandable Drawer */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        {mobileExpanded && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-[var(--line)] bg-[var(--snow)] px-4 pt-4 pb-5 shadow-2xl">
            <div className="mx-auto max-w-2xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-wider uppercase text-[var(--navy-900)]">
                  {copy.summary.title}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(false)}
                  aria-label={copy.summary.mobileCollapseLabel}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs font-bold text-[var(--navy-900)]"
                >
                  <X className="size-3.5" />
                  <span>{copy.summary.mobileCollapseLabel}</span>
                </button>
              </div>
              {summaryBody}
            </div>
          </div>
        )}

        <div className="border-t border-white/15 bg-[var(--navy-900)]/96 px-4 py-3 text-white backdrop-blur-md">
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
                <bdi
                  dir="ltr"
                  className="sd-mono text-lg font-bold text-[var(--glacier-400)]"
                >
                  {formatMoney(calculation.netTotal, locale)}
                </bdi>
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
                variant="ember"
                disabled={Boolean(pricingError) || disableContinue}
                onClick={() => {
                  setMobileExpanded(false);
                  onGoToStep((activeStep + 1) as BuilderStep);
                }}
                className="h-10 shrink-0 rounded-full px-5 text-xs font-extrabold"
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
                variant="ember"
                onClick={() => {
                  setMobileExpanded(false);
                  onScrollToForm();
                }}
                className="h-10 shrink-0 rounded-full px-5 text-xs font-extrabold"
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
