import { describe, expect, it } from "vitest";
import {
  calculateTripPrice,
  PricingAddonInput,
} from "@/features/pricing/pricing-engine";

describe("Pricing Engine - Authoritative minor unit calculations", () => {
  const sampleAddons: PricingAddonInput[] = [
    {
      slug: "private-porter",
      name: "Dedicated Porter",
      priceCents: 2500, // $25 / day
      pricingType: "PER_DAY",
      category: "SERVICE",
    },
    {
      slug: "jeep-upgrade",
      name: "Private Jeep",
      priceCents: 18000, // $180 / group
      pricingType: "PER_GROUP",
      category: "TRANSPORT",
    },
    {
      slug: "down-jacket",
      name: "Down Jacket Kit",
      priceCents: 4000, // $40 / person
      pricingType: "PER_PERSON",
      category: "GEAR",
    },
  ];

  it("calculates base price correctly for a single traveler without discounts", () => {
    const result = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 115000, // $1,150.00
      durationDays: 14,
      travelersCount: 1,
    });

    expect(result.travelersCount).toBe(1);
    expect(result.durationDays).toBe(14);
    expect(result.baseSubtotal.amountCents).toBe(115000);
    expect(result.groupDiscountPercent).toBe(0);
    expect(result.groupDiscountAmount.amountCents).toBe(0);
    expect(result.netTotal.amountCents).toBe(115000);
    expect(result.perPersonTotal.amountCents).toBe(115000);
  });

  it("applies a 5% group discount for 2 to 3 travelers", () => {
    const result = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 100000, // $1,000.00
      durationDays: 10,
      travelersCount: 2,
    });

    // Base subtotal = $1,000 * 2 = $2,000 (200000 cents)
    // 5% discount = $100 (10000 cents)
    // Net total = $1,900 (190000 cents)
    expect(result.baseSubtotal.amountCents).toBe(200000);
    expect(result.groupDiscountPercent).toBe(5);
    expect(result.groupDiscountAmount.amountCents).toBe(10000);
    expect(result.netTotal.amountCents).toBe(190000);
    expect(result.perPersonTotal.amountCents).toBe(95000);
  });

  it("applies a 10% group discount for 4 to 7 travelers", () => {
    const result = calculateTripPrice({
      tripTitle: "Everest Base Camp",
      basePriceCents: 100000,
      durationDays: 12,
      travelersCount: 4,
    });

    // Base subtotal = $1,000 * 4 = $4,000 (400000 cents)
    // 10% discount = $400 (40000 cents)
    // Net total = $3,600 (360000 cents)
    expect(result.groupDiscountPercent).toBe(10);
    expect(result.groupDiscountAmount.amountCents).toBe(40000);
    expect(result.netTotal.amountCents).toBe(360000);
    expect(result.perPersonTotal.amountCents).toBe(90000);
  });

  it("applies a 15% group discount for 8 or more travelers", () => {
    const result = calculateTripPrice({
      tripTitle: "Langtang Valley",
      basePriceCents: 100000,
      durationDays: 8,
      travelersCount: 8,
    });

    // Base subtotal = $1,000 * 8 = $8,000 (800000 cents)
    // 15% discount = $1,200 (120000 cents)
    // Net total = $6,800 (680000 cents)
    expect(result.groupDiscountPercent).toBe(15);
    expect(result.groupDiscountAmount.amountCents).toBe(120000);
    expect(result.netTotal.amountCents).toBe(680000);
  });

  it("computes all add-on types (PER_PERSON, PER_GROUP, PER_DAY) accurately", () => {
    const result = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 100000, // $1,000.00
      durationDays: 10,
      travelersCount: 2,
      selectedAddons: sampleAddons,
    });

    // Base: 2 * 100000 = 200000. Discount 5% = 10000. Net base = 190000.
    // Addons:
    // 1. Porter: $25 * 10 days * 2 travelers = 50000 cents ($500)
    // 2. Jeep: $180 * 1 group = 18000 cents ($180)
    // 3. Jacket: $40 * 2 persons = 8000 cents ($80)
    // Total addons = 50000 + 18000 + 8000 = 76000 cents ($760)
    // Net Total = 190000 + 76000 = 266000 cents ($2,660.00)
    expect(result.addonsSubtotal.amountCents).toBe(76000);
    expect(result.netTotal.amountCents).toBe(266000);
    expect(result.lineItems.length).toBe(4); // 1 base + 3 addons
  });

  it("adjusts properly for extra days", () => {
    const result = calculateTripPrice({
      tripTitle: "Poon Hill",
      basePriceCents: 50000, // $500 for 5 days => $100/day
      durationDays: 5,
      travelersCount: 1,
      extraDays: 2, // +2 days
    });

    // 5 days base = 50000 cents
    // 2 extra days at (50000/5)*2 = 20000 cents
    // Base subtotal = 70000 cents
    expect(result.durationDays).toBe(7);
    expect(result.baseSubtotal.amountCents).toBe(70000);
    expect(result.netTotal.amountCents).toBe(70000);
  });

  it("rejects invalid input combinations with clear errors", () => {
    expect(() =>
      calculateTripPrice({
        tripTitle: "Invalid",
        basePriceCents: 100000,
        durationDays: 10,
        travelersCount: 0,
      }),
    ).toThrow("Travelers count must be at least 1");

    expect(() =>
      calculateTripPrice({
        tripTitle: "Invalid",
        basePriceCents: 100000,
        durationDays: 0,
        travelersCount: 2,
      }),
    ).toThrow("Duration days must be at least 1");
  });
});
