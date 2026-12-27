"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Coffee,
  FileCheck2,
  Lock,
  Pencil,
  Plus,
  Send,
  ShieldAlert,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { formatMoney } from "@/lib/money/currency";
import type { PriceCalculationResult } from "@/features/pricing/pricing-engine";
import type { QuoteSnapshot } from "@/features/trip-builder/schemas/trip-builder.schema";
import { Button } from "@/components/ui/button";
import { ISOMETRIC_ART } from "@/features/trip-builder/isometric-art";
import {
  BuilderStep,
  BuilderTravelMode,
  TripBuilderCopy,
  TripOption,
} from "@/features/trip-builder/trip-builder-copy";

interface StepReviewQuoteProps {
  currentTrip: TripOption | undefined;
  travelMode: BuilderTravelMode;
  preferredDate: string;
  travelersCount: number;
  selectedAddonsCount: number;
  calculation: PriceCalculationResult;
  pricingError: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes: string;
  whatsappConsent: boolean;
  formError: string | null;
  isPending: boolean;
  quoteSnapshot: QuoteSnapshot | null;
  locale: Locale;
  copy: TripBuilderCopy;
  onJumpToStep: (step: BuilderStep) => void;
  onRemoveAddon?: (slug: string) => void;
  onClearAddons?: () => void;
  onChangeName: (v: string) => void;
  onChangeEmail: (v: string) => void;
  onChangePhone: (v: string) => void;
  onChangeNotes: (v: string) => void;
  onChangeConsent: (v: boolean) => void;
  onSubmitQuote: (e: React.FormEvent) => void;
  onResetQuote: () => void;
}

