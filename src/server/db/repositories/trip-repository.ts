import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled, getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import {
  fetchAddonsFromRust,
  fetchTripBySlugFromRust,
  fetchTripsFromRust,
} from "@/server/data/rust-catalog-adapter";
import {
  createAdminAddonInRust,
  createAdminTripInRust,
  deleteAdminAddonInRust,
  deleteAdminTripInRust,
  fetchAdminAddonsFromRust,
  fetchAdminTripsFromRust,
  updateAdminAddonInRust,
  updateAdminTripInRust,
} from "@/server/data/rust-admin-adapter";

export interface GetAllTripsOptions {
  destinationSlug?: string;
  categorySlug?: string;
  durationDays?: number;
  difficulty?: string;
  featuredOnly?: boolean;
  includeUnpublished?: boolean;
}

function toDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value);
}

async function fetchAllTrips(options?: GetAllTripsOptions) {
  return prisma.trip.findMany({
    where: {
      ...(options?.includeUnpublished ? {} : { isPublished: true }),
      ...(options?.destinationSlug
        ? { destination: { slug: options.destinationSlug } }
        : {}),
      ...(options?.categorySlug
        ? { category: { slug: options.categorySlug } }
        : {}),
      ...(options?.durationDays ? { durationDays: options.durationDays } : {}),
      ...(options?.difficulty ? { difficulty: options.difficulty } : {}),
      ...(options?.featuredOnly ? { featured: true } : {}),
    },
    include: {
      destination: true,
      category: true,
    },
    orderBy: {
      durationDays: "asc",
    },
  });
}

const getCachedAllTrips = unstable_cache(
  async (optionsKey: string) => {
    const parsed = JSON.parse(optionsKey) as GetAllTripsOptions;
    return fetchAllTrips(parsed);
  },
  ["catalog:getAllTrips"],
  { tags: ["catalog"], revalidate: 3600 },
);

export async function getAllTrips(options?: GetAllTripsOptions) {
  const normalized: GetAllTripsOptions = {
    destinationSlug: options?.destinationSlug,
    categorySlug: options?.categorySlug,
    durationDays: options?.durationDays,
    difficulty: options?.difficulty,
    featuredOnly: options?.featuredOnly,
    includeUnpublished: options?.includeUnpublished,
  };

  const source = getCatalogDataSource();
  if (source === "api") {
    if (normalized.includeUnpublished) {
      const token = await getAdminAccessTokenFromCookies();
      if (token) return fetchAdminTripsFromRust(token);
    }
    return fetchTripsFromRust(normalized);
  }
  if (source === "unconfigured") {
    return [];
  }

  let trips: Awaited<ReturnType<typeof fetchAllTrips>>;
  try {
    trips = await getCachedAllTrips(JSON.stringify(normalized));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("incrementalCache missing")
    ) {
      trips = await fetchAllTrips(normalized);
    } else {
      throw error;
    }
  }

  return trips.map((trip) => ({
    ...trip,
    createdAt: toDate(trip.createdAt),
    updatedAt: toDate(trip.updatedAt),
    destination: {
      ...trip.destination,
      createdAt: toDate(trip.destination.createdAt),
      updatedAt: toDate(trip.destination.updatedAt),
    },
    category: {
      ...trip.category,
      createdAt: toDate(trip.category.createdAt),
      updatedAt: toDate(trip.category.updatedAt),
    },
  }));
}

async function fetchTripSearchOptions() {
  const [categories, tripDurations, tripDifficulties] = await Promise.all([
    prisma.tripCategory.findMany({
      select: { slug: true, nameEn: true, nameHe: true },
      orderBy: { nameEn: "asc" },
    }),
    prisma.trip.findMany({
      where: { isPublished: true },
      select: { durationDays: true },
      distinct: ["durationDays"],
      orderBy: { durationDays: "asc" },
    }),
    prisma.trip.findMany({
      where: { isPublished: true },
      select: { difficulty: true },
      distinct: ["difficulty"],
      orderBy: { difficulty: "asc" },
    }),
  ]);

  return {
    categories,
    durations: tripDurations.map(({ durationDays }) => durationDays),
    difficulties: tripDifficulties.map(({ difficulty }) => difficulty),
  };
}

const getCachedTripSearchOptions = unstable_cache(
  async () => fetchTripSearchOptions(),
  ["catalog:getTripSearchOptions"],
  { tags: ["catalog"], revalidate: 3600 },
);

