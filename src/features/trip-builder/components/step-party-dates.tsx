"use client";

import { useMemo } from "react";
import {
  Calendar,
  CheckCircle2,
  Compass,
  Minus,
  Plus,
  ShieldAlert,
  Tag,
  Users,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney } from "@/lib/money/currency";
import type {
  PriceCalculationResult,
  PricingRuleInput,
} from "@/features/pricing/pricing-engine";
import {
  BuilderTravelMode,
  DepartureOption,
  TripBuilderCopy,
  TripOption,
  deriveGroupDiscountTiers,
  validatePromoCodeAgainstRules,
} from "@/features/trip-builder/trip-builder-copy";

interface StepPartyDatesProps {
  currentTrip: TripOption | undefined;
  tripDepartures: DepartureOption[];
  travelMode: BuilderTravelMode;
  selectedDepartureId: string;
  preferredDate: string;
  travelersCount: number;
  extraDays: number;
  promoCode: string;
  isLocalTraveler: boolean;
  pricingRules?: PricingRuleInput[];
  calculation: PriceCalculationResult;
  locale: Locale;
  copy: TripBuilderCopy;
  onChangeMode: (mode: BuilderTravelMode) => void;
  onSelectDeparture: (departureId: string, startDate: string) => void;
  onChangePreferredDate: (date: string) => void;
  onChangeTravelersCount: (count: number) => void;
  onChangeExtraDays: (days: number) => void;
  onChangePromoCode: (code: string) => void;
  onChangeLocalTraveler: (val: boolean) => void;
}

