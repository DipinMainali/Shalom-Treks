import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BUILDER_STEPS,
  canNavigateToStep,
  computeAddonSubtotalImpactCents,
  deriveGroupDiscountTiers,
  findAddonConflict,
  getTripBuilderCopy,
  tripBuilderCopy,
  validatePromoCodeAgainstRules,
  type AddonOption,
} from "@/features/trip-builder/trip-builder-copy";
import {
  calculateTripPrice,
  type PricingRuleInput,
} from "@/features/pricing/pricing-engine";

const ROOT = process.cwd();

function collectFilesRecursive(dirRelPath: string): string[] {
  const absDir = path.join(ROOT, dirRelPath);
  const results: string[] = [];
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    const rel = path.join(dirRelPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(rel));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      results.push(rel);
    }
  }
  return results;
}

function collectLeafKeyPaths(obj: unknown, prefix = ""): string[] {
  if (obj === null || typeof obj !== "object" || Array.isArray(obj)) {
    return [prefix];
  }
  const paths: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    paths.push(...collectLeafKeyPaths(v, next));
  }
  return paths.sort();
}

function getNestedValue(obj: unknown, keyPath: string): unknown {
  return keyPath.split(".").reduce<unknown>((acc, seg) => {
    if (acc && typeof acc === "object" && seg in acc) {
      return (acc as Record<string, unknown>)[seg];
    }
    return undefined;
  }, obj);
}

describe("Milestone 4: EN/HE Trip Builder Copy Parity", () => {
  it("keeps 100% symmetric keys and non-empty strings across English and Hebrew", () => {
    const enKeys = collectLeafKeyPaths(tripBuilderCopy.en);
    const heKeys = collectLeafKeyPaths(tripBuilderCopy.he);

    expect(enKeys).toEqual(heKeys);
    expect(enKeys.length).toBeGreaterThan(90);

    for (const keyPath of enKeys) {
      const enVal = getNestedValue(tripBuilderCopy.en, keyPath);
      const heVal = getNestedValue(tripBuilderCopy.he, keyPath);
      expect(typeof enVal, `en.${keyPath} must be string`).toBe("string");
      expect(typeof heVal, `he.${keyPath} must be string`).toBe("string");
      expect(String(enVal).trim().length, `en.${keyPath} empty`).toBeGreaterThan(0);
      expect(String(heVal).trim().length, `he.${keyPath} empty`).toBeGreaterThan(0);
    }

    expect(getTripBuilderCopy("en").steps[1].shortTitle).toBe("Route");
    expect(getTripBuilderCopy("he").steps[1].shortTitle).toBe("בחירת מסלול");
  });
});

describe("Milestone 4: Step Metadata & Navigation Helpers", () => {
  it("defines 4 ordered steps and enforces unlocked/visited navigation", () => {
    expect(BUILDER_STEPS).toEqual([1, 2, 3, 4]);

    // At step 1, only step 1 is unlocked
    expect(canNavigateToStep(1, 1, false)).toBe(true);
    expect(canNavigateToStep(2, 1, false)).toBe(false);
    expect(canNavigateToStep(4, 1, false)).toBe(false);

    // Once user reaches step 3, steps 1, 2, and 3 are clickable
    expect(canNavigateToStep(1, 3, false)).toBe(true);
    expect(canNavigateToStep(2, 3, false)).toBe(true);
    expect(canNavigateToStep(3, 3, false)).toBe(true);
    expect(canNavigateToStep(4, 3, false)).toBe(false);

    // After quote submission, only confirmation step 4 remains active until reset
    expect(canNavigateToStep(1, 4, true)).toBe(false);
    expect(canNavigateToStep(4, 4, true)).toBe(true);
  });
});