export async function getTripSearchOptions() {
  const source = getCatalogDataSource();
  if (source === "api") {
    const trips = await fetchTripsFromRust();
    const catMap = new Map<string, { slug: string; nameEn: string; nameHe: string }>();
    const durationSet = new Set<number>();
    const difficultySet = new Set<string>();
    for (const trip of trips) {
      if (trip.category.slug && !catMap.has(trip.category.slug)) {
        catMap.set(trip.category.slug, {
          slug: trip.category.slug,
          nameEn: trip.category.nameEn,
          nameHe: trip.category.nameHe,
        });
      }
      durationSet.add(trip.durationDays);
      difficultySet.add(trip.difficulty);
    }
    return {
      categories: Array.from(catMap.values()).sort((a, b) =>
        a.nameEn.localeCompare(b.nameEn),
      ),
      durations: Array.from(durationSet).sort((a, b) => a - b),
      difficulties: Array.from(difficultySet).sort(),
    };
  }
  if (source === "unconfigured") {
    return { categories: [], durations: [], difficulties: [] };
  }

  try {
    return await getCachedTripSearchOptions();
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("incrementalCache missing")
    ) {
      return fetchTripSearchOptions();
    }
    throw error;
  }
}

export async function getTripBySlug(slug: string, includeUnpublished = false) {
  const source = getCatalogDataSource();
  if (source === "api") {
    return fetchTripBySlugFromRust(slug);
  }
  if (source === "unconfigured") {
    return null;
  }

  // Intentionally uncached so live Departure seat counts (maxCapacity / bookedSeats)
  // are always fresh on trip detail pages and authoritative quote/booking checks.
  return prisma.trip.findFirst({
    where: {
      slug,
      ...(includeUnpublished ? {} : { isPublished: true }),
    },
    include: {
      destination: true,
      category: true,
      itinerary: {
        orderBy: { dayNumber: "asc" },
      },
      addons: true,
      departures: {
        where: {
          startDate: { gte: new Date() },
          status: { not: "CANCELLED" },
        },
        orderBy: { startDate: "asc" },
      },
    },
  });
}

async function fetchAllAddons(includeInactive = false) {
  return prisma.tripAddon.findMany({
    where: includeInactive ? undefined : { isActive: true },
    orderBy: { category: "asc" },
  });
}

const getCachedAllAddons = unstable_cache(
  async (includeInactive: boolean) => fetchAllAddons(includeInactive),
  ["catalog:getAllAddons"],
  { tags: ["catalog"], revalidate: 3600 },
);

export async function getAllAddons(includeInactive = false) {
  const source = getCatalogDataSource();
  if (source === "api") {
    if (includeInactive) {
      const token = await getAdminAccessTokenFromCookies();
      if (token) return fetchAdminAddonsFromRust(token);
    }
    return fetchAddonsFromRust();
  }
  if (source === "unconfigured") {
    return [];
  }

  let addons: Awaited<ReturnType<typeof fetchAllAddons>>;
  try {
    addons = await getCachedAllAddons(includeInactive);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("incrementalCache missing")
    ) {
      addons = await fetchAllAddons(includeInactive);
    } else {
      throw error;
    }
  }

  return addons.map((addon) => ({
    ...addon,
    createdAt: toDate(addon.createdAt),
    updatedAt: toDate(addon.updatedAt),
  }));
}

export async function getAllCategories() {
  if (isBackendApiEnabled()) {
    const trips = await fetchTripsFromRust();
    const map = new Map<string, (typeof trips)[number]["category"]>();
    for (const t of trips) {
      if (t.category.slug && !map.has(t.category.slug)) {
        map.set(t.category.slug, t.category);
      }
    }
    return Array.from(map.values()).sort((a, b) =>
      a.nameEn.localeCompare(b.nameEn),
    );
  }
  return prisma.tripCategory.findMany({
    orderBy: { nameEn: "asc" },
  });
}

export async function createTrip(data: {
  slug: string;
  titleEn: string;
  titleHe: string;
  summaryEn: string;
  summaryHe: string;
  descriptionEn: string;
  descriptionHe: string;
  durationDays: number;
  difficulty: string;
  maxAltitudeMeters?: number | null;
  bestSeasons: string;
  startingPoint?: string | null;
  endingPoint?: string | null;
  basePriceCents: number;
  featured?: boolean;
  bookingMode?: string;
  depositPercent?: number;
  isPublished?: boolean;
  destinationId: string;
  categoryId: string;
  inclusionsEn?: string | null;
  inclusionsHe?: string | null;
  exclusionsEn?: string | null;
  exclusionsHe?: string | null;
}) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return createAdminTripInRust(token, {
      slug: data.slug,
      destination_id: data.destinationId,
      title_en: data.titleEn,
      title_he: data.titleHe,
      summary_en: data.summaryEn,
      summary_he: data.summaryHe,
      description_en: data.descriptionEn,
      description_he: data.descriptionHe,
      duration_days: data.durationDays,
      max_altitude_m: data.maxAltitudeMeters ?? null,
      difficulty: data.difficulty,
      booking_mode: data.bookingMode ?? "HYBRID",
      base_price_cents: data.basePriceCents,
      currency: "USD",
      deposit_percent: data.depositPercent ?? 20,
      best_seasons: data.bestSeasons
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
      is_featured: data.featured ?? false,
      is_published: data.isPublished ?? true,
    });
  }
  return prisma.trip.create({ data });
}

