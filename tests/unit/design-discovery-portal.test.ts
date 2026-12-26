import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  filterAndSortTrips,
  parseTripDiscoveryParams,
  toggleCompareSlug,
  type BudgetBand,
  type DiscoverableTrip,
  type DurationBand,
  type ElevationBand,
  type SeasonBand,
  type TripSortOption,
} from "@/features/trips/trip-discovery";
import { getTripsCopy } from "@/features/trips/trips-copy";
import { buildPortalTimeline } from "@/features/portal/portal-timeline";
import { getPortalCopy } from "@/features/portal/portal-copy";
import type { PortalLookupSummary } from "@/features/portal/types";

const ROOT = process.cwd();

function collectLeafPaths(obj: unknown, prefix = ""): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      Object.assign(out, collectLeafPaths(item, `${prefix}[${idx}]`));
    });
    return out;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      Object.assign(out, collectLeafPaths(v, next));
    }
    return out;
  }
  out[prefix] = obj;
  return out;
}

function collectSourceFiles(dirRelPath: string, exts: Set<string>): string[] {
  const absDir = path.join(ROOT, dirRelPath);
  if (!fs.existsSync(absDir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    const rel = path.join(dirRelPath, entry.name);
    if (entry.isDirectory()) {
      if (rel === path.join("src", "generated")) continue;
      results.push(...collectSourceFiles(rel, exts));
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      results.push(rel);
    }
  }
  return results;
}

const SAMPLE_TRIPS: DiscoverableTrip[] = [
  {
    id: "t-poon",
    slug: "poon-hill-sunrise",
    titleEn: "Poon Hill Sunrise",
    titleHe: "זריחה בפון היל",
    summaryEn: "Short foothills ridge walk.",
    summaryHe: "מסלול קצר ברכס.",
    durationDays: 5,
    difficulty: "EASY",
    maxAltitudeMeters: 3210,
    basePriceCents: 55000,
    featured: false,
    bestSeasons: "Sep-Nov, Mar-May, Dec-Feb",
    bookingMode: "INSTANT",
    destination: { slug: "annapurna", nameEn: "Annapurna", nameHe: "אנאפורנה" },
    category: { slug: "teahouse", nameEn: "Teahouse", nameHe: "בתי תה" },
  },
  {
    id: "t-langtang",
    slug: "langtang-valley",
    titleEn: "Langtang Valley & Kyanjin Ri",
    titleHe: "עמק לנגטנג וקינג׳ין רי",
    summaryEn: "Glacial alpine valley north of Kathmandu.",
    summaryHe: "עמק אלפיני קרחוני.",
    durationDays: 8,
    difficulty: "MODERATE",
    maxAltitudeMeters: 4773,
    basePriceCents: 89000,
    featured: true,
    bestSeasons: "Mar-May, Oct-Nov",
    bookingMode: "HYBRID",
    destination: { slug: "langtang", nameEn: "Langtang", nameHe: "לנגטנג" },
    category: { slug: "teahouse", nameEn: "Teahouse", nameHe: "בתי תה" },
  },
  {
    id: "t-ebc",
    slug: "everest-base-camp",
    titleEn: "Everest Base Camp",
    titleHe: "מחנה הבסיס של האוורסט",
    summaryEn: "Classic Khumbu high-altitude expedition.",
    summaryHe: "מסלול חומבו קלאסי לגובה רב.",
    durationDays: 14,
    difficulty: "CHALLENGING",
    maxAltitudeMeters: 5545,
    basePriceCents: 149000,
    featured: true,
    bestSeasons: "Spring (Mar-May), Autumn (Sep-Nov)",
    bookingMode: "HYBRID",
    destination: { slug: "everest", nameEn: "Everest", nameHe: "אוורסט" },
    category: { slug: "expedition", nameEn: "Expedition", nameHe: "משלחת" },
  },
  {
    id: "t-annapurna",
    slug: "annapurna-circuit",
    titleEn: "Annapurna Circuit",
    titleHe: "סובב אנאפורנה",
    summaryEn: "Thorong La high pass crossing.",
    summaryHe: "חציית מעבר ת׳ורונג לה.",
    durationDays: 12,
    difficulty: "DEMANDING",
    maxAltitudeMeters: 5416,
    basePriceCents: 118000,
    featured: false,
    bestSeasons: "Oct-Nov",
    bookingMode: "ENQUIRY_ONLY",
    destination: { slug: "annapurna", nameEn: "Annapurna", nameHe: "אנאפורנה" },
    category: { slug: "high-pass", nameEn: "High Pass", nameHe: "מעבר הרים" },
  },
];

describe("Trips Discovery: URL Param Parsing & Resilient Defaults", () => {
  it("handles empty strings and malformed params gracefully without throwing", () => {
    expect(
      parseTripDiscoveryParams({
        destination: "",
        category: "   ",
        difficulty: "",
        elevation: "",
        season: "",
        duration: "",
        maxBudget: "",
        sort: "",
      }),
    ).toEqual({
      destination: undefined,
      category: undefined,
      difficulty: undefined,
      elevation: undefined,
      season: undefined,
      duration: undefined,
      maxBudget: undefined,
      sort: undefined,
    });

    expect(
      parseTripDiscoveryParams({
        duration: "abc",
        elevation: "ORBIT",
        season: "MONSOON",
        maxBudget: "UNLIMITED",
        sort: "random-order",
      }),
    ).toEqual({
      destination: undefined,
      category: undefined,
      difficulty: undefined,
      elevation: undefined,
      season: undefined,
      duration: undefined,
      maxBudget: undefined,
      sort: undefined,
    });

    expect(parseTripDiscoveryParams({ duration: "0" }).duration).toBeUndefined();
    expect(parseTripDiscoveryParams({ duration: "120" }).duration).toBeUndefined();
  });

  it("parses valid filter, numeric duration, array, and sort parameters", () => {
    expect(
      parseTripDiscoveryParams({
        destination: ["everest", "langtang"],
        category: "expedition",
        difficulty: "challenging",
        elevation: "above_5000",
        season: "autumn",
        duration: "14",
        maxBudget: "over_1200",
        sort: "ALTITUDE-DESC",
      }),
    ).toEqual({
      destination: "everest",
      category: "expedition",
      difficulty: "CHALLENGING",
      elevation: "ABOVE_5000",
      season: "AUTUMN",
      duration: 14,
      maxBudget: "OVER_1200",
      sort: "altitude-desc",
    });

    expect(parseTripDiscoveryParams({ duration: "classic" }).duration).toBe(
      "CLASSIC",
    );
  });
});

describe("Trips Discovery: Multi-Criteria Filtering, Sorting & Compare Cap", () => {
  it.each<{ band: ElevationBand; expectedSlugs: string[] }>([
    { band: "UNDER_4000", expectedSlugs: ["poon-hill-sunrise"] },
    { band: "4000_5000", expectedSlugs: ["langtang-valley"] },
    {
      band: "ABOVE_5000",
      expectedSlugs: ["annapurna-circuit", "everest-base-camp"],
    },
  ])("filters by elevation band $band", ({ band, expectedSlugs }) => {
    const slugs = filterAndSortTrips(SAMPLE_TRIPS, { elevation: band })
      .map((t) => t.slug)
      .sort();
    expect(slugs).toEqual([...expectedSlugs].sort());
  });

  it.each<{ season: SeasonBand; expectedSlugs: string[] }>([
    {
      season: "SPRING",
      expectedSlugs: ["everest-base-camp", "langtang-valley", "poon-hill-sunrise"],
    },
    {
      season: "AUTUMN",
      expectedSlugs: [
        "annapurna-circuit",
        "everest-base-camp",
        "langtang-valley",
        "poon-hill-sunrise",
      ],
    },
    { season: "WINTER", expectedSlugs: ["poon-hill-sunrise"] },
  ])("filters by season $season", ({ season, expectedSlugs }) => {
    const slugs = filterAndSortTrips(SAMPLE_TRIPS, { season })
      .map((t) => t.slug)
      .sort();
    expect(slugs).toEqual([...expectedSlugs].sort());
  });

  it.each<{ duration: DurationBand | number; expectedSlugs: string[] }>([
    { duration: "SHORT", expectedSlugs: ["poon-hill-sunrise"] },
    { duration: "CLASSIC", expectedSlugs: ["langtang-valley"] },
    {
      duration: "EXPEDITION",
      expectedSlugs: ["annapurna-circuit", "everest-base-camp"],
    },
    { duration: 12, expectedSlugs: ["annapurna-circuit"] },
  ])("filters by duration $duration", ({ duration, expectedSlugs }) => {
    const slugs = filterAndSortTrips(SAMPLE_TRIPS, { duration })
      .map((t) => t.slug)
      .sort();
    expect(slugs).toEqual([...expectedSlugs].sort());
  });

  it.each<{ maxBudget: BudgetBand; expectedSlugs: string[] }>([
    { maxBudget: "UNDER_800", expectedSlugs: ["poon-hill-sunrise"] },
    {
      maxBudget: "800_1200",
      expectedSlugs: ["annapurna-circuit", "langtang-valley"],
    },
    { maxBudget: "OVER_1200", expectedSlugs: ["everest-base-camp"] },
  ])("filters by USD budget ceiling $maxBudget", ({ maxBudget, expectedSlugs }) => {
    const slugs = filterAndSortTrips(SAMPLE_TRIPS, { maxBudget })
      .map((t) => t.slug)
      .sort();
    expect(slugs).toEqual([...expectedSlugs].sort());
  });

  it("filters by difficulty and sorts deterministically", () => {
    expect(
      filterAndSortTrips(SAMPLE_TRIPS, { difficulty: "MODERATE" }).map(
        (t) => t.slug,
      ),
    ).toEqual(["langtang-valley"]);

    const sortCases: Array<[TripSortOption, string[]]> = [
      [
        "price-asc",
        [
          "poon-hill-sunrise",
          "langtang-valley",
          "annapurna-circuit",
          "everest-base-camp",
        ],
      ],
      [
        "price-desc",
        [
          "everest-base-camp",
          "annapurna-circuit",
          "langtang-valley",
          "poon-hill-sunrise",
        ],
      ],
      [
        "duration-asc",
        [
          "poon-hill-sunrise",
          "langtang-valley",
          "annapurna-circuit",
          "everest-base-camp",
        ],
      ],
      [
        "altitude-desc",
        [
          "everest-base-camp",
          "annapurna-circuit",
          "langtang-valley",
          "poon-hill-sunrise",
        ],
      ],
    ];

    for (const [sort, expectedOrder] of sortCases) {
      expect(
        filterAndSortTrips(SAMPLE_TRIPS, { sort }).map((t) => t.slug),
      ).toEqual(expectedOrder);
    }
  });

  it("enforces max-3 comparison cap and toggles existing slugs off", () => {
    let selected: string[] = [];
    selected = toggleCompareSlug(selected, "poon-hill-sunrise");
    selected = toggleCompareSlug(selected, "langtang-valley");
    selected = toggleCompareSlug(selected, "everest-base-camp");
    expect(selected).toEqual([
      "poon-hill-sunrise",
      "langtang-valley",
      "everest-base-camp",
    ]);

    // Adding a 4th caps at 3 by evicting the oldest selection
    selected = toggleCompareSlug(selected, "annapurna-circuit");
    expect(selected).toHaveLength(3);
    expect(selected).toEqual([
      "langtang-valley",
      "everest-base-camp",
      "annapurna-circuit",
    ]);

    // Toggling an already-selected slug removes it
    selected = toggleCompareSlug(selected, "everest-base-camp");
    expect(selected).toEqual(["langtang-valley", "annapurna-circuit"]);
  });
});

describe("Bilingual Dictionary Parity: Trips & Portal Copy", () => {
  it("keeps 100% EN/HE leaf-key parity and non-empty strings in TRIPS_COPY", () => {
    const enLeaves = collectLeafPaths(getTripsCopy("en"));
    const heLeaves = collectLeafPaths(getTripsCopy("he"));

    expect(Object.keys(heLeaves).sort()).toEqual(Object.keys(enLeaves).sort());
    expect(Object.keys(enLeaves).length).toBeGreaterThan(50);

    for (const [key, val] of Object.entries(enLeaves)) {
      expect(typeof val, `trips.en.${key}`).toBe("string");
      expect(String(val).trim().length, `trips.en.${key} empty`).toBeGreaterThan(0);
    }
    for (const [key, val] of Object.entries(heLeaves)) {
      expect(typeof val, `trips.he.${key}`).toBe("string");
      expect(String(val).trim().length, `trips.he.${key} empty`).toBeGreaterThan(0);
    }
  });

  it("keeps 100% EN/HE leaf-key parity and non-empty strings in PORTAL_COPY", () => {
    const enLeaves = collectLeafPaths(getPortalCopy("en"));
    const heLeaves = collectLeafPaths(getPortalCopy("he"));

    expect(Object.keys(heLeaves).sort()).toEqual(Object.keys(enLeaves).sort());

    for (const [key, val] of Object.entries(enLeaves)) {
      expect(typeof val, `portal.en.${key}`).toBe("string");
      expect(String(val).trim().length, `portal.en.${key} empty`).toBeGreaterThan(0);
    }
    for (const [key, val] of Object.entries(heLeaves)) {
      expect(typeof val, `portal.he.${key}`).toBe("string");
      expect(String(val).trim().length, `portal.he.${key} empty`).toBeGreaterThan(0);
    }
  });
});

describe("Portal Timeline: Quote & Booking Statuses + Strict PII Guard", () => {
  const futureDate = new Date("2028-01-01T00:00:00.000Z");
  const now = new Date("2026-12-26T00:00:00.000Z");

  const makeSummary = (
    overrides: Partial<PortalLookupSummary>,
  ): PortalLookupSummary => ({
    kind: "QUOTE",
    reference: "ST-TEST-100",
    status: "ISSUED",
    tripTitleEn: "Annapurna Circuit",
    tripTitleHe: "סובב אנאפורנה",
    travelersCount: 2,
    durationDays: 12,
    departureDate: null,
    currency: "USD",
    totalAmountCents: 200000,
    depositAmountCents: null,
    paidAmountCents: null,
    balanceDueCents: null,
    validUntil: futureDate.toISOString(),
    targetPath: "/quotes/ST-TEST-100",
    ...overrides,
  });

  const piiForbiddenPayload = {
    passportDetails: "IL-SECRET-998877",
    emergencyContact: "HIDDEN-EMERGENCY-CONTACT",
    rejectionReason: "INTERNAL-REJECTION-NOTE",
    notes: "CONFIDENTIAL-STAFF-NOTE",
    specialRequests: "PRIVATE-DIETARY-NOTE",
  };

  it.each([
    "DRAFT",
    "SENT",
    "CHANGES_REQUESTED",
    "REVISION_REQUESTED",
    "ACCEPTED",
    "REJECTED",
    "EXPIRED",
  ])("builds EN and HE quote timeline for status %s without leaking PII", (status) => {
    // Attach sensitive fields onto a runtime object to confirm timeline never reads/embeds them
    const summaryWithInjectedPii = {
      ...makeSummary({ status }),
      ...piiForbiddenPayload,
    } as PortalLookupSummary;

    for (const locale of ["en", "he"] as const) {
      const steps = buildPortalTimeline(summaryWithInjectedPii, locale, now);
      expect(steps.length).toBe(4);
      expect(steps.map((s) => s.stepNumber)).toEqual([1, 2, 3, 4]);

      for (const step of steps) {
        expect(step.title.trim().length).toBeGreaterThan(0);
        expect(step.description.trim().length).toBeGreaterThan(0);
      }

      if (status === "ACCEPTED") {
        expect(steps[2].state).toBe("completed");
        expect(steps[3].state).toBe("current");
      } else if (status === "REJECTED" || status === "EXPIRED") {
        expect(steps[2].state).toBe("attention");
        expect(steps[3].state).toBe("upcoming");
      } else {
        expect(steps[2].state).toBe("current");
      }

      const serialized = JSON.stringify(steps);
      for (const [field, value] of Object.entries(piiForbiddenPayload)) {
        expect(serialized).not.toContain(field);
        expect(serialized).not.toContain(value);
      }
    }
  });

  it.each<{
    status: string;
    paidAmountCents: number;
    balanceDueCents: number;
    expectedDepositState: string;
    expectedBalanceState: string;
    expectedLength: number;
  }>([
    {
      status: "PENDING_PAYMENT",
      paidAmountCents: 0,
      balanceDueCents: 200000,
      expectedDepositState: "current",
      expectedBalanceState: "upcoming",
      expectedLength: 5,
    },
    {
      status: "CONFIRMED",
      paidAmountCents: 40000,
      balanceDueCents: 160000,
      expectedDepositState: "completed",
      expectedBalanceState: "current",
      expectedLength: 5,
    },
    {
      status: "CONFIRMED",
      paidAmountCents: 200000,
      balanceDueCents: 0,
      expectedDepositState: "completed",
      expectedBalanceState: "completed",
      expectedLength: 5,
    },
    {
      status: "CANCELLED",
      paidAmountCents: 0,
      balanceDueCents: 200000,
      expectedDepositState: "attention",
      expectedBalanceState: "attention",
      expectedLength: 3,
    },
  ])(
    "builds EN and HE booking timeline for $status (paid=$paidAmountCents) without leaking PII",
    ({
      status,
      paidAmountCents,
      balanceDueCents,
      expectedDepositState,
      expectedBalanceState,
      expectedLength,
    }) => {
      const bookingWithPii = {
        ...makeSummary({
          kind: "BOOKING",
          reference: "BK-TEST-200",
          status,
          depositAmountCents: 40000,
          paidAmountCents,
          balanceDueCents,
          departureDate: futureDate.toISOString(),
          targetPath: "/booking/BK-TEST-200",
        }),
        ...piiForbiddenPayload,
      } as PortalLookupSummary;

      for (const locale of ["en", "he"] as const) {
        const steps = buildPortalTimeline(bookingWithPii, locale, now);
        expect(steps).toHaveLength(expectedLength);

        if (status === "CANCELLED") {
          expect(steps[2].state).toBe("attention");
        } else {
          expect(steps[2].state).toBe(expectedDepositState);
          expect(steps[3].state).toBe(expectedBalanceState);
        }

        const serialized = JSON.stringify(steps);
        for (const [field, value] of Object.entries(piiForbiddenPayload)) {
          expect(serialized).not.toContain(field);
          expect(serialized).not.toContain(value);
        }
      }
    },
  );
});

describe("Global Palette & Design System Documentation Audit", () => {
  it("contains zero yellow/amber/emerald/teal/dark:bg-slate-900 across src/, public/, scripts/, and messages/", () => {
    const exts = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".json", ".svg"]);
    const files = [
      ...collectSourceFiles("src", exts),
      ...collectSourceFiles("public", exts),
      ...collectSourceFiles("scripts", exts),
      ...collectSourceFiles("messages", exts),
    ];

    expect(files.length).toBeGreaterThan(50);

    const forbiddenTailwind = /\b(amber|yellow|emerald|teal)-\d+/i;
    const forbiddenHex =
      /#(fbbf24|f59e0b|fcd34d|fde68a|d97706|b45309|eab308|facc15|ca8a04|b4f5e9)\b/i;

    for (const relPath of files) {
      const content = fs.readFileSync(path.join(ROOT, relPath), "utf8");
      expect(
        forbiddenTailwind.test(content),
        `Forbidden Tailwind color class in ${relPath}`,
      ).toBe(false);
      expect(
        forbiddenHex.test(content),
        `Forbidden amber/yellow/teal hex color in ${relPath}`,
      ).toBe(false);
      expect(
        content.includes("dark:bg-slate-900"),
        `Forbidden dark:bg-slate-900 in ${relPath}`,
      ).toBe(false);
    }
  });

  it("verifies SHALOM_TREKS_DESIGN_SYSTEM_AND_AI_PROMPTS.md covers all 8 brand hexes, public pages, Trip Builder, and all 9 admin routes", () => {
    const docPath = path.join(ROOT, "SHALOM_TREKS_DESIGN_SYSTEM_AND_AI_PROMPTS.md");
    expect(fs.existsSync(docPath)).toBe(true);

    const doc = fs.readFileSync(docPath, "utf8");

    const requiredBrandHexes = [
      "#0b1628",
      "#142640",
      "#24476b",
      "#4fc3e0",
      "#9be3f2",
      "#f5f7fa",
      "#dce5ef",
      "#ffffff",
    ];
    for (const hex of requiredBrandHexes) {
      expect(doc.toLowerCase()).toContain(hex);
    }

    const requiredRoutes = [
      "/[locale]",
      "/[locale]/trips",
      "/[locale]/trips/[slug]",
      "/[locale]/destinations",
      "/[locale]/guides",
      "/[locale]/portal",
      "/[locale]/trip-builder",
      "/admin",
      "/admin/login",
      "/admin/enquiries",
      "/admin/quotes",
      "/admin/bookings",
      "/admin/catalog",
      "/admin/customers",
      "/admin/messages",
      "/admin/reports",
    ];
    for (const route of requiredRoutes) {
      expect(doc, `Missing route coverage: ${route}`).toContain(route);
    }
  });
});