describe("Milestone 4: Live Group Tiers, Promo Validation & Conflict Detection", () => {
  const sampleRules: PricingRuleInput[] = [
    {
      id: "r-group-4",
      name: "Group 4-7 (10%)",
      ruleType: "GROUP_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 10,
      minTravelers: 4,
      maxTravelers: 7,
      isActive: true,
    },
    {
      id: "r-group-2",
      name: "Group 2-3 (5%)",
      ruleType: "GROUP_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 5,
      minTravelers: 2,
      maxTravelers: 3,
      isActive: true,
    },
    {
      id: "r-trip-special",
      name: "Everest VIP 12%",
      ruleType: "GROUP_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 12,
      tripId: "trip-ebc",
      minTravelers: 4,
      maxTravelers: 7,
      isActive: true,
    },
    {
      id: "r-inactive",
      name: "Disabled Group 50%",
      ruleType: "GROUP_DISCOUNT",
      calcMethod: "PERCENTAGE",
      value: 50,
      minTravelers: 2,
      isActive: false,
    },
    {
      id: "r-promo",
      name: "Shalom Welcome 5%",
      ruleType: "PROMO_CODE",
      calcMethod: "PERCENTAGE",
      value: 5,
      code: "SHALOM5",
      isActive: true,
    },
  ];

  it("derives group discount tiers strictly from active pricingRules", () => {
    expect(deriveGroupDiscountTiers(undefined, "trip-ann")).toEqual([]);
    expect(deriveGroupDiscountTiers([], "trip-ann")).toEqual([]);

    const annTiers = deriveGroupDiscountTiers(sampleRules, "trip-ann");
    expect(annTiers.map((t) => t.id)).toEqual(["r-group-2", "r-group-4"]);
    expect(annTiers[0].value).toBe(5);
    expect(annTiers[1].value).toBe(10);

    const ebcTiers = deriveGroupDiscountTiers(sampleRules, "trip-ebc");
    expect(ebcTiers.map((t) => t.id)).toContain("r-trip-special");
  });

  it("validates promo codes against active pricing rules honestly", () => {
    expect(
      validatePromoCodeAgainstRules("", sampleRules, "trip-ann", 0, 0).status,
    ).toBe("EMPTY");

    const applied = validatePromoCodeAgainstRules(
      "shalom5",
      sampleRules,
      "trip-ann",
      10000,
      10000,
    );
    expect(applied.status).toBe("APPLIED");
    expect(applied.matchedRuleName).toBe("Shalom Welcome 5%");

    const outbid = validatePromoCodeAgainstRules(
      "SHALOM5",
      sampleRules,
      "trip-ann",
      0,
      20000,
    );
    expect(outbid.status).toBe("OUTBID");

    const missing = validatePromoCodeAgainstRules(
      "FAKECODE",
      sampleRules,
      "trip-ann",
      0,
      0,
    );
    expect(missing.status).toBe("NOT_FOUND");
  });

  it("detects forward and reverse add-on incompatibility conflicts", () => {
    const addons: AddonOption[] = [
      {
        slug: "shared-jeep",
        nameEn: "Shared Jeep",
        nameHe: "ג׳יפ משותף",
        descriptionEn: null,
        descriptionHe: null,
        priceCents: 6000,
        pricingType: "PER_PERSON",
        category: "TRANSPORT",
        incompatibleWithSlug: "private-jeep",
      },
      {
        slug: "private-jeep",
        nameEn: "Private Jeep",
        nameHe: "ג׳יפ פרטי",
        descriptionEn: null,
        descriptionHe: null,
        priceCents: 18000,
        pricingType: "PER_GROUP",
        category: "TRANSPORT",
        incompatibleWithSlug: null,
      },
    ];

    // Forward check: private-jeep selected -> shared-jeep conflicts
    const forward = findAddonConflict(addons[0], ["private-jeep"], addons);
    expect(forward?.conflictingSlug).toBe("private-jeep");

    // Reverse check: shared-jeep selected -> private-jeep conflicts
    const reverse = findAddonConflict(addons[1], ["shared-jeep"], addons);
    expect(reverse?.conflictingSlug).toBe("shared-jeep");

    // Already selected item does not report conflict with itself
    expect(findAddonConflict(addons[0], ["shared-jeep"], addons)).toBeNull();
  });

  it("computes add-on live subtotal impacts consistent with calculateTripPrice", () => {
    const addons: AddonOption[] = [
      {
        slug: "private-porter",
        nameEn: "Dedicated Porter",
        nameHe: "סבל פרטי",
        descriptionEn: null,
        descriptionHe: null,
        priceCents: 2500,
        pricingType: "PER_DAY",
        category: "SERVICE",
      },
      {
        slug: "private-jeep",
        nameEn: "Private Jeep",
        nameHe: "ג׳יפ פרטי",
        descriptionEn: null,
        descriptionHe: null,
        priceCents: 18000,
        pricingType: "PER_GROUP",
        category: "TRANSPORT",
      },
      {
        slug: "down-jacket",
        nameEn: "Down Jacket",
        nameHe: "מעיל פוך",
        descriptionEn: null,
        descriptionHe: null,
        priceCents: 4000,
        pricingType: "PER_PERSON",
        category: "GEAR",
      },
    ];

    const travelersCount = 3;
    const durationDays = 10;
    const extraDays = 2;
    const effectiveDays = durationDays + extraDays;

    const previewTotalCents = addons.reduce(
      (sum, addon) =>
        sum +
        computeAddonSubtotalImpactCents(addon, travelersCount, effectiveDays),
      0,
    );

    const engineResult = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 100000,
      durationDays,
      travelersCount,
      extraDays,
      selectedAddons: addons.map((a) => ({
        slug: a.slug,
        name: a.nameEn,
        priceCents: a.priceCents,
        pricingType: a.pricingType as "PER_PERSON" | "PER_GROUP" | "PER_DAY",
        category: a.category,
        incompatibleWithSlug: a.incompatibleWithSlug,
      })),
    });

    expect(previewTotalCents).toBe(engineResult.addonsSubtotal.amountCents);
    expect(previewTotalCents).toBe(
      2500 * effectiveDays * travelersCount + 18000 + 4000 * travelersCount,
    );
  });
});

