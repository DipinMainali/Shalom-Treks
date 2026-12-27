import type { Locale } from "@/lib/i18n/config";
import type { PricingRuleInput } from "@/features/pricing/pricing-engine";

export type BuilderStep = 1 | 2 | 3 | 4;
export type BuilderTravelMode = "FIXED" | "PRIVATE";

export interface TripOption {
  id: string;
  slug: string;
  titleEn: string;
  titleHe: string;
  summaryEn?: string;
  summaryHe?: string;
  durationDays: number;
  basePriceCents: number;
  difficulty: string;
  maxAltitudeMeters?: number | null;
  bestSeasons?: string;
  bookingMode?: string;
  depositPercent?: number;
  imageUrl?: string;
  destination: {
    slug?: string;
    nameEn: string;
    nameHe: string;
  };
}

export interface AddonOption {
  slug: string;
  nameEn: string;
  nameHe: string;
  descriptionEn: string | null;
  descriptionHe: string | null;
  priceCents: number;
  pricingType: string;
  category: string;
  incompatibleWithSlug?: string | null;
}

export interface DepartureOption {
  id: string;
  tripSlug: string;
  startDate: string;
  endDate: string;
  seatsRemaining: number;
  maxCapacity?: number;
  priceOverrideCents: number | null;
  status: string;
}

export interface GroupDiscountTier {
  id: string;
  name: string;
  minTravelers: number;
  maxTravelers: number | null;
  calcMethod: PricingRuleInput["calcMethod"];
  value: number;
}

export interface AddonConflict {
  conflictingSlug: string;
  conflictingAddon: AddonOption;
}

export type PromoValidationStatus =
  | "EMPTY"
  | "APPLIED"
  | "OUTBID"
  | "NOT_FOUND";

export interface PromoValidationState {
  status: PromoValidationStatus;
  matchedRuleName?: string;
  value?: number;
  calcMethod?: PricingRuleInput["calcMethod"];
}

export const BUILDER_STEPS: readonly BuilderStep[] = [1, 2, 3, 4];

export function canNavigateToStep(
  targetStep: BuilderStep,
  maxVisitedStep: BuilderStep,
  quoteSubmitted: boolean,
): boolean {
  if (quoteSubmitted) {
    return targetStep === 4;
  }
  return targetStep <= maxVisitedStep;
}

/**
 * Derives live group discount tiers strictly from server-configured PricingRule rows.
 * Never hardcodes unconfigured discount percentages.
 */
export function deriveGroupDiscountTiers(
  pricingRules: PricingRuleInput[] | undefined,
  tripId: string | undefined,
): GroupDiscountTier[] {
  if (!pricingRules || pricingRules.length === 0) {
    return [];
  }

  return pricingRules
    .filter(
      (r) =>
        r.isActive !== false &&
        r.ruleType === "GROUP_DISCOUNT" &&
        (!r.tripId || (tripId && r.tripId === tripId)),
    )
    .map((r, idx) => ({
      id: r.id ?? `group-rule-${idx}`,
      name: r.name,
      minTravelers: r.minTravelers ?? 1,
      maxTravelers: r.maxTravelers ?? null,
      calcMethod: r.calcMethod,
      value: r.value,
    }))
    .sort((a, b) => a.minTravelers - b.minTravelers);
}

/**
 * Detects symmetric add-on incompatibility using `incompatibleWithSlug`.
 */
export function findAddonConflict(
  candidate: AddonOption,
  selectedSlugs: string[],
  allAddons: AddonOption[],
): AddonConflict | null {
  if (selectedSlugs.includes(candidate.slug)) {
    return null;
  }

  if (
    candidate.incompatibleWithSlug &&
    selectedSlugs.includes(candidate.incompatibleWithSlug)
  ) {
    const partner = allAddons.find(
      (a) => a.slug === candidate.incompatibleWithSlug,
    );
    if (partner) {
      return {
        conflictingSlug: partner.slug,
        conflictingAddon: partner,
      };
    }
  }

  const reverseConflict = allAddons.find(
    (a) =>
      selectedSlugs.includes(a.slug) &&
      a.incompatibleWithSlug === candidate.slug,
  );
  if (reverseConflict) {
    return {
      conflictingSlug: reverseConflict.slug,
      conflictingAddon: reverseConflict,
    };
  }

  return null;
}

/**
 * Calculates live subtotal impact in USD minor units for a single add-on,
 * matching the authoritative pricing engine rules.
 */
export function computeAddonSubtotalImpactCents(
  addon: Pick<AddonOption, "priceCents" | "pricingType">,
  travelersCount: number,
  effectiveDurationDays: number,
): number {
  const safeTravelers = Math.max(1, travelersCount);
  const safeDays = Math.max(1, effectiveDurationDays);

  switch (addon.pricingType) {
    case "PER_PERSON":
      return addon.priceCents * safeTravelers;
    case "PER_DAY":
      return addon.priceCents * safeDays * safeTravelers;
    case "PER_GROUP":
    default:
      return addon.priceCents;
  }
}

/**
 * Evaluates a traveler's promo code against active server pricing rules.
 */
