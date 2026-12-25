import { CurrencyCode, Money, createMoney } from "@/lib/money/currency";

export interface PricingAddonInput {
  slug: string;
  name: string;
  priceCents: number;
  pricingType: "PER_PERSON" | "PER_GROUP" | "PER_DAY";
  category: string;
  incompatibleWithSlug?: string | null;
}

export interface PricingRuleInput {
  id?: string;
  name: string;
  ruleType:
    | "GROUP_DISCOUNT"
    | "SEASONAL_SURCHARGE"
    | "LOCAL_DISCOUNT"
    | "PROMO_CODE";
  calcMethod: "PERCENTAGE" | "FIXED_CENTS" | "PER_PERSON_CENTS";
  value: number;
  tripId?: string | null;
  code?: string | null;
  minTravelers?: number | null;
  maxTravelers?: number | null;
  startDate?: Date | string | null;
  endDate?: Date | string | null;
  priority?: number;
  stackable?: boolean;
  isActive?: boolean;
  version?: number;
}

export interface CalculatePriceParams {
  tripId?: string;
  tripTitle: string;
  basePriceCents: number;
  durationDays: number;
  travelersCount: number;
  extraDays?: number;
  selectedAddons?: PricingAddonInput[];
  currency?: CurrencyCode;
  departureStartDate?: Date | string | null;
  isLocalTraveler?: boolean;
  promoCode?: string;
  configuredRules?: PricingRuleInput[];
}

export interface PriceLineItem {
  id: string;
  label: string;
  quantity: number;
  unitPrice: Money;
  totalPrice: Money;
  type: "BASE_TRIP" | "EXTRA_DAYS" | "ADDON" | "SEASONAL_SURCHARGE";
}

export interface AppliedPricingRuleSummary {
  name: string;
  ruleType: string;
  effectCents: number;
}

export interface PriceCalculationResult {
  currency: CurrencyCode;
  travelersCount: number;
  durationDays: number;
  lineItems: PriceLineItem[];
  baseSubtotal: Money;
  addonsSubtotal: Money;
  seasonalSurcharge: Money;
  grossSubtotal: Money;
  groupDiscountPercent: number;
  groupDiscountAmount: Money;
  localDiscountAmount: Money;
  promoDiscountAmount: Money;
  totalDiscountAmount: Money;
  netTotal: Money;
  perPersonTotal: Money;
  appliedRuleSummary: string;
  appliedRules: AppliedPricingRuleSummary[];
  ruleVersion: number;
}

function computeRuleCents(
  rule: PricingRuleInput,
  baseSubtotalCents: number,
  travelersCount: number,
): number {
  switch (rule.calcMethod) {
    case "PERCENTAGE":
      return Math.round((baseSubtotalCents * rule.value) / 100);
    case "FIXED_CENTS":
      return Math.max(0, rule.value);
    case "PER_PERSON_CENTS":
      return Math.max(0, rule.value * travelersCount);
    default:
      return 0;
  }
}

function toDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * Authoritative pricing calculation engine for Shalom Treks.
 * Operates purely in integer minor units to avoid floating point inaccuracies.
 */