describe("Milestone 4: Design System Palette Compliance", () => {
  it("contains zero amber, yellow, or emerald classes across trip-builder files", () => {
    const files = [
      ...collectFilesRecursive("src/features/trip-builder"),
      "src/app/[locale]/trip-builder/page.tsx",
    ];

    expect(files.length).toBeGreaterThanOrEqual(8);

    for (const relPath of files) {
      const source = fs.readFileSync(path.join(ROOT, relPath), "utf8");
      expect(
        source,
        `${relPath} must not contain amber/yellow/emerald classes`,
      ).not.toMatch(/\b(amber|yellow|emerald)-\d+/i);
      expect(
        source,
        `${relPath} must not contain color names amber/yellow/emerald in classes`,
      ).not.toMatch(/\b(bg|text|border|ring)-(amber|yellow|emerald)\b/i);
    }

    const pageSource = fs.readFileSync(
      path.join(ROOT, "src/app/[locale]/trip-builder/page.tsx"),
      "utf8",
    );
    expect(pageSource).toContain("pb-32 lg:pb-16");
    expect(pageSource).not.toContain("getMessages");
  });

  it("verifies custom flat-vector isometric SaaS illustrations exist with fine-grained deselection wiring", () => {
    const isoDir = path.join(ROOT, "public", "images", "isometric");
    const expected = [
      "step-route-select.png",
      "step-party-dates.png",
      "step-addons-customize.png",
      "step-review-quote.png",
    ];
    for (const file of expected) {
      const abs = path.join(isoDir, file);
      expect(fs.existsSync(abs), `Missing isometric illustration: ${file}`).toBe(true);
      expect(fs.statSync(abs).size, `Too small isometric illustration: ${file}`).toBeGreaterThan(100_000);
    }
    expect(
      fs.existsSync(path.join(ROOT, "public", "images", "3d", "isometric")),
    ).toBe(false);

    const clientSrc = fs.readFileSync(
      path.join(ROOT, "src/features/trip-builder/components/trip-builder-client.tsx"),
      "utf8",
    );
    expect(clientSrc).toContain("handleRemoveAddon");
    expect(clientSrc).toContain("handleSwapAddon");
    expect(clientSrc).toContain("handleClearAddons");
  });
});