export function validatePromoCodeAgainstRules(
  promoCode: string,
  pricingRules: PricingRuleInput[] | undefined,
  tripId: string | undefined,
  appliedPromoCents: number,
  totalDiscountCents: number,
): PromoValidationState {
  const normalized = promoCode.trim().toUpperCase();
  if (!normalized) {
    return { status: "EMPTY" };
  }

  const matchedRule = (pricingRules ?? []).find(
    (r) =>
      r.isActive !== false &&
      r.ruleType === "PROMO_CODE" &&
      (!r.tripId || (tripId && r.tripId === tripId)) &&
      r.code?.trim().toUpperCase() === normalized,
  );

  if (!matchedRule) {
    return { status: "NOT_FOUND" };
  }

  if (appliedPromoCents > 0) {
    return {
      status: "APPLIED",
      matchedRuleName: matchedRule.name,
      value: matchedRule.value,
      calcMethod: matchedRule.calcMethod,
    };
  }

  if (totalDiscountCents > 0) {
    return {
      status: "OUTBID",
      matchedRuleName: matchedRule.name,
      value: matchedRule.value,
      calcMethod: matchedRule.calcMethod,
    };
  }

  return {
    status: "APPLIED",
    matchedRuleName: matchedRule.name,
    value: matchedRule.value,
    calcMethod: matchedRule.calcMethod,
  };
}

export interface TripBuilderCopy {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  currencyAuthoritativeNote: string;
  currencyDisplayOnlyNote: string;
  stepsNavAria: string;
  stepWord: string;
  stepOfTotal: string;
  stepperProgressLabel: string;
  stepperUnsetRoute: string;
  stepperAddonsCountSuffix: string;
  steps: Record<
    BuilderStep,
    {
      shortTitle: string;
      title: string;
      description: string;
    }
  >;
  step1: {
    allDestinations: string;
    allDifficulties: string;
    routesCountSuffix: string;
    noMatchingRoutes: string;
    resetFilters: string;
    selectedBadge: string;
    instantBookableCue: string;
    hybridQuoteCue: string;
    customQuoteCue: string;
    scheduledDeparturesCue: string;
    daysLabel: string;
    perPersonLabel: string;
    bestSeasonLabel: string;
    maxAltitudeLabel: string;
    selectAndContinue: string;
    selectedAndContinue: string;
    difficultyLabels: Record<string, string>;
  };
  step2: {
    customizingPrefix: string;
    modeHeading: string;
    modeFixedTitle: string;
    modeFixedDesc: string;
    modePrivateTitle: string;
    modePrivateDesc: string;
    noDeparturesHint: string;
    selectDepartureLabel: string;
    seatsLeftLabel: string;
    departureFullLabel: string;
    seatsInsufficientWarning: string;
    overridePriceLabel: string;
    departureStatusLabels: {
      OPEN: string;
      LIMITED: string;
      FULL: string;
    };
    preferredDateLabel: string;
    preferredDateHint: string;
    travelersLabel: string;
    decreaseTravelersAria: string;
    increaseTravelersAria: string;
    groupDiscountHeading: string;
    groupDiscountNoneConfigured: string;
    groupDiscountStandardTier: string;
    groupDiscountAppliedBanner: string;
    groupTierProgressLabel: string;
    groupTierNextHint: string;
    groupTierMaxUnlocked: string;
    durationHeading: string;
    durationBaseLabel: string;
    durationEffectiveLabel: string;
    extraDaysFormulaLabel: string;
    extraDaysPricingNote: string;
    fewerDaysAria: string;
    moreDaysAria: string;
    baseDaysTag: string;
    daysUnit: string;
    promoLabel: string;
    promoPlaceholder: string;
    promoAppliedMsg: string;
    promoOutbidMsg: string;
    promoNotFoundMsg: string;
    localTravelerLabel: string;
    localTravelerHint: string;
    shabbatBriefingTitle: string;
    shabbatBriefingDesc: string;
    shabbatPassoverChip: string;
    shabbatPacingChip: string;
  };
  step3: {
    selectedCountSuffix: string;
    allCategories: string;
    categoryLabels: Record<string, string>;
    categoryDescriptions: Record<string, string>;
    substepLabel: string;
    allItemsTab: string;
    nextCategoryBtn: string;
    prevCategoryBtn: string;
    skipCategoryBtn: string;
    addItemBtn: string;
    removeItemBtn: string;
    includedBadge: string;
    swapToThisBtn: string;
    selectedItemsBarLabel: string;
    clearAllAddonsBtn: string;
    presetsLabel: string;
    presetEssential: string;
    presetComfort: string;
    presetFull: string;
    perPersonType: string;
    perGroupType: string;
    perDayType: string;
    impactPrefix: string;
    unitsBreakdownLabel: string;
    conflictBadge: string;
    conflictToastTitle: string;
    conflictExplanation: string;
    deselectFirstHint: string;
    noAddonsInCategory: string;
    lodgingHonestyNote: string;
    skipOrContinueNote: string;
  };
  step4: {
    editBtn: string;
    routeTileLabel: string;
    partyTileLabel: string;
    addonsTileLabel: string;
    fixedDepartureTag: string;
    privateDatesTag: string;
    breakdownHeading: string;
    colItem: string;
    colQty: string;
    colUnit: string;
    colSubtotal: string;
    baseSubtotalLabel: string;
    addonsSubtotalLabel: string;
    seasonalSurchargeLabel: string;
    discountSavingsLabel: string;
    lockedTotalLabel: string;
    perPersonRateLabel: string;
    coreItemBadge: string;
    removeItemAria: string;
    clearAddonsLink: string;
    addonsSelectedCount: string;
    provisionalNote: string;
    formHeading: string;
    formSubheading: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    consentLabel: string;
    consentRequiredError: string;
    missingFieldsError: string;
    submitErrorFallback: string;
    submitIdleBtn: string;
    submitPendingBtn: string;
    submittedTitle: string;
    submittedDesc: string;
    quoteReferenceLabel: string;
    lockedTotalConfirmLabel: string;
    validUntilLabel: string;
    openQuoteBtn: string;
    proceedBookingBtn: string;
    portalLinkBtn: string;
    customEnquiryNote: string;
    buildAnotherBtn: string;
    israeliHubTitle: string;
    israeliHubDesc: string;
    israeliZoomLabel: string;
    israeliThamelLabel: string;
    israeliKosherPrompt: string;
    israeliShabbatPrompt: string;
    israeliHebrewBriefingPrompt: string;
    israeliAddPromptPrefix: string;
  };
  summary: {
    title: string;
    travelersUnit: string;
    daysUnit: string;
    lineItemsHeading: string;
    baseSubtotal: string;
    addonsSubtotal: string;
    seasonalSurcharge: string;
    discountsLabel: string;
    totalUsdLabel: string;
    perPersonSuffix: string;
    depositLabel: string;
    provisionalBadge: string;
    fxPolicyNote: string;
    jumpToReviewBtn: string;
    completeLeftHint: string;
    noDepositFootnote: string;
    removeItemAria: string;
    coreItemBadge: string;
    clearAddonsLink: string;
    addonsSelectedCount: string;
    mobileExpandLabel: string;
    mobileCollapseLabel: string;
    mobileNextBtn: string;
    mobileReviewBtn: string;
    mobileFormBtn: string;
    receiptLockedBadge: string;
    receiptNotIncludedLabel: string;
    receiptInsuranceLabel: string;
    receiptInsuranceVal: string;
  };
  navigation: {
    backBtn: string;
    continueToStep2: string;
    continueToStep3: string;
    continueToStep4: string;
  };
}

