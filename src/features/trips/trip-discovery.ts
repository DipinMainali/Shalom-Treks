import { z } from "zod";
import type { TripCardData } from "@/features/trips/components/trip-card";

export type ElevationBand = "UNDER_4000" | "4000_5000" | "ABOVE_5000";
export type SeasonBand = "SPRING" | "AUTUMN" | "WINTER";
export type DurationBand = "SHORT" | "CLASSIC" | "EXPEDITION";
export type BudgetBand = "UNDER_800" | "800_1200" | "OVER_1200";
export type TripSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "duration-asc"
  | "altitude-desc";

export interface TripDiscoveryFilters {
  destination?: string;
  category?: string;
  difficulty?: string;
  elevation?: ElevationBand;
  season?: SeasonBand;
  duration?: DurationBand | number;
  maxBudget?: BudgetBand;
  sort?: TripSortOption;
}

export interface DiscoverableTrip extends TripCardData {
  startingPoint?: string | null;
  endingPoint?: string | null;
  depositPercent?: number;
}

function firstParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function emptyToUndefined(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

const elevationSchema = z.enum(["UNDER_4000", "4000_5000", "ABOVE_5000"]);
const seasonSchema = z.enum(["SPRING", "AUTUMN", "WINTER"]);
const budgetSchema = z.enum(["UNDER_800", "800_1200", "OVER_1200"]);
const sortSchema = z.enum([
  "featured",
  "price-asc",
  "price-desc",
  "duration-asc",
  "altitude-desc",
]);
const durationBandSchema = z.enum(["SHORT", "CLASSIC", "EXPEDITION"]);

function parseDurationValue(
  raw: string | undefined,
): DurationBand | number | undefined {
  if (!raw) return undefined;
  const upper = raw.toUpperCase();
  const band = durationBandSchema.safeParse(upper);
  if (band.success) return band.data;

  const num = Number(raw);
  if (Number.isInteger(num) && num > 0 && num <= 90) {
    return num;
  }
  return undefined;
}

const rawSearchSchema = z.object({
  destination: z
    .preprocess(emptyToUndefined, z.string().max(80).optional())
    .catch(undefined),
  category: z
    .preprocess(emptyToUndefined, z.string().max(80).optional())
    .catch(undefined),
  difficulty: z
    .preprocess(emptyToUndefined, z.string().max(40).optional())
    .catch(undefined),
  elevation: z
    .preprocess(emptyToUndefined, elevationSchema.optional())
    .catch(undefined),
  season: z
    .preprocess(emptyToUndefined, seasonSchema.optional())
    .catch(undefined),
  duration: z
    .preprocess(emptyToUndefined, z.string().max(24).optional())
    .catch(undefined),
  maxBudget: z
    .preprocess(emptyToUndefined, budgetSchema.optional())
    .catch(undefined),
  sort: z
    .preprocess(emptyToUndefined, sortSchema.optional())
    .catch(undefined),
});

export function parseTripDiscoveryParams(
  rawParams: Record<string, string | string[] | undefined>,
): TripDiscoveryFilters {
  const normalized = {
    destination: firstParam(rawParams.destination),
    category: firstParam(rawParams.category),
    difficulty: firstParam(rawParams.difficulty),
    elevation: firstParam(rawParams.elevation)?.toUpperCase(),
    season: firstParam(rawParams.season)?.toUpperCase(),
    duration: firstParam(rawParams.duration),
    maxBudget: firstParam(rawParams.maxBudget)?.toUpperCase(),
    sort: firstParam(rawParams.sort)?.toLowerCase(),
  };

  const parsed = rawSearchSchema.safeParse(normalized);
  if (!parsed.success) {
    return {};
  }

  return {
    destination: parsed.data.destination,
    category: parsed.data.category,
    difficulty: parsed.data.difficulty?.toUpperCase(),
    elevation: parsed.data.elevation,
    season: parsed.data.season,
    duration: parseDurationValue(parsed.data.duration),
    maxBudget: parsed.data.maxBudget,
    sort: parsed.data.sort,
  };
}

const MONTH_ALIASES: Record<string, number> = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

const SEASON_MONTHS: Record<SeasonBand, number[]> = {
  SPRING: [3, 4, 5],
  AUTUMN: [9, 10, 11],
  WINTER: [12, 1, 2],
};

function extractCoveredMonths(bestSeasons: string): Set<number> {
  const covered = new Set<number>();
  const lower = bestSeasons.toLowerCase();

  const segments = lower.split(/[,;/]+/);
  for (const segment of segments) {
    const normalizedSegment = segment.replace(/[-–—]/g, " - ");
    const tokens = normalizedSegment
      .split(/\s+/)
      .map((t) => t.replace(/[^a-z-]/g, ""))
      .filter(Boolean);

    const foundMonths = tokens
      .map((tok) => MONTH_ALIASES[tok])
      .filter((m): m is number => typeof m === "number");

    if (foundMonths.length >= 2 && normalizedSegment.includes("-")) {
      const start = foundMonths[0];
      const end = foundMonths[foundMonths.length - 1];
      let cursor = start;
      for (let guard = 0; guard < 12; guard++) {
        covered.add(cursor);
        if (cursor === end) break;
        cursor = cursor === 12 ? 1 : cursor + 1;
      }
    } else {
      for (const m of foundMonths) {
        covered.add(m);
      }
    }
  }

  return covered;
}

export function matchesSeasonBand(
  bestSeasons: string | null | undefined,
  season: SeasonBand,
): boolean {
  if (!bestSeasons) return false;
  const lower = bestSeasons.toLowerCase();

  if (season === "SPRING" && (lower.includes("spring") || lower.includes("אביב"))) {
    return true;
  }
  if (
    season === "AUTUMN" &&
    (lower.includes("autumn") || lower.includes("fall") || lower.includes("סתיו"))
  ) {
    return true;
  }
  if (season === "WINTER" && (lower.includes("winter") || lower.includes("חורף"))) {
    return true;
  }

  const covered = extractCoveredMonths(bestSeasons);
  return SEASON_MONTHS[season].some((month) => covered.has(month));
}

export function matchesElevationBand(
  maxAltitudeMeters: number | null | undefined,
  band: ElevationBand,
): boolean {
  if (!maxAltitudeMeters || maxAltitudeMeters <= 0) return false;
  if (band === "UNDER_4000") return maxAltitudeMeters < 4000;
  if (band === "4000_5000") {
    return maxAltitudeMeters >= 4000 && maxAltitudeMeters <= 5000;
  }
  return maxAltitudeMeters > 5000;
}

export function matchesDurationFilter(
  durationDays: number,
  duration: DurationBand | number,
): boolean {
  if (typeof duration === "number") {
    return durationDays === duration;
  }
  if (duration === "SHORT") return durationDays <= 6;
  if (duration === "CLASSIC") return durationDays >= 7 && durationDays <= 11;
  return durationDays >= 12;
}

export function matchesBudgetBand(
  basePriceCents: number,
  budget: BudgetBand,
): boolean {
  if (budget === "UNDER_800") return basePriceCents < 80000;
  if (budget === "800_1200") {
    return basePriceCents >= 80000 && basePriceCents <= 120000;
  }
  return basePriceCents > 120000;
}

export function filterAndSortTrips<T extends DiscoverableTrip>(
  trips: T[],
  filters: TripDiscoveryFilters,
): T[] {
  const filtered = trips.filter((trip) => {
    if (filters.destination && trip.destination.slug !== filters.destination) {
      return false;
    }
    if (filters.category && trip.category.slug !== filters.category) {
      return false;
    }
    if (
      filters.difficulty &&
      trip.difficulty.toUpperCase() !== filters.difficulty.toUpperCase()
    ) {
      return false;
    }
    if (
      filters.elevation &&
      !matchesElevationBand(trip.maxAltitudeMeters, filters.elevation)
    ) {
      return false;
    }
    if (filters.season && !matchesSeasonBand(trip.bestSeasons, filters.season)) {
      return false;
    }
    if (
      filters.duration !== undefined &&
      !matchesDurationFilter(trip.durationDays, filters.duration)
    ) {
      return false;
    }
    if (
      filters.maxBudget &&
      !matchesBudgetBand(trip.basePriceCents, filters.maxBudget)
    ) {
      return false;
    }
    return true;
  });

  const sort = filters.sort ?? "featured";
  return [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.basePriceCents - b.basePriceCents;
    if (sort === "price-desc") return b.basePriceCents - a.basePriceCents;
    if (sort === "duration-asc") return a.durationDays - b.durationDays;
    if (sort === "altitude-desc") {
      return (b.maxAltitudeMeters ?? 0) - (a.maxAltitudeMeters ?? 0);
    }
    const featuredDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featuredDiff !== 0) return featuredDiff;
    return a.durationDays - b.durationDays;
  });
}

export function countActiveDiscoveryFilters(
  filters: TripDiscoveryFilters,
): number {
  let count = 0;
  if (filters.destination) count += 1;
  if (filters.category) count += 1;
  if (filters.difficulty) count += 1;
  if (filters.elevation) count += 1;
  if (filters.season) count += 1;
  if (filters.duration !== undefined) count += 1;
  if (filters.maxBudget) count += 1;
  return count;
}

export function toggleCompareSlug(
  currentSlugs: string[],
  slug: string,
  maxItems = 3,
): string[] {
  if (currentSlugs.includes(slug)) {
    return currentSlugs.filter((s) => s !== slug);
  }
  if (currentSlugs.length >= maxItems) {
    return [...currentSlugs.slice(1), slug];
  }
  return [...currentSlugs, slug];
}
