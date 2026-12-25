import { describe, expect, it } from "vitest";
import {
  calculateTripPrice,
  type PricingRuleInput,
} from "@/features/pricing/pricing-engine";

const SAMPLE_RULES: PricingRuleInput[] = [
  {
    id: "rule-group-4",
    name: "Small Group 10%",
    ruleType: "GROUP_DISCOUNT",
    calcMethod: "PERCENTAGE",
    value: 10,
    minTravelers: 4,
    maxTravelers: 7,
    stackable: false,
    priority: 90,
    isActive: true,
    version: 2,
  },
  {
    id: "rule-seasonal-autumn",
    name: "Autumn Peak Season Surcharge",
    ruleType: "SEASONAL_SURCHARGE",
    calcMethod: "PERCENTAGE",
    value: 10,
    startDate: "2027-10-01T00:00:00.000Z",
    endDate: "2027-11-30T23:59:59.000Z",
    stackable: false,
    priority: 50,
    isActive: true,
    version: 2,
  },
  {
    id: "rule-local",
    name: "Local Resident / Returning Trekker 15%",
    ruleType: "LOCAL_DISCOUNT",
    calcMethod: "PERCENTAGE",
    value: 15,
    stackable: false,
    priority: 120,
    isActive: true,
    version: 2,
  },
  {
    id: "rule-promo",
    name: "Shalom Promo 5%",
    ruleType: "PROMO_CODE",
    calcMethod: "PERCENTAGE",
    value: 5,
    code: "SHALOM5",
    stackable: false,
    priority: 80,
    isActive: true,
    version: 2,
  },
];

describe("Pricing Engine Rules, Surcharges & Validation", () => {
  it("applies seasonal surcharge inside window and skips it outside window", () => {
    const peak = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 100_000,
      durationDays: 10,
      travelersCount: 2,
      departureStartDate: "2027-10-15T00:00:00.000Z",
      configuredRules: SAMPLE_RULES,
    });

    const offPeak = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 100_000,
      durationDays: 10,
      travelersCount: 2,
      departureStartDate: "2027-06-15T00:00:00.000Z",
      configuredRules: SAMPLE_RULES,
    });

    expect(peak.seasonalSurcharge.amountCents).toBe(20_000);
    expect(peak.netTotal.amountCents).toBe(220_000);
    expect(offPeak.seasonalSurcharge.amountCents).toBe(0);
    expect(offPeak.netTotal.amountCents).toBe(200_000);
  });

  it("enforces non-stacking discount precedence (picks highest discount)", () => {
    // 4 travelers qualify for 10% group discount AND 15% local discount AND 5% SHALOM5 promo.
    // Non-stacking must select 15% local discount only (30,000 cents on 200,000 subtotal? wait 4 * 100,000 = 400,000 -> 15% = 60,000).
    const res = calculateTripPrice({
      tripTitle: "Langtang Valley",
      basePriceCents: 100_000,
      durationDays: 8,
      travelersCount: 4,
      isLocalTraveler: true,
      promoCode: "SHALOM5",
      configuredRules: SAMPLE_RULES,
    });

    expect(res.localDiscountAmount.amountCents).toBe(60_000);
    expect(res.groupDiscountAmount.amountCents).toBe(0);
    expect(res.promoDiscountAmount.amountCents).toBe(0);
    expect(res.totalDiscountAmount.amountCents).toBe(60_000);
    expect(res.netTotal.amountCents).toBe(340_000);
    expect(res.ruleVersion).toBe(2);
  });

  it("applies promo code SHALOM5 when eligible and highest", () => {
    const res = calculateTripPrice({
      tripTitle: "Poon Hill",
      basePriceCents: 100_000,
      durationDays: 5,
      travelersCount: 2,
      promoCode: "shalom5",
      configuredRules: SAMPLE_RULES,
    });

    expect(res.promoDiscountAmount.amountCents).toBe(10_000);
    expect(res.netTotal.amountCents).toBe(190_000);
  });

  it("deduplicates repeated add-ons and rejects incompatible add-ons", () => {
    const deduped = calculateTripPrice({
      tripTitle: "Everest Base Camp",
      basePriceCents: 100_000,
      durationDays: 12,
      travelersCount: 2,
      selectedAddons: [
        {
          slug: "private-porter",
          name: "Private Porter",
          priceCents: 2_500,
          pricingType: "PER_DAY",
          category: "SERVICE",
        },
        {
          slug: "private-porter",
          name: "Private Porter",
          priceCents: 2_500,
          pricingType: "PER_DAY",
          category: "SERVICE",
        },
      ],
    });

    expect(deduped.lineItems.filter((l) => l.type === "ADDON")).toHaveLength(1);
    expect(deduped.addonsSubtotal.amountCents).toBe(2_500 * 12 * 2);

    expect(() =>
      calculateTripPrice({
        tripTitle: "Everest Base Camp",
        basePriceCents: 100_000,
        durationDays: 12,
        travelersCount: 2,
        selectedAddons: [
          {
            slug: "shared-jeep",
            name: "Shared Jeep",
            priceCents: 10_000,
            pricingType: "PER_PERSON",
            category: "TRANSPORT",
            incompatibleWithSlug: "helicopter-upgrade",
          },
          {
            slug: "helicopter-upgrade",
            name: "Helicopter Charter",
            priceCents: 120_000,
            pricingType: "PER_GROUP",
            category: "TRANSPORT",
          },
        ],
      }),
    ).toThrow(/cannot be combined/);
  });

  it("rejects invalid effective duration adjustments", () => {
    expect(() =>
      calculateTripPrice({
        tripTitle: "Short Trek",
        basePriceCents: 50_000,
        durationDays: 3,
        travelersCount: 1,
        extraDays: -3,
      }),
    ).toThrow(/at least 1 day/);
  });
});