export async function updateTrip(
  id: string,
  data: Partial<{
    titleEn: string;
    titleHe: string;
    summaryEn: string;
    summaryHe: string;
    descriptionEn: string;
    descriptionHe: string;
    durationDays: number;
    difficulty: string;
    maxAltitudeMeters: number | null;
    bestSeasons: string;
    basePriceCents: number;
    featured: boolean;
    bookingMode: string;
    depositPercent: number;
    isPublished: boolean;
    destinationId: string;
    categoryId: string;
  }>,
) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return updateAdminTripInRust(token, id, {
      ...(data.titleEn !== undefined ? { title_en: data.titleEn } : {}),
      ...(data.titleHe !== undefined ? { title_he: data.titleHe } : {}),
      ...(data.summaryEn !== undefined ? { summary_en: data.summaryEn } : {}),
      ...(data.summaryHe !== undefined ? { summary_he: data.summaryHe } : {}),
      ...(data.descriptionEn !== undefined ? { description_en: data.descriptionEn } : {}),
      ...(data.descriptionHe !== undefined ? { description_he: data.descriptionHe } : {}),
      ...(data.durationDays !== undefined ? { duration_days: data.durationDays } : {}),
      ...(data.difficulty !== undefined ? { difficulty: data.difficulty } : {}),
      ...(data.maxAltitudeMeters !== undefined ? { max_altitude_m: data.maxAltitudeMeters } : {}),
      ...(data.bestSeasons !== undefined
        ? { best_seasons: data.bestSeasons.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean) }
        : {}),
      ...(data.basePriceCents !== undefined ? { base_price_cents: data.basePriceCents } : {}),
      ...(data.featured !== undefined ? { is_featured: data.featured } : {}),
      ...(data.bookingMode !== undefined ? { booking_mode: data.bookingMode } : {}),
      ...(data.depositPercent !== undefined ? { deposit_percent: data.depositPercent } : {}),
      ...(data.isPublished !== undefined ? { is_published: data.isPublished } : {}),
      ...(data.destinationId !== undefined ? { destination_id: data.destinationId } : {}),
    });
  }
  return prisma.trip.update({ where: { id }, data });
}

export async function deleteTrip(id: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return deleteAdminTripInRust(token, id);
  }
  return prisma.trip.delete({ where: { id } });
}

export async function upsertItineraryDay(data: {
  tripId: string;
  dayNumber: number;
  titleEn: string;
  titleHe: string;
  descriptionEn: string;
  descriptionHe: string;
  accommodation?: string | null;
  meals?: string | null;
  altitudeMeters?: number | null;
}) {
  return prisma.itineraryDay.upsert({
    where: {
      tripId_dayNumber: {
        tripId: data.tripId,
        dayNumber: data.dayNumber,
      },
    },
    update: {
      titleEn: data.titleEn,
      titleHe: data.titleHe,
      descriptionEn: data.descriptionEn,
      descriptionHe: data.descriptionHe,
      accommodation: data.accommodation ?? null,
      meals: data.meals ?? null,
      altitudeMeters: data.altitudeMeters ?? null,
    },
    create: data,
  });
}

export async function deleteItineraryDay(id: string) {
  return prisma.itineraryDay.delete({ where: { id } });
}

export async function createAddon(data: {
  slug: string;
  nameEn: string;
  nameHe: string;
  descriptionEn?: string | null;
  descriptionHe?: string | null;
  priceCents: number;
  pricingType: string;
  category: string;
  incompatibleWithSlug?: string | null;
  isActive?: boolean;
}) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return createAdminAddonInRust(token, {
      slug: data.slug,
      name_en: data.nameEn,
      name_he: data.nameHe,
      description_en: data.descriptionEn ?? "",
      description_he: data.descriptionHe ?? "",
      category: data.category,
      pricing_type: data.pricingType,
      price_cents: data.priceCents,
      currency: "USD",
      incompatible_with_slug: data.incompatibleWithSlug ?? null,
      is_active: data.isActive ?? true,
    });
  }
  return prisma.tripAddon.create({ data });
}

export async function updateAddon(
  id: string,
  data: Partial<{
    nameEn: string;
    nameHe: string;
    priceCents: number;
    pricingType: string;
    category: string;
    isActive: boolean;
    incompatibleWithSlug: string | null;
  }>,
) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return updateAdminAddonInRust(token, id, {
      ...(data.nameEn !== undefined ? { name_en: data.nameEn } : {}),
      ...(data.nameHe !== undefined ? { name_he: data.nameHe } : {}),
      ...(data.priceCents !== undefined ? { price_cents: data.priceCents } : {}),
      ...(data.pricingType !== undefined ? { pricing_type: data.pricingType } : {}),
      ...(data.category !== undefined ? { category: data.category } : {}),
      ...(data.isActive !== undefined ? { is_active: data.isActive } : {}),
      ...(data.incompatibleWithSlug !== undefined ? { incompatible_with_slug: data.incompatibleWithSlug } : {}),
    });
  }
  return prisma.tripAddon.update({ where: { id }, data });
}

export async function deleteAddon(id: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return deleteAdminAddonInRust(token, id);
  }
  return prisma.tripAddon.delete({ where: { id } });
}