export function StepReviewQuote({
  currentTrip,
  travelMode,
  preferredDate,
  travelersCount,
  selectedAddonsCount,
  calculation,
  pricingError,
  customerName,
  customerEmail,
  customerPhone,
  notes,
  whatsappConsent,
  formError,
  isPending,
  quoteSnapshot,
  locale,
  copy,
  onJumpToStep,
  onRemoveAddon,
  onClearAddons,
  onChangeName,
  onChangeEmail,
  onChangePhone,
  onChangeNotes,
  onChangeConsent,
  onSubmitQuote,
  onResetQuote,
}: StepReviewQuoteProps) {
  const isHe = locale === "he";

  function appendNoteSnippet(snippet: string) {
    const trimmed = notes.trim();
    if (trimmed.includes(snippet)) return;
    onChangeNotes(trimmed ? `${trimmed}\n• ${snippet}` : `• ${snippet}`);
  }

  if (quoteSnapshot) {
    const validUntilFormatted = new Intl.DateTimeFormat(
      isHe ? "he-IL" : "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      },
    ).format(new Date(quoteSnapshot.validUntil));

    const canProceedToBooking = currentTrip?.bookingMode !== "ENQUIRY_ONLY";

    return (
      <section className="sd-card overflow-hidden">
        <div
          className="px-6 py-8 text-center text-white sm:px-8"
          style={{ background: "var(--grad-dawn)" }}
        >
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-[var(--glacier-400)] text-[var(--navy-950)] shadow-[var(--sh-glacier)]">
            <FileCheck2 className="size-8" />
          </div>
          <h2 className="sd-h2 text-white">
            {copy.step4.submittedTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-white/85">
            {copy.step4.submittedDesc}
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="sd-receipt mx-auto max-w-md">
            <div className="sd-receipt__head">
              <div>
                <span className="block text-[11px] font-bold tracking-wider uppercase text-[var(--glacier-400)]">
                  {copy.step4.quoteReferenceLabel}
                </span>
                <bdi
                  dir="ltr"
                  className="sd-mono mt-1 inline-block text-2xl font-bold text-white"
                >
                  {quoteSnapshot.quoteReference}
                </bdi>
              </div>
              <span className="sd-badge sd-badge--verified">
                <Lock className="size-3" />
                {copy.summary.receiptLockedBadge}
              </span>
            </div>

            <div className="sd-receipt__body">
              <div className="sd-receipt__line">
                <span className="text-[var(--ink-500)]">
                  {copy.step4.validUntilLabel}
                </span>
                <span className="sd-mono font-semibold text-[var(--navy-900)]">
                  {validUntilFormatted}
                </span>
              </div>
            </div>

            <div className="sd-receipt__total">
              <span className="text-sm font-bold text-[var(--navy-900)]">
                {copy.step4.lockedTotalConfirmLabel}
              </span>
              <bdi dir="ltr" className="sd-mono">
                {formatMoney(quoteSnapshot.calculation.netTotal, locale)}
              </bdi>
            </div>
            <div className="sd-receipt__edge" />
          </div>

          <div className="mx-auto mt-6 flex max-w-lg flex-col gap-3">
            <Link
              href={`/${locale}/quotes/${quoteSnapshot.quoteReference}`}
              className="sd-btn sd-btn--ember sd-btn--lg sd-btn--block"
            >
              <span>{copy.step4.openQuoteBtn}</span>
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>

            {canProceedToBooking ? (
              <Link
                href={`/${locale}/booking/${quoteSnapshot.quoteReference}`}
                className="sd-btn sd-btn--navy sd-btn--lg sd-btn--block"
              >
                <ShieldCheck className="size-4 text-[var(--glacier-400)]" />
                <span>{copy.step4.proceedBookingBtn}</span>
              </Link>
            ) : (
              <p className="text-center text-xs text-[var(--ink-500)]">
                {copy.step4.customEnquiryNote}
              </p>
            )}

            <Link
              href={`/${locale}/portal`}
              className="sd-btn sd-btn--outline sd-btn--block"
            >
              <span>{copy.step4.portalLinkBtn}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>

            <Button
              type="button"
              variant="ghost"
              onClick={onResetQuote}
              className="h-10 rounded-full text-xs font-bold text-[var(--blue-600)]"
            >
              {copy.step4.buildAnotherBtn}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sd-card space-y-6 p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <span className="sd-eyebrow">
            {copy.stepWord} 4 {copy.stepOfTotal}
          </span>
          <h2 className="sd-h2 mt-2 text-[var(--navy-900)]">
            {copy.steps[4].title}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--ink-500)] sm:text-sm">
            {copy.steps[4].description}
          </p>
        </div>

        <div className="hidden w-40 shrink-0 sm:block">
          <Image
            src={ISOMETRIC_ART.reviewQuote}
            alt=""
            width={168}
            height={140}
            unoptimized
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Editable Summary Tiles */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/60 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-[var(--secondary-text)]">
              {copy.step4.routeTileLabel}
            </span>
            <button
              type="button"
              onClick={() => onJumpToStep(1)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--mountain-blue)] hover:underline"
            >
              <Pencil className="size-3" />
              {copy.step4.editBtn}
            </button>
          </div>
          <p className="mt-1.5 text-xs font-bold text-[var(--navy)]">
            {currentTrip
              ? isHe
                ? currentTrip.titleHe
                : currentTrip.titleEn
              : "—"}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/60 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-[var(--secondary-text)]">
              {copy.step4.partyTileLabel}
            </span>
            <button
              type="button"
              onClick={() => onJumpToStep(2)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--mountain-blue)] hover:underline"
            >
              <Pencil className="size-3" />
              {copy.step4.editBtn}
            </button>
          </div>
          <p className="mt-1.5 text-xs font-bold text-[var(--navy)]">
            {travelersCount} {copy.summary.travelersUnit} ·{" "}
            {calculation.durationDays} {copy.summary.daysUnit}
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--secondary-text)]">
            {travelMode === "FIXED"
              ? copy.step4.fixedDepartureTag
              : copy.step4.privateDatesTag}
            {preferredDate ? ` · ${preferredDate}` : ""}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/60 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-[var(--secondary-text)]">
              {copy.step4.addonsTileLabel}
            </span>
            <button
              type="button"
              onClick={() => onJumpToStep(3)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--mountain-blue)] hover:underline"
            >
              <Pencil className="size-3" />
              {copy.step4.editBtn}
            </button>
          </div>
          <p className="mt-1.5 text-xs font-bold text-[var(--navy)]">
            {selectedAddonsCount} {copy.step3.selectedCountSuffix}
          </p>
        </div>
      </div>

      {/* Summit Dawn Honest Price Receipt Breakdown */}
      <div className="sd-receipt">
        <div className="sd-receipt__head">
          <div>
            <h3 className="text-sm font-bold text-white">
              {copy.step4.breakdownHeading}
            </h3>
            <span className="mt-0.5 block text-[11px] text-white/70">
              {travelersCount} {copy.summary.travelersUnit} ·{" "}
              {calculation.durationDays} {copy.summary.daysUnit}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onClearAddons &&
              calculation.lineItems.some((i) => i.type === "ADDON") && (
                <button
                  type="button"
                  onClick={onClearAddons}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white transition hover:bg-white/20"
                >
                  {copy.step4.clearAddonsLink}
                </button>
              )}
            <span className="sd-badge sd-badge--verified">
              <Lock className="size-3" />
              {copy.summary.receiptLockedBadge}
            </span>
          </div>
        </div>

        <div className="sd-receipt__body">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-[var(--line)] text-[11px] font-bold uppercase text-[var(--ink-500)]">
                <tr>
                  <th className="py-2 pe-3 text-start">{copy.step4.colItem}</th>
                  <th className="px-2 py-2 text-center">{copy.step4.colQty}</th>
                  <th className="px-2 py-2 text-end">{copy.step4.colUnit}</th>
                  <th className="py-2 ps-3 text-end">
                    {copy.step4.colSubtotal}
                  </th>
                  <th className="w-8 py-2" aria-label={copy.step4.removeItemAria} />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {calculation.lineItems.map((item) => {
                  const isAddon =
                    item.type === "ADDON" && item.id.startsWith("addon-");
                  const addonSlug = isAddon
                    ? item.id.replace(/^addon-/, "")
                    : "";
                  return (
                    <tr key={item.id}>
                      <td className="py-2.5 pe-3 font-medium text-[var(--navy-900)]">
                        <span className="inline-flex items-center gap-2">
                          {(item.type === "BASE_TRIP" ||
                            item.type === "EXTRA_DAYS") && (
                            <span className="sd-badge sd-badge--ok text-[10px]">
                              {copy.step4.coreItemBadge}
                            </span>
                          )}
                          <span>{item.label}</span>
                        </span>
                      </td>
                      <td className="sd-mono px-2 py-2.5 text-center text-[var(--ink-500)]">
                        {item.quantity}
                      </td>
                      <td
                        dir="ltr"
                        className="sd-mono px-2 py-2.5 text-end text-[var(--ink-500)]"
                      >
                        {formatMoney(item.unitPrice, locale)}
                      </td>
                      <td
                        dir="ltr"
                        className="sd-mono py-2.5 ps-3 text-end font-bold text-[var(--blue-600)]"
                      >
                        {formatMoney(item.totalPrice, locale)}
                      </td>
                      <td className="py-2.5 ps-2 text-end">
                        {isAddon && onRemoveAddon && (
                          <button
                            type="button"
                            aria-label={`${copy.step4.removeItemAria}: ${item.label}`}
                            onClick={() => onRemoveAddon(addonSlug)}
                            className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--snow)] text-[var(--navy-900)] transition hover:bg-[var(--err-bg)] hover:text-[var(--err-fg)]"
                          >
                            <X className="size-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-3 space-y-1.5 border-t border-[var(--line)] pt-3 text-xs">
            <div className="flex justify-between text-[var(--ink-500)]">
              <span>{copy.step4.baseSubtotalLabel}</span>
              <bdi dir="ltr" className="sd-mono font-semibold text-[var(--navy-900)]">
                {formatMoney(calculation.baseSubtotal, locale)}
              </bdi>
            </div>
            {calculation.addonsSubtotal.amountCents > 0 && (
              <div className="flex justify-between text-[var(--ink-500)]">
                <span>{copy.step4.addonsSubtotalLabel}</span>
                <bdi dir="ltr" className="sd-mono font-semibold text-[var(--navy-900)]">
                  {formatMoney(calculation.addonsSubtotal, locale)}
                </bdi>
              </div>
            )}
            {calculation.seasonalSurcharge.amountCents > 0 && (
              <div className="flex justify-between text-[var(--blue-600)]">
                <span>{copy.step4.seasonalSurchargeLabel}</span>
                <bdi dir="ltr" className="sd-mono font-semibold">
                  +{formatMoney(calculation.seasonalSurcharge, locale)}
                </bdi>
              </div>
            )}
            {calculation.totalDiscountAmount.amountCents > 0 && (
              <div className="flex justify-between font-semibold text-[var(--blue-600)]">
                <span>
                  {copy.step4.discountSavingsLabel}
                  {calculation.appliedRuleSummary
                    ? ` (${calculation.appliedRuleSummary})`
                    : ""}
                </span>
                <bdi dir="ltr" className="sd-mono">
                  -{formatMoney(calculation.totalDiscountAmount, locale)}
                </bdi>
              </div>
            )}
          </div>
        </div>

        <div className="sd-receipt__total">
          <div>
            <span className="block text-sm font-bold text-[var(--navy-900)]">
              {copy.step4.lockedTotalLabel}
            </span>
            <span className="block text-[11px] text-[var(--ink-500)]">
              {copy.step4.perPersonRateLabel}:{" "}
              <bdi dir="ltr" className="sd-mono">
                {formatMoney(calculation.perPersonTotal, locale)}
              </bdi>
            </span>
          </div>
          <bdi dir="ltr" className="sd-mono">
            {formatMoney(calculation.netTotal, locale)}
          </bdi>
        </div>
        <div className="sd-receipt__edge" />
      </div>

      <p className="rounded-xl border border-[var(--line)] bg-[var(--snow)] px-3.5 py-2.5 text-[11px] leading-relaxed text-[var(--ink-700)]">
        {copy.step4.provisionalNote}
      </p>

      {/* R-C1 Israeli Trekker Pre-Trek Briefing & Kosher/Shabbat Strip */}
      <div className="sd-card--tint rounded-2xl border border-[var(--glacier-200)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="sd-badge sd-badge--verified">
            <Video className="size-3" />
            {copy.step4.israeliZoomLabel}
          </span>
          <span className="sd-badge sd-badge--ok">
            <Coffee className="size-3" />
            {copy.step4.israeliThamelLabel}
          </span>
        </div>
        <h3 className="mt-3 text-sm font-bold text-[var(--navy-900)]">
          {copy.step4.israeliHubTitle}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-700)]">
          {copy.step4.israeliHubDesc}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[var(--blue-600)]">
            {copy.step4.israeliAddPromptPrefix}
          </span>
          {[
            copy.step4.israeliKosherPrompt,
            copy.step4.israeliShabbatPrompt,
            copy.step4.israeliHebrewBriefingPrompt,
          ].map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => appendNoteSnippet(prompt)}
              className="sd-chip text-xs hover:border-[var(--navy-900)]"
            >
              <Plus className="size-3 text-[var(--ember-500)]" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Inline Official Quote Request Form */}
      <form onSubmit={onSubmitQuote} className="space-y-4">
        <div className="border-t border-[var(--border-color)] pt-4">
          <h3 className="text-base font-bold text-[var(--navy)]">
            {copy.step4.formHeading}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--secondary-text)]">
            {copy.step4.formSubheading}
          </p>
        </div>

        {formError && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-50 p-3 text-xs font-medium text-rose-700">
            <ShieldAlert className="size-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="quote-customer-name"
            className="mb-1.5 block text-xs font-bold text-[var(--navy)]"
          >
            {copy.step4.fullNameLabel} *
          </label>
          <input
            id="quote-customer-name"
            type="text"
            required
            value={customerName}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder={copy.step4.fullNamePlaceholder}
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/40 px-4 py-3 text-sm text-[var(--navy)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="quote-customer-email"
              className="mb-1.5 block text-xs font-bold text-[var(--navy)]"
            >
              {copy.step4.emailLabel} *
            </label>
            <input
              id="quote-customer-email"
              type="email"
              dir="ltr"
              required
              value={customerEmail}
              onChange={(e) => onChangeEmail(e.target.value)}
              placeholder={copy.step4.emailPlaceholder}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/40 px-4 py-3 text-sm text-[var(--navy)]"
            />
          </div>

          <div>
            <label
              htmlFor="quote-customer-phone"
              className="mb-1.5 block text-xs font-bold text-[var(--navy)]"
            >
              {copy.step4.phoneLabel} *
            </label>
            <input
              id="quote-customer-phone"
              type="tel"
              dir="ltr"
              required
              value={customerPhone}
              onChange={(e) => onChangePhone(e.target.value)}
              placeholder={copy.step4.phonePlaceholder}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/40 px-4 py-3 text-sm text-[var(--navy)]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="quote-customer-notes"
            className="mb-1.5 block text-xs font-bold text-[var(--navy)]"
          >
            {copy.step4.notesLabel}
          </label>
          <textarea
            id="quote-customer-notes"
            rows={3}
            value={notes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder={copy.step4.notesPlaceholder}
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/40 px-4 py-3 text-sm text-[var(--navy)]"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/40 p-3.5 text-xs">
          <input
            type="checkbox"
            checked={whatsappConsent}
            onChange={(e) => onChangeConsent(e.target.checked)}
            className="mt-0.5"
          />
          <span className="leading-relaxed text-[var(--navy)]">
            {copy.step4.consentLabel}
          </span>
        </label>

        <Button
          type="submit"
          variant="ember"
          disabled={isPending || Boolean(pricingError)}
          className="h-12 w-full rounded-full text-sm font-bold shadow-[var(--sh-ember)]"
        >
          <Send className="size-4" />
          <span>
            {isPending
              ? copy.step4.submitPendingBtn
              : copy.step4.submitIdleBtn}
          </span>
        </Button>
      </form>
    </section>
  );
}