export function StepPartyDates({
  currentTrip,
  tripDepartures,
  travelMode,
  selectedDepartureId,
  preferredDate,
  travelersCount,
  extraDays,
  promoCode,
  isLocalTraveler,
  pricingRules,
  calculation,
  locale,
  copy,
  onChangeMode,
  onSelectDeparture,
  onChangePreferredDate,
  onChangeTravelersCount,
  onChangeExtraDays,
  onChangePromoCode,
  onChangeLocalTraveler,
}: StepPartyDatesProps) {
  const isHe = locale === "he";
  const currentTripId = currentTrip?.id;
  const tripTitle = currentTrip
    ? isHe
      ? currentTrip.titleHe
      : currentTrip.titleEn
    : "";

  const groupTiers = useMemo(
    () => deriveGroupDiscountTiers(pricingRules, currentTripId),
    [pricingRules, currentTripId],
  );

  const localRule = useMemo(
    () =>
      (pricingRules ?? []).find(
        (r) =>
          r.isActive !== false &&
          r.ruleType === "LOCAL_DISCOUNT" &&
          (!r.tripId || (currentTripId && r.tripId === currentTripId)),
      ),
    [pricingRules, currentTripId],
  );

  const activeDeparture = useMemo(
    () => tripDepartures.find((d) => d.id === selectedDepartureId) || null,
    [tripDepartures, selectedDepartureId],
  );

  const seatsExceeded = Boolean(
    travelMode === "FIXED" &&
      activeDeparture &&
      travelersCount > activeDeparture.seatsRemaining,
  );

  const promoState = useMemo(
    () =>
      validatePromoCodeAgainstRules(
        promoCode,
        pricingRules,
        currentTripId,
        calculation.promoDiscountAmount.amountCents,
        calculation.totalDiscountAmount.amountCents,
      ),
    [
      promoCode,
      pricingRules,
      currentTripId,
      calculation.promoDiscountAmount.amountCents,
      calculation.totalDiscountAmount.amountCents,
    ],
  );

  const baseDuration = currentTrip?.durationDays ?? 1;
  const effectiveDuration = Math.max(1, baseDuration + extraDays);
  const minExtraDays = Math.max(-2, 1 - baseDuration);

  return (
    <section className="surface-card space-y-7 p-6 sm:p-8">
      <div>
        <span className="eyebrow">
          {copy.stepWord} 2 {copy.stepOfTotal}
        </span>
        <h2 className="editorial-heading mt-1.5 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
          {copy.steps[2].title}
        </h2>
        <p className="mt-1 text-xs text-[var(--secondary-text)]">
          {copy.step2.customizingPrefix}:{" "}
          <strong className="text-[var(--navy)]">{tripTitle}</strong>
        </p>
      </div>

      {/* 1. Explicit Travel Style Switcher: Fixed Departure vs Private Flexible */}
      <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-white p-5">
        <span className="block text-sm font-bold text-[var(--navy)]">
          {copy.step2.modeHeading}
        </span>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={tripDepartures.length === 0}
            onClick={() => onChangeMode("FIXED")}
            className={`rounded-2xl border p-4 text-start transition-all ${
              travelMode === "FIXED"
                ? "border-[var(--glacier)] bg-[var(--navy)] text-white shadow-md"
                : tripDepartures.length === 0
                  ? "cursor-not-allowed border-[var(--border-color)] bg-slate-50 text-slate-400 opacity-65"
                  : "border-[var(--border-color)] bg-[var(--cloud-white)]/50 text-[var(--navy)] hover:border-[var(--mountain-blue)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-extrabold sm:text-sm">
                <Users
                  className={`size-4 ${
                    travelMode === "FIXED"
                      ? "text-[var(--glacier)]"
                      : "text-[var(--mountain-blue)]"
                  }`}
                />
                {copy.step2.modeFixedTitle}
              </span>
              {travelMode === "FIXED" && (
                <CheckCircle2 className="size-4 text-[var(--glacier)]" />
              )}
            </div>
            <p
              className={`mt-1.5 text-xs leading-relaxed ${
                travelMode === "FIXED"
                  ? "text-slate-200"
                  : "text-[var(--secondary-text)]"
              }`}
            >
              {copy.step2.modeFixedDesc}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onChangeMode("PRIVATE")}
            className={`rounded-2xl border p-4 text-start transition-all ${
              travelMode === "PRIVATE"
                ? "border-[var(--glacier)] bg-[var(--navy)] text-white shadow-md"
                : "border-[var(--border-color)] bg-[var(--cloud-white)]/50 text-[var(--navy)] hover:border-[var(--mountain-blue)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-extrabold sm:text-sm">
                <Compass
                  className={`size-4 ${
                    travelMode === "PRIVATE"
                      ? "text-[var(--glacier)]"
                      : "text-[var(--mountain-blue)]"
                  }`}
                />
                {copy.step2.modePrivateTitle}
              </span>
              {travelMode === "PRIVATE" && (
                <CheckCircle2 className="size-4 text-[var(--glacier)]" />
              )}
            </div>
            <p
              className={`mt-1.5 text-xs leading-relaxed ${
                travelMode === "PRIVATE"
                  ? "text-slate-200"
                  : "text-[var(--secondary-text)]"
              }`}
            >
              {copy.step2.modePrivateDesc}
            </p>
          </button>
        </div>

        {/* Fixed Departure Selector OR Flexible Date Picker */}
        {travelMode === "FIXED" && tripDepartures.length > 0 ? (
          <div className="space-y-3 border-t border-[var(--border-color)]/70 pt-4">
            <span className="block text-xs font-bold text-[var(--navy)]">
              {copy.step2.selectDepartureLabel}
            </span>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {tripDepartures.map((dep) => {
                const active = selectedDepartureId === dep.id;
                const isFull =
                  dep.seatsRemaining <= 0 || dep.status === "FULL";
                return (
                  <button
                    key={dep.id}
                    type="button"
                    disabled={isFull}
                    onClick={() =>
                      onSelectDeparture(
                        active ? "" : dep.id,
                        active ? "" : dep.startDate.slice(0, 10),
                      )
                    }
                    className={`flex flex-col gap-1.5 rounded-xl border px-4 py-3 text-start text-xs transition-all ${
                      active
                        ? "border-[var(--glacier)] bg-[var(--navy)] text-white shadow-sm"
                        : isFull
                          ? "cursor-not-allowed border-[var(--border-color)] bg-slate-50 opacity-55"
                          : "border-[var(--border-color)] bg-[var(--cloud-white)]/50 text-[var(--navy)] hover:border-[var(--mountain-blue)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono font-bold">
                        <Calendar className="size-3.5 text-[var(--glacier)]" />
                        {dep.startDate.slice(0, 10)} →{" "}
                        {dep.endDate.slice(0, 10)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          active
                            ? "bg-[var(--glacier)] text-[var(--navy)]"
                            : "bg-[var(--ice-blue)] text-[var(--navy)]"
                        }`}
                      >
                        {isFull
                          ? copy.step2.departureFullLabel
                          : `${dep.seatsRemaining} ${copy.step2.seatsLeftLabel}`}
                      </span>

                      {dep.priceOverrideCents !== null && (
                        <span
                          className={`font-mono text-[11px] font-bold ${
                            active
                              ? "text-[var(--glacier-highlight)]"
                              : "text-[var(--mountain-blue)]"
                          }`}
                        >
                          {copy.step2.overridePriceLabel}:{" "}
                          {formatMoney(
                            createMoney(dep.priceOverrideCents, "USD"),
                            locale,
                          )}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {seatsExceeded && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-50 p-3 text-xs font-medium text-rose-800">
                <ShieldAlert className="size-4 shrink-0" />
                <span>{copy.step2.seatsInsufficientWarning}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2 border-t border-[var(--border-color)]/70 pt-4">
            {tripDepartures.length === 0 && (
              <p className="text-xs text-[var(--secondary-text)]">
                {copy.step2.noDeparturesHint}
              </p>
            )}
            <div className="max-w-xs">
              <label
                htmlFor="builder-preferred-date"
                className="mb-1.5 block text-xs font-bold text-[var(--navy)]"
              >
                {copy.step2.preferredDateLabel}
              </label>
              <input
                id="builder-preferred-date"
                type="date"
                value={preferredDate}
                onChange={(e) => onChangePreferredDate(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/50 px-3.5 py-2.5 text-xs font-semibold text-[var(--navy)]"
              />
              <p className="mt-1 text-[11px] text-[var(--secondary-text)]">
                {copy.step2.preferredDateHint}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 2. Party Size & Live Group Discount Tiers (Derived from PricingRule) */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)]/60 p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-sm font-bold text-[var(--navy)]">
              {copy.step2.travelersLabel}
            </span>
            <p className="mt-0.5 text-xs text-[var(--secondary-text)]">
              {groupTiers.length > 0
                ? copy.step2.groupDiscountHeading
                : copy.step2.groupDiscountNoneConfigured}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={copy.step2.decreaseTravelersAria}
              onClick={() =>
                onChangeTravelersCount(Math.max(1, travelersCount - 1))
              }
              className="flex size-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white text-[var(--navy)] shadow-xs transition hover:border-[var(--mountain-blue)] hover:bg-[var(--ice-blue)]"
            >
              <Minus className="size-4" />
            </button>
            <div className="flex min-w-14 items-center justify-center rounded-xl bg-[var(--navy)] px-3 py-2 font-mono text-lg font-extrabold text-white">
              {travelersCount}
            </div>
            <button
              type="button"
              aria-label={copy.step2.increaseTravelersAria}
              onClick={() =>
                onChangeTravelersCount(Math.min(50, travelersCount + 1))
              }
              className="flex size-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white text-[var(--navy)] shadow-xs transition hover:border-[var(--mountain-blue)] hover:bg-[var(--ice-blue)]"
            >
              <Plus className="size-4" />
            </button>
          </div>
        </div>

        {/* Tier Progress Indicator from real PricingRules */}
        {groupTiers.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {groupTiers[0].minTravelers > 1 && (
              <button
                type="button"
                onClick={() => onChangeTravelersCount(1)}
                className={`rounded-xl border px-2.5 py-2 text-center transition-all ${
                  travelersCount < groupTiers[0].minTravelers
                    ? "border-[var(--glacier)] bg-[var(--navy)] text-white shadow-sm"
                    : "border-[var(--border-color)] bg-white text-[var(--secondary-text)] hover:border-[var(--mountain-blue)]/40"
                }`}
              >
                <span className="block text-xs font-bold">
                  1–{groupTiers[0].minTravelers - 1}
                </span>
                <span
                  className={`mt-0.5 block text-[10px] font-semibold ${
                    travelersCount < groupTiers[0].minTravelers
                      ? "text-[var(--glacier-highlight)]"
                      : "text-slate-400"
                  }`}
                >
                  {copy.step2.groupDiscountStandardTier}
                </span>
              </button>
            )}

            {groupTiers.map((tier) => {
              const inRange =
                travelersCount >= tier.minTravelers &&
                (tier.maxTravelers === null ||
                  travelersCount <= tier.maxTravelers);
              const rangeLabel =
                tier.maxTravelers && tier.maxTravelers < 50
                  ? `${tier.minTravelers}–${tier.maxTravelers}`
                  : `${tier.minTravelers}+`;
              const discountLabel =
                tier.calcMethod === "PERCENTAGE"
                  ? `-${tier.value}%`
                  : `-${formatMoney(createMoney(tier.value, "USD"), locale)}`;

              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onChangeTravelersCount(tier.minTravelers)}
                  className={`rounded-xl border px-2.5 py-2 text-center transition-all ${
                    inRange
                      ? "border-[var(--glacier)] bg-[var(--navy)] text-white shadow-sm"
                      : "border-[var(--border-color)] bg-white text-[var(--navy)] hover:border-[var(--mountain-blue)]/40"
                  }`}
                >
                  <span className="block text-xs font-bold">{rangeLabel}</span>
                  <span
                    className={`mt-0.5 block text-[10px] font-semibold ${
                      inRange
                        ? "text-[var(--glacier-highlight)]"
                        : "text-[var(--mountain-blue)]"
                    }`}
                  >
                    {discountLabel}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Pace & Duration Adjustment */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <span className="text-sm font-bold text-[var(--navy)]">
            {copy.step2.durationHeading}
          </span>
          <p className="mt-0.5 text-xs text-[var(--secondary-text)]">
            {copy.step2.durationEffectiveLabel}: {effectiveDuration}{" "}
            {copy.step2.daysUnit} ({copy.step2.durationBaseLabel}:{" "}
            {baseDuration} {copy.step2.daysUnit})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={copy.step2.fewerDaysAria}
            onClick={() =>
              onChangeExtraDays(Math.max(minExtraDays, extraDays - 1))
            }
            className="flex size-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
          >
            <Minus className="size-4" />
          </button>
          <span className="min-w-16 text-center font-mono text-sm font-bold text-[var(--navy)]">
            {extraDays > 0
              ? `+${extraDays}d`
              : extraDays === 0
                ? copy.step2.baseDaysTag
                : `${extraDays}d`}
          </span>
          <button
            type="button"
            aria-label={copy.step2.moreDaysAria}
            onClick={() => onChangeExtraDays(Math.min(5, extraDays + 1))}
            className="flex size-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white text-[var(--navy)] transition hover:bg-[var(--ice-blue)]"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      {/* 4. Promo Code & Local Resident Toggle */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-color)] bg-white p-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="builder-promo-code"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--navy)]"
          >
            <Tag className="size-3.5 text-[var(--mountain-blue)]" />
            <span>{copy.step2.promoLabel}</span>
          </label>
          <input
            id="builder-promo-code"
            type="text"
            value={promoCode}
            onChange={(e) => onChangePromoCode(e.target.value)}
            placeholder={copy.step2.promoPlaceholder}
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/50 px-3.5 py-2.5 text-xs font-semibold uppercase text-[var(--navy)]"
          />

          {promoState.status === "APPLIED" && (
            <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[var(--mountain-blue)]">
              <CheckCircle2 className="size-3.5 text-[var(--glacier)]" />
              <span>
                {copy.step2.promoAppliedMsg}
                {promoState.matchedRuleName
                  ? ` (${promoState.matchedRuleName})`
                  : ""}
              </span>
            </p>
          )}
          {promoState.status === "OUTBID" && (
            <p className="mt-1.5 text-[11px] font-medium text-[var(--mountain-blue)]">
              {copy.step2.promoOutbidMsg}
            </p>
          )}
          {promoState.status === "NOT_FOUND" && (
            <p className="mt-1.5 text-[11px] font-medium text-rose-700">
              {copy.step2.promoNotFoundMsg}
            </p>
          )}
        </div>

        <div className="flex flex-col justify-end">
          <label className="flex w-full cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--cloud-white)]/40 px-3.5 py-3 text-xs">
            <input
              type="checkbox"
              checked={isLocalTraveler}
              onChange={(e) => onChangeLocalTraveler(e.target.checked)}
              className="mt-0.5"
            />
            <div>
              <span className="block font-semibold text-[var(--navy)]">
                {copy.step2.localTravelerLabel}
                {localRule && localRule.calcMethod === "PERCENTAGE"
                  ? ` (${localRule.value}%)`
                  : ""}
              </span>
              <span className="mt-0.5 block text-[11px] text-[var(--secondary-text)]">
                {copy.step2.localTravelerHint}
              </span>
            </div>
          </label>
        </div>
      </div>
    </section>
  );
}
