"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  FileCheck2,
  Pencil,
  Send,
  ShieldAlert,
  ShieldCheck,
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
      <section className="surface-card p-6 sm:p-8">
        <div className="py-4 text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-[var(--navy)] text-[var(--glacier)] shadow-lg">
            <FileCheck2 className="size-8" />
          </div>
          <h2 className="editorial-heading text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
            {copy.step4.submittedTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[var(--secondary-text)]">
            {copy.step4.submittedDesc}
          </p>

          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[var(--glacier)]/35 bg-[var(--cloud-white)] p-5 text-start shadow-xs">
            <span className="block text-xs font-bold tracking-wider uppercase text-[var(--secondary-text)]">
              {copy.step4.quoteReferenceLabel}
            </span>
            <span
              dir="ltr"
              className="mt-1 inline-block font-mono text-2xl font-black text-[var(--navy)]"
            >
              {quoteSnapshot.quoteReference}
            </span>

            <div className="mt-4 space-y-2 border-t border-[var(--border-color)] pt-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[var(--secondary-text)]">
                  {copy.step4.lockedTotalConfirmLabel}:
                </span>
                <strong
                  dir="ltr"
                  className="font-mono text-base font-extrabold text-[var(--mountain-blue)] tabular-nums"
                >
                  {formatMoney(quoteSnapshot.calculation.netTotal, locale)}
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--secondary-text)]">
                  {copy.step4.validUntilLabel}:
                </span>
                <span className="font-semibold text-[var(--navy)]">
                  {validUntilFormatted}
                </span>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-lg flex-col gap-3">
            <Link
              href={`/${locale}/quotes/${quoteSnapshot.quoteReference}`}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-6 text-sm font-bold text-white shadow-md transition hover:bg-[var(--mountain-blue)]"
            >
              <span>{copy.step4.openQuoteBtn}</span>
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>

            {canProceedToBooking ? (
              <Link
                href={`/${locale}/booking/${quoteSnapshot.quoteReference}`}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--glacier)] bg-[var(--glacier)]/15 px-6 text-sm font-bold text-[var(--navy)] transition hover:bg-[var(--glacier)]/28"
              >
                <ShieldCheck className="size-4 text-[var(--mountain-blue)]" />
                <span>{copy.step4.proceedBookingBtn}</span>
              </Link>
            ) : (
              <p className="text-xs text-[var(--secondary-text)]">
                {copy.step4.customEnquiryNote}
              </p>
            )}

            <Link
              href={`/${locale}/portal`}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--cloud-white)] px-5 text-xs font-bold text-[var(--navy)] transition hover:border-[var(--mountain-blue)] hover:bg-[var(--ice-blue)]/60"
            >
              <span>{copy.step4.portalLinkBtn}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </Link>

            <Button
              type="button"
              variant="outline"
              onClick={onResetQuote}
              className="h-11 rounded-full border-[var(--border-color)] bg-white px-5 text-xs font-bold text-[var(--navy)]"
            >
              {copy.step4.buildAnotherBtn}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="glass-light-card space-y-6 p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <span className="eyebrow">
            {copy.stepWord} 4 {copy.stepOfTotal}
          </span>
          <h2 className="editorial-heading mt-2 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
            {copy.steps[4].title}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--secondary-text)] sm:text-sm">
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

      {/* Transparent Itemized Pricing Breakdown with Inline Deselection */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[var(--navy)]">
            {copy.step4.breakdownHeading}
          </h3>
          {onClearAddons &&
            calculation.lineItems.some((i) => i.type === "ADDON") && (
              <button
                type="button"
                onClick={onClearAddons}
                className="text-xs font-bold text-rose-700 underline hover:text-rose-800"
              >
                {copy.step4.clearAddonsLink}
              </button>
            )}
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-[var(--border-color)] text-[11px] font-bold uppercase text-[var(--secondary-text)]">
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
            <tbody className="divide-y divide-[var(--border-color)]/60">
              {calculation.lineItems.map((item) => {
                const isAddon =
                  item.type === "ADDON" && item.id.startsWith("addon-");
                const addonSlug = isAddon
                  ? item.id.replace(/^addon-/, "")
                  : "";
                return (
                  <tr key={item.id}>
                    <td className="py-2.5 pe-3 font-medium text-[var(--navy)]">
                      <span className="inline-flex items-center gap-2">
                        {(item.type === "BASE_TRIP" ||
                          item.type === "EXTRA_DAYS") && (
                          <span className="rounded bg-[var(--ice-blue)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[var(--mountain-blue)]">
                            {copy.step4.coreItemBadge}
                          </span>
                        )}
                        <span>{item.label}</span>
                      </span>
                    </td>
                    <td className="px-2 py-2.5 text-center font-mono text-[var(--secondary-text)]">
                      {item.quantity}
                    </td>
                    <td
                      dir="ltr"
                      className="px-2 py-2.5 text-end font-mono text-[var(--secondary-text)]"
                    >
                      {formatMoney(item.unitPrice, locale)}
                    </td>
                    <td
                      dir="ltr"
                      className="py-2.5 ps-3 text-end font-mono font-bold text-[var(--navy)]"
                    >
                      {formatMoney(item.totalPrice, locale)}
                    </td>
                    <td className="py-2.5 ps-2 text-end">
                      {isAddon && onRemoveAddon && (
                        <button
                          type="button"
                          aria-label={`${copy.step4.removeItemAria}: ${item.label}`}
                          onClick={() => onRemoveAddon(addonSlug)}
                          className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--cloud-white)] text-[var(--navy)] transition hover:bg-rose-100 hover:text-rose-700"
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

        <div className="mt-4 space-y-1.5 border-t border-[var(--border-color)] pt-3 text-xs">
          <div className="flex justify-between text-[var(--secondary-text)]">
            <span>{copy.step4.baseSubtotalLabel}</span>
            <span dir="ltr" className="font-mono font-semibold text-[var(--navy)]">
              {formatMoney(calculation.baseSubtotal, locale)}
            </span>
          </div>
          {calculation.addonsSubtotal.amountCents > 0 && (
            <div className="flex justify-between text-[var(--secondary-text)]">
              <span>{copy.step4.addonsSubtotalLabel}</span>
              <span dir="ltr" className="font-mono font-semibold text-[var(--navy)]">
                {formatMoney(calculation.addonsSubtotal, locale)}
              </span>
            </div>
          )}
          {calculation.seasonalSurcharge.amountCents > 0 && (
            <div className="flex justify-between text-[var(--mountain-blue)]">
              <span>{copy.step4.seasonalSurchargeLabel}</span>
              <span dir="ltr" className="font-mono font-semibold">
                +{formatMoney(calculation.seasonalSurcharge, locale)}
              </span>
            </div>
          )}
          {calculation.totalDiscountAmount.amountCents > 0 && (
            <div className="flex justify-between font-semibold text-[var(--mountain-blue)]">
              <span>
                {copy.step4.discountSavingsLabel}
                {calculation.appliedRuleSummary
                  ? ` (${calculation.appliedRuleSummary})`
                  : ""}
              </span>
              <span dir="ltr" className="font-mono">
                -{formatMoney(calculation.totalDiscountAmount, locale)}
              </span>
            </div>
          )}

          <div className="flex items-baseline justify-between border-t border-[var(--border-color)] pt-2.5">
            <div>
              <span className="block text-sm font-bold text-[var(--navy)]">
                {copy.step4.lockedTotalLabel}
              </span>
              <span className="block text-[11px] text-[var(--secondary-text)]">
                {copy.step4.perPersonRateLabel}:{" "}
                <span dir="ltr" className="font-mono tabular-nums">
                  {formatMoney(calculation.perPersonTotal, locale)}
                </span>
              </span>
            </div>
            <span dir="ltr" className="font-mono text-xl font-black text-[var(--navy)]">
              {formatMoney(calculation.netTotal, locale)}
            </span>
          </div>
        </div>

        <p className="mt-3 rounded-xl bg-[var(--cloud-white)] px-3 py-2 text-[11px] leading-relaxed text-[var(--secondary-text)]">
          {copy.step4.provisionalNote}
        </p>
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
          disabled={isPending || Boolean(pricingError)}
          className="h-12 w-full rounded-full bg-[var(--navy)] text-sm font-bold text-white shadow-lg transition hover:bg-[var(--mountain-blue)]"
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
