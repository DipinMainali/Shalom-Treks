import { describe, expect, it } from "vitest";
import {
  calculateTripPrice,
  type PricingRuleInput,
} from "@/features/pricing/pricing-engine";

describe("Regression: stackable group discount metadata preservation", () => {
  it("preserves groupDiscountPercent and summary when a stackable GROUP_DISCOUNT combines with a non-stackable LOCAL_DISCOUNT or PROMO_CODE", () => {
    const rules: PricingRuleInput[] = [
      {
        id: "rule-stackable-group",
        name: "Stackable Group 5%",
        ruleType: "GROUP_DISCOUNT",
        calcMethod: "PERCENTAGE",
        value: 5,
        minTravelers: 2,
        maxTravelers: 10,
        stackable: true,
        isActive: true,
      },
      {
        id: "rule-nonstackable-local",
        name: "Local Resident 10%",
        ruleType: "LOCAL_DISCOUNT",
        calcMethod: "PERCENTAGE",
        value: 10,
        stackable: false,
        isActive: true,
      },
    ];

    const result = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 100_000,
      durationDays: 10,
      travelersCount: 2,
      isLocalTraveler: true,
      configuredRules: rules,
    });

    expect(result.groupDiscountAmount.amountCents).toBe(10_000);
    expect(result.localDiscountAmount.amountCents).toBe(20_000);
    expect(result.totalDiscountAmount.amountCents).toBe(30_000);
    expect(result.groupDiscountPercent).toBe(5);
    expect(result.appliedRuleSummary).toContain("Group discount of 5%");
    expect(result.appliedRuleSummary).toContain("Local traveler discount");
  });
});