export const tripBuilderCopy: Record<Locale, TripBuilderCopy> = {
  en: {
    heroEyebrow: "Authoritative Real-Time USD Pricing",
    heroTitle: "Interactive Trip Configurator",
    heroSubtitle:
      "Shape your Himalayan route, group pace, and comfort upgrades with transparent live pricing before locking a 14-day official quotation.",
    currencyAuthoritativeNote:
      "No payment required to lock a 14-day formal USD quotation.",
    currencyDisplayOnlyNote:
      "All official quotes calculate and lock strictly in USD minor units.",
    stepsNavAria: "Trip builder steps",
    stepWord: "Step",
    stepOfTotal: "of 4",
    stepperProgressLabel: "Guided trip configuration progress",
    stepperUnsetRoute: "Choose a trek",
    stepperAddonsCountSuffix: "upgrades",
    steps: {
      1: {
        shortTitle: "Route",
        title: "Select Your Base Route",
        description:
          "Filter by Himalayan region or difficulty level, compare base rates, and choose your trek.",
      },
      2: {
        shortTitle: "Party & Dates",
        title: "Group Size, Mode & Dates",
        description:
          "Choose a scheduled group departure or private flexible dates, set party size, and tune duration.",
      },
      3: {
        shortTitle: "Comfort & Gear",
        title: "Customize Comfort & Gear",
        description:
          "Add porters, transport upgrades, or gear kits with live subtotal impact and conflict checks.",
      },
      4: {
        shortTitle: "Review & Quote",
        title: "Review & Lock Official Quote",
        description:
          "Verify your itemized USD breakdown and receive a 14-day formal quotation reference.",
      },
    },
    step1: {
      allDestinations: "All Regions",
      allDifficulties: "All Levels",
      routesCountSuffix: "Curated Routes",
      noMatchingRoutes: "No treks match these filters yet.",
      resetFilters: "Reset Filters",
      selectedBadge: "Selected",
      instantBookableCue: "Instant Booking Eligible",
      hybridQuoteCue: "Quote & Instant Deposit",
      customQuoteCue: "Custom Quote First",
      scheduledDeparturesCue: "group dates",
      daysLabel: "days",
      perPersonLabel: "per person",
      bestSeasonLabel: "Best season",
      maxAltitudeLabel: "Max alt.",
      selectAndContinue: "Select & Continue",
      selectedAndContinue: "Continue with Selected",
      difficultyLabels: {
        EASY: "Easy",
        MODERATE: "Moderate",
        CHALLENGING: "Challenging",
        DEMANDING: "Demanding",
      },
    },
    step2: {
      customizingPrefix: "Customizing",
      modeHeading: "Choose Your Travel Style",
      modeFixedTitle: "Fixed Departure Group",
      modeFixedDesc:
        "Join a scheduled Kathmandu departure with confirmed dates and live seat counts.",
      modePrivateTitle: "Private Flexible Dates",
      modePrivateDesc:
        "Travel exclusively with your own party on dates that fit your flights and pace.",
      noDeparturesHint:
        "This route currently runs on private flexible dates. Pick your preferred start date below.",
      selectDepartureLabel: "Available Scheduled Departures",
      seatsLeftLabel: "seats remaining",
      departureFullLabel: "Full",
      seatsInsufficientWarning:
        "Your party size exceeds remaining seats on this departure. Reduce travelers or switch to Private Flexible Dates.",
      overridePriceLabel: "Departure rate",
      departureStatusLabels: {
        OPEN: "Open",
        LIMITED: "Limited",
        FULL: "Full",
      },
      preferredDateLabel: "Preferred Start Date",
      preferredDateHint:
        "Optional — helps evaluate seasonal rules and Kathmandu permit timing.",
      travelersLabel: "Travelers in Party",
      decreaseTravelersAria: "Decrease travelers",
      increaseTravelersAria: "Increase travelers",
      groupDiscountHeading: "Configured Group Savings Tiers",
      groupDiscountNoneConfigured:
        "Standard per-person pricing applies for this route.",
      groupDiscountStandardTier: "Standard rate",
      groupDiscountAppliedBanner: "Active discount applied",
      groupTierProgressLabel: "Group discount tier progress",
      groupTierNextHint: "Add {count} more traveler(s) to unlock {discount} off",
      groupTierMaxUnlocked: "Highest configured group tier unlocked",
      durationHeading: "Trek Pace & Extra Days",
      durationBaseLabel: "Base itinerary",
      durationEffectiveLabel: "Adjusted total",
      extraDaysFormulaLabel: "Total itinerary",
      extraDaysPricingNote:
        "Extra or fewer days adjust the base daily route rate per traveler and automatically update per-day add-ons.",
      fewerDaysAria: "Fewer days",
      moreDaysAria: "Add acclimatization day",
      baseDaysTag: "Base",
      daysUnit: "days",
      promoLabel: "Promotional Code (Optional)",
      promoPlaceholder: "Enter promo code",
      promoAppliedMsg: "Promo recognized and applied",
      promoOutbidMsg:
        "Code recognized, but your current group or local discount saves more (non-stacking).",
      promoNotFoundMsg:
        "Code not recognized or inactive for this route.",
      localTravelerLabel: "Nepal local-resident traveler",
      localTravelerHint:
        "Eligible for configured local-resident discount rules (non-stacking unless marked stackable).",
      shabbatBriefingTitle: "Israeli Trekker Pacing & Holidays (Passover / Sukkot)",
      shabbatBriefingDesc:
        "Planning around Shabbat or Jewish holidays? Add 1–2 extra acclimatization/rest days above and mention Shabbat stops (e.g. Namche or Manang) in Step 4.",
      shabbatPassoverChip: "Spring / Passover window",
      shabbatPacingChip: "Shabbat rest day pacing",
    },
    step3: {
      selectedCountSuffix: "selected",
      allCategories: "All Options",
      categoryLabels: {
        SERVICE: "Guides & Porters",
        TRANSPORT: "Transport",
        GEAR: "Mountain Gear",
        LODGING: "Lodging & Comfort",
      },
      categoryDescriptions: {
        LODGING: "Upgrade room privacy and teahouse comfort nights.",
        SERVICE: "Dedicated porters, comfort passes, and trail support.",
        TRANSPORT: "Private jeep transfers and scenic helicopter returns.",
        GEAR: "Sanitized cold-weather down jackets and sleeping bags.",
      },
      substepLabel: "Station",
      allItemsTab: "View All",
      nextCategoryBtn: "Next Category",
      prevCategoryBtn: "Previous Category",
      skipCategoryBtn: "Skip & Continue",
      addItemBtn: "Add Item",
      removeItemBtn: "Remove",
      includedBadge: "Included",
      swapToThisBtn: "Swap to this",
      selectedItemsBarLabel: "Active Upgrades",
      clearAllAddonsBtn: "Clear all",
      presetsLabel: "Quick bundles",
      presetEssential: "Base Trek Only",
      presetComfort: "Comfort Essentials",
      presetFull: "Full Support Kit",
      perPersonType: "per traveler",
      perGroupType: "per group",
      perDayType: "per day / traveler",
      impactPrefix: "Adds",
      unitsBreakdownLabel: "Calculated for",
      conflictBadge: "Incompatible Option",
      conflictToastTitle: "Incompatible option blocked",
      conflictExplanation: "Cannot be combined with",
      deselectFirstHint: "Deselect the conflicting add-on above or swap directly.",
      noAddonsInCategory: "No add-ons in this category.",
      lodgingHonestyNote:
        "Room and lodge upgrades map strictly to configured per-person, per-group, or per-day options without hidden room-sharing surcharges.",
      skipOrContinueNote:
        "Every item is optional. Add or remove items freely and watch your USD estimate update live.",
    },
    step4: {
      editBtn: "Edit",
      routeTileLabel: "Route",
      partyTileLabel: "Party & Dates",
      addonsTileLabel: "Upgrades",
      fixedDepartureTag: "Fixed Departure",
      privateDatesTag: "Private Flexible",
      breakdownHeading: "Itemized USD Estimate",
      colItem: "Item",
      colQty: "Qty",
      colUnit: "Unit",
      colSubtotal: "Subtotal",
      baseSubtotalLabel: "Base Route Subtotal",
      addonsSubtotalLabel: "Selected Add-ons Subtotal",
      seasonalSurchargeLabel: "Peak Season Adjustment",
      discountSavingsLabel: "Applied Discount Savings",
      lockedTotalLabel: "Estimated Total (USD)",
      perPersonRateLabel: "Per Traveler",
      coreItemBadge: "Core",
      removeItemAria: "Remove item",
      clearAddonsLink: "Clear add-ons",
      addonsSelectedCount: "items selected",
      provisionalNote:
        "Provisional live estimate in USD. Final totals, seat capacity, and rule versions are recalculated authoritatively on the server when issuing your quote.",
      formHeading: "Issue Your Official 14-Day Quote",
      formSubheading:
        "No payment needed today. Your quotation reference lets you review, print, or pay a permit deposit whenever ready.",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g. Maya Levi",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      phoneLabel: "WhatsApp / Phone Number",
      phonePlaceholder: "+972 50 123 4567",
      notesLabel: "Special Requests / Dietary / Briefing Notes",
      notesPlaceholder:
        "E.g. Kosher-style/vegetarian meals, Hebrew briefing in Kathmandu, private room requests",
      consentLabel:
        "I agree to receive my official quote summary via email and WhatsApp follow-up from Shalom Treks.",
      consentRequiredError:
        "Please confirm email and WhatsApp quote delivery consent.",
      missingFieldsError:
        "Please fill in your full name, email address, and phone number.",
      submitErrorFallback:
        "Failed to submit quote request. Please check your details and try again.",
      submitIdleBtn: "Issue Official USD Quote",
      submitPendingBtn: "Calculating & Locking Quote...",
      submittedTitle: "Official Quotation Issued!",
      submittedDesc:
        "Your authoritative USD snapshot is now saved and valid for 14 days. You can review the full document or proceed directly to booking your mountain permits.",
      quoteReferenceLabel: "Quote Reference",
      lockedTotalConfirmLabel: "Locked Authoritative Total (USD)",
      validUntilLabel: "Valid Until",
      openQuoteBtn: "Open Official Quote",
      proceedBookingBtn: "Proceed to Permit Deposit Booking",
      portalLinkBtn: "Track in Traveler Portal",
      customEnquiryNote:
        "This bespoke route begins with a custom team review before deposit payment.",
      buildAnotherBtn: "Build Another Quote",
      israeliHubTitle: "Pre-Trek Hebrew Briefing & Kosher / Shabbat Planning",
      israeliHubDesc:
        "Free Hebrew Zoom briefing before you fly + coffee briefing in Thamel on arrival. Teahouses use shared kitchens without rabbinical certification, have no eruv, and rely on limited solar power (no Shabbat hotplates/timers) — note your preferences below so our ops team plans realistic vegetarian/sealed-pack logistics.",
      israeliZoomLabel: "Hebrew Zoom pre-trek briefing",
      israeliThamelLabel: "Thamel coffee briefing on arrival",
      israeliKosherPrompt: "Kosher-style / vegetarian teahouse meals (no rabbinical certification)",
      israeliShabbatPrompt: "Shabbat stationary rest stop (no walking)",
      israeliHebrewBriefingPrompt: "Request pre-trek Hebrew Zoom + Thamel coffee briefing",
      israeliAddPromptPrefix: "Quick-add to request notes:",
    },
    summary: {
      title: "Live Expedition Summary",
      travelersUnit: "travelers",
      daysUnit: "days",
      lineItemsHeading: "Itemized Breakdown",
      baseSubtotal: "Base Route",
      addonsSubtotal: "Add-ons",
      seasonalSurcharge: "Peak Season Surcharge",
      discountsLabel: "Discount Savings",
      totalUsdLabel: "Estimated Total (USD)",
      perPersonSuffix: "per person",
      depositLabel: "Permit Deposit on Booking",
      provisionalBadge: "Live USD Estimate",
      fxPolicyNote:
        "ILS and NPR are display-only reference currencies. Official quotes lock strictly in USD.",
      jumpToReviewBtn: "Review & Issue Quote",
      completeLeftHint: "Complete your details on the left to issue your quote.",
      noDepositFootnote: "No payment charged here • Quote locked for 14 days",
      removeItemAria: "Remove item",
      coreItemBadge: "Core",
      clearAddonsLink: "Clear add-ons",
      addonsSelectedCount: "add-ons",
      mobileExpandLabel: "Breakdown",
      mobileCollapseLabel: "Hide",
      mobileNextBtn: "Next Step",
      mobileReviewBtn: "Review Quote",
      mobileFormBtn: "Go to Form",
      receiptLockedBadge: "Locked 14d",
      receiptNotIncludedLabel: "Not included (own policy)",
      receiptInsuranceLabel: "6,000 m rescue insurance",
      receiptInsuranceVal: "Own policy",
    },
    navigation: {
      backBtn: "Back",
      continueToStep2: "Continue: Party & Dates",
      continueToStep3: "Continue: Comfort & Gear",
      continueToStep4: "Continue: Review & Quote",
    },
  },
  he: {
    heroEyebrow: "תחשיב מחייב בזמן אמת בדולר ארה״ב",
    heroTitle: "מתכנן הטרק האינטראקטיבי",
    heroSubtitle:
      "התאימו את המסלול בהימלאיה, הרכב הקבוצה והשדרוגים עם תמחור שקוף בזמן אמת לפני נעילת הצעת מחיר רשמית ל-14 יום.",
    currencyAuthoritativeNote:
      "ללא תשלום בעת הפקת הצעת מחיר רשמית בדולר ארה״ב ל-14 יום.",
    currencyDisplayOnlyNote:
      "כל הצעות המחיר הרשמיות מחושבות וננעלות בדולר ארה״ב (USD) בלבד.",
    stepsNavAria: "שלבי תכנון המסלול",
    stepWord: "שלב",
    stepOfTotal: "מתוך 4",
    stepperProgressLabel: "התקדמות התאמת המסע",
    stepperUnsetRoute: "בחרו מסלול",
    stepperAddonsCountSuffix: "שדרוגים",
    steps: {
      1: {
        shortTitle: "בחירת מסלול",
        title: "בחירת מסלול בסיס",
        description:
          "סננו לפי אזור בהימלאיה או רמת קושי, השוו מחירי בסיס ובחרו את הטרק המתאים לכם.",
      },
      2: {
        shortTitle: "קבוצה ותאריכים",
        title: "הרכב קבוצה, סגנון ותאריכים",
        description:
          "בחרו בין יציאה קבוצתית מתוכננת לטיול פרטי בתאריך גמיש, קבעו מספר מטיילים והתאימו את משך המסע.",
      },
      3: {
        shortTitle: "נוחות וציוד",
        title: "תוספות, נוחות וציוד",
        description:
          "הוסיפו סבלים, שדרוגי תחבורה או ציוד הרים עם חישוב השפעה מיידי ובדיקת התנגשויות.",
      },
      4: {
        shortTitle: "סיכום והצעה",
        title: "סיכום והנפקת הצעה רשמית",
        description:
          "בדקו את הפירוט בדולר ארה״ב וקבלו אסמכתא רשמית תקפה ל-14 יום.",
      },
    },
    step1: {
      allDestinations: "כל האזורים",
      allDifficulties: "כל הרמות",
      routesCountSuffix: "מסלולים נבחרים",
      noMatchingRoutes: "לא נמצאו מסלולים התואמים לסינון שנבחר.",
      resetFilters: "איפוס סינון",
      selectedBadge: "נבחר",
      instantBookableCue: "זמין להזמנה מיידית",
      hybridQuoteCue: "הצעת מחיר + מקדמת אישורים",
      customQuoteCue: "בהתאמה אישית תחילה",
      scheduledDeparturesCue: "מועדי יציאה",
      daysLabel: "ימים",
      perPersonLabel: "לאדם",
      bestSeasonLabel: "עונה מומלצת",
      maxAltitudeLabel: "גובה מקס'",
      selectAndContinue: "בחירה והמשך",
      selectedAndContinue: "המשך עם המסלול הנבחר",
      difficultyLabels: {
        EASY: "קל",
        MODERATE: "בינוני",
        CHALLENGING: "מאתגר",
        DEMANDING: "תובעני",
      },
    },
    step2: {
      customizingPrefix: "התאמה למסלול",
      modeHeading: "בחירת אופן היציאה",
      modeFixedTitle: "יציאה קבוצתית מתוכננת",
      modeFixedDesc:
        "הצטרפו ליציאה מובטחת מקטמנדו עם תאריכים קבועים ומספר מקומות פנויים בזמן אמת.",
      modePrivateTitle: "טיול פרטי בתאריכים גמישים",
      modePrivateDesc:
        "צאו רק עם הקבוצה שלכם בתאריכים שמתאימים לטיסות ולקצב האישי שלכם.",
      noDeparturesHint:
        "למסלול זה יש כרגע יציאות פרטיות גמישות בלבד. בחרו תאריך התחלה מועדף למטה.",
      selectDepartureLabel: "מועדי יציאה קבוצתיים זמינים",
      seatsLeftLabel: "מקומות פנויים",
      departureFullLabel: "מלא",
      seatsInsufficientWarning:
        "מספר המטיילים גדול ממספר המקומות הפנויים ביציאה זו. הפחיתו משתתפים או עברו לטיול פרטי גמיש.",
      overridePriceLabel: "תעריף יציאה",
      departureStatusLabels: {
        OPEN: "פתוח",
        LIMITED: "מקומות אחרונים",
        FULL: "מלא",
      },
      preferredDateLabel: "תאריך התחלה מועדף",
      preferredDateHint:
        "אופציונלי — מסייע בבדיקת תוספות עונתיות והיערכות לאישורים בקטמנדו.",
      travelersLabel: "מספר מטיילים בקבוצה",
      decreaseTravelersAria: "הפחתת מטייל",
      increaseTravelersAria: "הוספת מטייל",
      groupDiscountHeading: "מדרגות הנחת קבוצה מוגדרות",
      groupDiscountNoneConfigured:
        "על מסלול זה חל תעריף בסיס רגיל ללא מדרגות קבוצה פעילות.",
      groupDiscountStandardTier: "תעריף רגיל",
      groupDiscountAppliedBanner: "הנחה פעילה הוחלה",
      groupTierProgressLabel: "התקדמות למדרגת הנחת קבוצה",
      groupTierNextHint: "הוסיפו עוד {count} מטיילים לפתיחת הנחה של {discount}",
      groupTierMaxUnlocked: "דרגת הנחת הקבוצה המרבית פעילה",
      durationHeading: "קצב והתאמת ימי הטרק",
      durationBaseLabel: "מסלול בסיס",
      durationEffectiveLabel: "סה״כ לאחר התאמה",
      extraDaysFormulaLabel: "משך מסלול כולל",
      extraDaysPricingNote:
        "הוספה או קיצור ימים מתאימים את התעריף היומי הבסיסי למטייל ומעדכנים אוטומטית תוספות יומיות.",
      fewerDaysAria: "קיצור ימים",
      moreDaysAria: "הוספת יום התאקלמות",
      baseDaysTag: "בסיס",
      daysUnit: "ימים",
      promoLabel: "קוד הטבה / קופון (אופציונלי)",
      promoPlaceholder: "הזינו קוד הטבה",
      promoAppliedMsg: "הקוד זוהה והוחל בהצלחה",
      promoOutbidMsg:
        "הקוד זוהה, אך הנחת הקבוצה או התושב מעניקה חיסכון גבוה יותר (ללא כפל מבצעים).",
      promoNotFoundMsg:
        "קוד ההטבה לא נמצא או אינו פעיל למסלול זה.",
      localTravelerLabel: "מטייל תושב נפאל",
      localTravelerHint:
        "זכאי להנחת תושב מקומי בהתאם לכללי התמחור הפעילים (ללא כפל הנחות אלא אם הותר).",
      shabbatBriefingTitle: "תכנון קצב שבת וחגים (פסח / סוכות)",
      shabbatBriefingDesc:
        "מתכננים עצירת שבת על השביל או טיסה בחגים? תוכלו להוסיף 1–2 ימי מנוחה והתאקלמות למעלה ולציין זאת בשלב 4.",
      shabbatPassoverChip: "חלון פסח / אביב",
      shabbatPacingChip: "יום מנוחה בשבת",
    },
    step3: {
      selectedCountSuffix: "נבחרו",
      allCategories: "כל האפשרויות",
      categoryLabels: {
        SERVICE: "ליווי וסבלים",
        TRANSPORT: "תחבורה",
        GEAR: "ציוד הרים",
        LODGING: "לינה ונוחות",
      },
      categoryDescriptions: {
        LODGING: "שדרוגי פרטיות ולינה נוחה בבתי התה.",
        SERVICE: "סבלים פרטיים, חבילות נוחות וליווי שטח.",
        TRANSPORT: "העברות בג'יפ פרטי וטיסות מסוק פנורמיות.",
        GEAR: "מעילי פוך ושקי שינה חמים ומחוטאים לקור גבוה.",
      },
      substepLabel: "תחנה",
      allItemsTab: "הצגת הכל",
      nextCategoryBtn: "לקטגוריה הבאה",
      prevCategoryBtn: "לקטגוריה הקודמת",
      skipCategoryBtn: "דלג והמשך",
      addItemBtn: "הוספה",
      removeItemBtn: "הסרה",
      includedBadge: "כלול",
      swapToThisBtn: "החלף לאפשרות זו",
      selectedItemsBarLabel: "שדרוגים פעילים",
      clearAllAddonsBtn: "נקה הכל",
      presetsLabel: "ערכות מהירות",
      presetEssential: "טרק בסיס בלבד",
      presetComfort: "נוחות חיונית",
      presetFull: "חבילת תמיכה מלאה",
      perPersonType: "למטייל",
      perGroupType: "לקבוצה",
      perDayType: "ליום / למטייל",
      impactPrefix: "מוסיף",
      unitsBreakdownLabel: "מחושב עבור",
      conflictBadge: "התנגשות בין תוספות",
      conflictToastTitle: "תוספת מתנגשת נחסמה",
      conflictExplanation: "לא ניתן לשלב עם",
      deselectFirstHint: "הסירו תחילה את התוספת המתנגשת או החליפו בלחיצה אחת.",
      noAddonsInCategory: "אין תוספות בקטגוריה זו.",
      lodgingHonestyNote:
        "שדרוגי לינה ונוחות מחושבים לפי האפשרויות המוגדרות (לאדם, לקבוצה או ליום) ללא נוסחאות חלוקת חדר נסתרות.",
      skipOrContinueNote:
        "כל התוספות לבחירתכם. אפשר להוסיף או להסיר פריטים בכל רגע ולראות את העדכון מיידית.",
    },
    step4: {
      editBtn: "עריכה",
      routeTileLabel: "מסלול",
      partyTileLabel: "קבוצה ותאריכים",
      addonsTileLabel: "שדרוגים",
      fixedDepartureTag: "יציאה קבוצתית",
      privateDatesTag: "פרטי גמיש",
      breakdownHeading: "פירוט הערכה בדולר ארה״ב (USD)",
      colItem: "רכיב",
      colQty: "כמות",
      colUnit: "יחידה",
      colSubtotal: "סכום",
      baseSubtotalLabel: "סיכום מסלול בסיס",
      addonsSubtotalLabel: "סיכום תוספות שנבחרו",
      seasonalSurchargeLabel: "התאמת עונת שיא",
      discountSavingsLabel: "חיסכון והנחות שהוחלו",
      lockedTotalLabel: "סה״כ משוער (USD)",
      perPersonRateLabel: "עלות למטייל",
      coreItemBadge: "בסיס",
      removeItemAria: "הסרת רכיב",
      clearAddonsLink: "נקה תוספות",
      addonsSelectedCount: "פריטים נבחרו",
      provisionalNote:
        "זוהי הערכה חיה בדולר ארה״ב. המחיר הסופי, הזמינות וגרסת הכללים מחושבים וננעלים מחדש בשרת בעת הפקת ההצעה.",
      formHeading: "הפקת הצעת מחיר רשמית ל-14 יום",
      formSubheading:
        "ללא תשלום כעת. קוד ההצעה יאפשר לכם לצפות במסמך, להדפיס או להתקדם למקדמת אישורים כשתהיו מוכנים.",
      fullNameLabel: "שם מלא",
      fullNamePlaceholder: "לדוגמה: מאיה לוי",
      emailLabel: "כתובת אימייל",
      emailPlaceholder: "name@example.com",
      phoneLabel: "טלפון / וואטסאפ",
      phonePlaceholder: "+972 50 123 4567",
      notesLabel: "בקשות מיוחדות / כשרות / הערות לתדריך",
      notesPlaceholder:
        "לדוגמה: ארוחות כשרות/צמחוניות, תדריך בעברית בקטמנדו, העדפות חדר",
      consentLabel:
        "אני מאשר/ת לקבל את מסמך הצעת המחיר הרשמית בדוא״ל ומעקב מצוות שלום טרקס בוואטסאפ.",
      consentRequiredError:
        "נא לאשר קבלת הצעת המחיר במייל ובמעקב וואטסאפ.",
      missingFieldsError:
        "נא למלא שם מלא, כתובת אימייל ומספר טלפון.",
      submitErrorFallback:
        "הפקת ההצעה נכשלה. בדקו את הפרטים ונסו שוב.",
      submitIdleBtn: "הנפקת הצעה רשמית ב-USD",
      submitPendingBtn: "מחשב ונועל הצעה...",
      submittedTitle: "הצעת המחיר הרשמית הופקה!",
      submittedDesc:
        "תחשיב המחיר המחייב בדולר ארה״ב נשמר ותקף ל-14 יום. ניתן לפתוח את מסמך ההצעה המלא או להמשיך ישירות להזמנת אישורי הטרק.",
      quoteReferenceLabel: "מספר הצעת מחיר",
      lockedTotalConfirmLabel: "סה״כ מחייב שננעל (USD)",
      validUntilLabel: "בתוקף עד",
      openQuoteBtn: "לצפייה בהצעה הרשמית",
      proceedBookingBtn: "להמשך הזמנה ומקדמת אישורים",
      portalLinkBtn: "מעקב בפורטל המטייל",
      customEnquiryNote:
        "מסלול זה מותאם אישית ועובר סקירת צוות לפני תשלום מקדמה.",
      buildAnotherBtn: "בניית הצעה נוספת",
      israeliHubTitle: "תדריך עברית מהארץ ותכנון כשרות ושבת מציאותי",
      israeliHubDesc:
        "תדריך זום בעברית לפני הטיסה + פגישת קפה בטאמל עם ההגעה. בבתי התה המטבחים משותפים וללא השגחת כשרות, אין עירוב והחשמל סולארי מוגבל (ללא פלטה או שעון שבת) — ציינו העדפות למטה כדי שנתאם פתרונות צמחוניים או מארזים יבשים מראש.",
      israeliZoomLabel: "תדריך זום בעברית לפני הטיסה",
      israeliThamelLabel: "פגישת קפה בטאמל בקטמנדו",
      israeliKosherPrompt: "ארוחות צמחוניות / סגנון כשר בבתי התה (ללא השגחה)",
      israeliShabbatPrompt: "עצירת שבת במקום (ללא הליכה)",
      israeliHebrewBriefingPrompt: "בקשה לתדריך זום בעברית + קפה בטאמל",
      israeliAddPromptPrefix: "הוספה מהירה להערות:",
    },
    summary: {
      title: "סיכום מסע בזמן אמת",
      travelersUnit: "מטיילים",
      daysUnit: "ימים",
      lineItemsHeading: "פירוט רכיבים",
      baseSubtotal: "מסלול בסיס",
      addonsSubtotal: "תוספות",
      seasonalSurcharge: "תוספת עונת שיא",
      discountsLabel: "חיסכון והנחות",
      totalUsdLabel: "סה״כ משוער (USD)",
      perPersonSuffix: "לאדם",
      depositLabel: "מקדמת אישורים בהזמנה",
      provisionalBadge: "הערכה חיה ב-USD",
      fxPolicyNote:
        "שקל (ILS) ורופי (NPR) מוצגים לייחוס בלבד. הצעות מחיר רשמיות ננעלות בדולר ארה״ב (USD) בלבד.",
      jumpToReviewBtn: "מעבר לסיכום והנפקת הצעה",
      completeLeftHint: "מלאו את פרטי הקשר בטופס כדי להנפיק את ההצעה.",
      noDepositFootnote: "ללא חיוב כעת • ההצעה ננעלת ל-14 יום",
      removeItemAria: "הסרת רכיב",
      coreItemBadge: "בסיס",
      clearAddonsLink: "נקה תוספות",
      addonsSelectedCount: "תוספות",
      mobileExpandLabel: "פירוט",
      mobileCollapseLabel: "סגור",
      mobileNextBtn: "לשלב הבא",
      mobileReviewBtn: "לסיכום והצעה",
      mobileFormBtn: "לטופס ההצעה",
      receiptLockedBadge: "נעול 14 יום",
      receiptNotIncludedLabel: "לא כלול (באחריות המטייל)",
      receiptInsuranceLabel: "ביטוח חילוץ עד 6,000 מ׳",
      receiptInsuranceVal: "פוליסה עצמאית",
    },
    navigation: {
      backBtn: "חזרה",
      continueToStep2: "המשך: קבוצה ותאריכים",
      continueToStep3: "המשך: נוחות וציוד",
      continueToStep4: "המשך: סיכום והצעה",
    },
  },
};

export function getTripBuilderCopy(locale: Locale): TripBuilderCopy {
  return tripBuilderCopy[locale] ?? tripBuilderCopy.en;
}