export function calculateTripPrice(
  params: CalculatePriceParams,
): PriceCalculationResult {
  const {
    tripId,
    tripTitle,
    basePriceCents,
    durationDays,
    travelersCount,
    extraDays = 0,
    selectedAddons = [],
    currency = "USD",
    departureStartDate,
    isLocalTraveler = false,
    promoCode,
    configuredRules,
  } = params;

  if (!Number.isInteger(travelersCount) || travelersCount < 1) {
    throw new Error("Travelers count must be at least 1");
  }
  if (!Number.isInteger(durationDays) || durationDays < 1) {
    throw new Error("Duration days must be at least 1");
  }
  if (!Number.isInteger(basePriceCents) || basePriceCents < 0) {
    throw new Error("Base price must be non-negative");
  }

  const effectiveDuration = durationDays + extraDays;
  if (effectiveDuration < 1) {
    throw new Error("Effective trip duration must be at least 1 day");
  }

  // Deduplicate add-ons by slug and enforce compatibility rules
  const dedupedAddons: PricingAddonInput[] = [];
  const seenSlugs = new Set<string>();
  for (const addon of selectedAddons) {
    if (!seenSlugs.has(addon.slug)) {
      seenSlugs.add(addon.slug);
      dedupedAddons.push(addon);
    }
  }
  for (const addon of dedupedAddons) {
    if (
      addon.incompatibleWithSlug &&
      seenSlugs.has(addon.incompatibleWithSlug)
    ) {
      throw new Error(
        `Add-on "${addon.name}" cannot be combined with "${addon.incompatibleWithSlug}"`,
      );
    }
  }

  const lineItems: PriceLineItem[] = [];

  // 1. Base Trip Line Item
  const baseTripLineTotalCents = basePriceCents * travelersCount;
  lineItems.push({
    id: "base-trip",
    label: `${tripTitle} (${durationDays} days)`,
    quantity: travelersCount,
    unitPrice: createMoney(basePriceCents, currency),
    totalPrice: createMoney(baseTripLineTotalCents, currency),
    type: "BASE_TRIP",
  });

  // 2. Extra Days Adjustment (if any)
  let extraDaysTotalCents = 0;
  if (extraDays !== 0) {
    const dailyRateCents = Math.round(basePriceCents / durationDays);
    extraDaysTotalCents = extraDays * dailyRateCents * travelersCount;
    lineItems.push({
      id: "extra-days",
      label:
        extraDays > 0
          ? `Extended Duration (+${extraDays} days)`
          : `Reduced Duration (${extraDays} days)`,
      quantity: travelersCount,
      unitPrice: createMoney(dailyRateCents * extraDays, currency),
      totalPrice: createMoney(extraDaysTotalCents, currency),
      type: "EXTRA_DAYS",
    });
  }

  const baseAndDurationSubtotalCents = Math.max(
    0,
    baseTripLineTotalCents + extraDaysTotalCents,
  );

  // Filter active rules applicable to this trip (or global)
  const activeRules = (configuredRules ?? [])
    .filter((r) => r.isActive !== false)
    .filter((r) => !r.tripId || (tripId && r.tripId === tripId))
    .sort((a, b) => (a.priority ?? 100) - (b.priority ?? 100));

  const appliedRules: AppliedPricingRuleSummary[] = [];
  let maxRuleVersion = 1;
  for (const r of activeRules) {
    if ((r.version ?? 1) > maxRuleVersion) {
      maxRuleVersion = r.version ?? 1;
    }
  }

  // 3. Seasonal Surcharge (if departure date falls inside an active seasonal rule)
  let seasonalSurchargeCents = 0;
  const parsedDeparture = toDate(departureStartDate);
  if (parsedDeparture) {
    const seasonalMatches = activeRules.filter((r) => {
      if (r.ruleType !== "SEASONAL_SURCHARGE") return false;
      const start = toDate(r.startDate);
      const end = toDate(r.endDate);
      if (!start || !end) return false;
      return parsedDeparture >= start && parsedDeparture <= end;
    });

    for (const rule of seasonalMatches) {
      const surcharge = computeRuleCents(
        rule,
        baseAndDurationSubtotalCents,
        travelersCount,
      );
      if (surcharge > 0) {
        seasonalSurchargeCents += surcharge;
        appliedRules.push({
          name: rule.name,
          ruleType: rule.ruleType,
          effectCents: surcharge,
        });
        lineItems.push({
          id: `season-${rule.id || rule.name}`,
          label: rule.name,
          quantity: 1,
          unitPrice: createMoney(surcharge, currency),
          totalPrice: createMoney(surcharge, currency),
          type: "SEASONAL_SURCHARGE",
        });
      }
    }
  }

  const baseWithSeasonCents =
    baseAndDurationSubtotalCents + seasonalSurchargeCents;

  // 4. Discounts (Group, Local Traveler, Promo Code) with explicit non-stacking precedence
  let candidateGroupPercent = 0;
  let candidateGroupDiscountCents = 0;
  let candidateGroupName = "";
  let candidateGroupRule: PricingRuleInput | undefined;

  const groupRules = activeRules.filter((r) => r.ruleType === "GROUP_DISCOUNT");
  if (groupRules.length > 0) {
    const matchingGroup = groupRules
      .filter(
        (r) =>
          (r.minTravelers == null || travelersCount >= r.minTravelers) &&
          (r.maxTravelers == null || travelersCount <= r.maxTravelers),
      )
      .sort(
        (a, b) =>
          computeRuleCents(b, baseWithSeasonCents, travelersCount) -
          computeRuleCents(a, baseWithSeasonCents, travelersCount),
      )[0];

    if (matchingGroup) {
      candidateGroupRule = matchingGroup;
      candidateGroupDiscountCents = computeRuleCents(
        matchingGroup,
        baseWithSeasonCents,
        travelersCount,
      );
      candidateGroupPercent =
        matchingGroup.calcMethod === "PERCENTAGE" ? matchingGroup.value : 0;
      candidateGroupName = matchingGroup.name;
    }
  } else if (!configuredRules) {
    // Default group tiers when called synchronously without DB rule overrides
    if (travelersCount >= 8) {
      candidateGroupPercent = 15;
    } else if (travelersCount >= 4) {
      candidateGroupPercent = 10;
    } else if (travelersCount >= 2) {
      candidateGroupPercent = 5;
    }
    if (candidateGroupPercent > 0) {
      candidateGroupDiscountCents = Math.round(
        (baseWithSeasonCents * candidateGroupPercent) / 100,
      );
      candidateGroupName = `Group discount (${candidateGroupPercent}%)`;
    }
  }

  // Local traveler discount
  let candidateLocalDiscountCents = 0;
  let candidateLocalRule: PricingRuleInput | undefined;
  if (isLocalTraveler) {
    candidateLocalRule = activeRules.find(
      (r) => r.ruleType === "LOCAL_DISCOUNT",
    );
    if (candidateLocalRule) {
      candidateLocalDiscountCents = computeRuleCents(
        candidateLocalRule,
        baseWithSeasonCents,
        travelersCount,
      );
    }
  }

  // Promo code discount
  let candidatePromoDiscountCents = 0;
  let candidatePromoRule: PricingRuleInput | undefined;
  const trimmedCode = promoCode?.trim().toUpperCase();
  if (trimmedCode) {
    candidatePromoRule = activeRules.find(
      (r) =>
        r.ruleType === "PROMO_CODE" &&
        r.code &&
        r.code.trim().toUpperCase() === trimmedCode,
    );
    if (candidatePromoRule) {
      candidatePromoDiscountCents = computeRuleCents(
        candidatePromoRule,
        baseWithSeasonCents,
        travelersCount,
      );
    }
  }

  // Precedence: stackable rules can combine; non-stackable rules pick the single highest savings
  let groupDiscountAmountCents = 0;
  let localDiscountAmountCents = 0;
  let promoDiscountAmountCents = 0;

  const nonStackableCandidates: Array<{
    kind: "GROUP" | "LOCAL" | "PROMO";
    name: string;
    ruleType: string;
    cents: number;
    pct: number;
  }> = [];

  if (candidateGroupDiscountCents > 0) {
    if (candidateGroupRule?.stackable) {
      groupDiscountAmountCents = candidateGroupDiscountCents;
      appliedRules.push({
        name: candidateGroupName,
        ruleType: "GROUP_DISCOUNT",
        effectCents: -groupDiscountAmountCents,
      });
    } else {
      nonStackableCandidates.push({
        kind: "GROUP",
        name: candidateGroupName,
        ruleType: "GROUP_DISCOUNT",
        cents: candidateGroupDiscountCents,
        pct: candidateGroupPercent,
      });
    }
  }

  if (candidateLocalDiscountCents > 0 && candidateLocalRule) {
    if (candidateLocalRule.stackable) {
      localDiscountAmountCents = candidateLocalDiscountCents;
      appliedRules.push({
        name: candidateLocalRule.name,
        ruleType: "LOCAL_DISCOUNT",
        effectCents: -localDiscountAmountCents,
      });
    } else {
      nonStackableCandidates.push({
        kind: "LOCAL",
        name: candidateLocalRule.name,
        ruleType: "LOCAL_DISCOUNT",
        cents: candidateLocalDiscountCents,
        pct:
          candidateLocalRule.calcMethod === "PERCENTAGE"
            ? candidateLocalRule.value
            : 0,
      });
    }
  }

  if (candidatePromoDiscountCents > 0 && candidatePromoRule) {
    if (candidatePromoRule.stackable) {
      promoDiscountAmountCents = candidatePromoDiscountCents;
      appliedRules.push({
        name: candidatePromoRule.name,
        ruleType: "PROMO_CODE",
        effectCents: -promoDiscountAmountCents,
      });
    } else {
      nonStackableCandidates.push({
        kind: "PROMO",
        name: candidatePromoRule.name,
        ruleType: "PROMO_CODE",
        cents: candidatePromoDiscountCents,
        pct:
          candidatePromoRule.calcMethod === "PERCENTAGE"
            ? candidatePromoRule.value
            : 0,
      });
    }
  }

  if (nonStackableCandidates.length > 0) {
    nonStackableCandidates.sort((a, b) => b.cents - a.cents);
    const winner = nonStackableCandidates[0];
    if (winner.kind === "GROUP") {
      groupDiscountAmountCents = winner.cents;
    } else if (winner.kind === "LOCAL") {
      localDiscountAmountCents = winner.cents;
    } else if (winner.kind === "PROMO") {
      promoDiscountAmountCents = winner.cents;
    }
    appliedRules.push({
      name: winner.name,
      ruleType: winner.ruleType,
      effectCents: -winner.cents,
    });
  }

  const groupDiscountPercent =
    groupDiscountAmountCents > 0 ? candidateGroupPercent : 0;

  const totalDiscountAmountCents = Math.min(
    baseWithSeasonCents,
    groupDiscountAmountCents +
      localDiscountAmountCents +
      promoDiscountAmountCents,
  );

  // 5. Add-ons Calculation
  let addonsSubtotalCents = 0;
  for (const addon of dedupedAddons) {
    let addonTotalCents = 0;
    let qty = 1;

    switch (addon.pricingType) {
      case "PER_PERSON":
        qty = travelersCount;
        addonTotalCents = addon.priceCents * travelersCount;
        break;
      case "PER_GROUP":
        qty = 1;
        addonTotalCents = addon.priceCents;
        break;
      case "PER_DAY":
        qty = effectiveDuration * travelersCount;
        addonTotalCents = addon.priceCents * effectiveDuration * travelersCount;
        break;
      default:
        addonTotalCents = addon.priceCents;
    }

    addonsSubtotalCents += addonTotalCents;

    lineItems.push({
      id: `addon-${addon.slug}`,
      label: addon.name,
      quantity: qty,
      unitPrice: createMoney(addon.priceCents, currency),
      totalPrice: createMoney(addonTotalCents, currency),
      type: "ADDON",
    });
  }

  // 6. Final Totals
  const grossSubtotalCents =
    baseAndDurationSubtotalCents + seasonalSurchargeCents + addonsSubtotalCents;
  const netTotalCents = Math.max(
    0,
    grossSubtotalCents - totalDiscountAmountCents,
  );
  const perPersonTotalCents = Math.round(netTotalCents / travelersCount);

  const summaryParts: string[] = [];
  if (seasonalSurchargeCents > 0) {
    summaryParts.push("Peak season surcharge applied");
  }
  if (groupDiscountAmountCents > 0) {
    summaryParts.push(
      groupDiscountPercent > 0
        ? `Group discount of ${groupDiscountPercent}% applied for ${travelersCount} travelers`
        : `Group discount applied for ${travelersCount} travelers`,
    );
  }
  if (localDiscountAmountCents > 0) {
    summaryParts.push("Local traveler discount applied");
  }
  if (promoDiscountAmountCents > 0) {
    summaryParts.push(`Promo code ${trimmedCode} applied`);
  }

  const appliedRuleSummary =
    summaryParts.length > 0
      ? summaryParts.join(" • ")
      : "Standard 1-person rate";

  return {
    currency,
    travelersCount,
    durationDays: effectiveDuration,
    lineItems,
    baseSubtotal: createMoney(baseAndDurationSubtotalCents, currency),
    addonsSubtotal: createMoney(addonsSubtotalCents, currency),
    seasonalSurcharge: createMoney(seasonalSurchargeCents, currency),
    grossSubtotal: createMoney(grossSubtotalCents, currency),
    groupDiscountPercent,
    groupDiscountAmount: createMoney(groupDiscountAmountCents, currency),
    localDiscountAmount: createMoney(localDiscountAmountCents, currency),
    promoDiscountAmount: createMoney(promoDiscountAmountCents, currency),
    totalDiscountAmount: createMoney(totalDiscountAmountCents, currency),
    netTotal: createMoney(netTotalCents, currency),
    perPersonTotal: createMoney(perPersonTotalCents, currency),
    appliedRuleSummary,
    appliedRules,
    ruleVersion: maxRuleVersion,
  };
}
