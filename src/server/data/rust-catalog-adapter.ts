import "server-only";
import { rustApiFetch } from "@/lib/api/rust-backend-client";

/**
 * Typed HTTP adapter mapping the Rust `shalom-api` `/v1/*` snake_case JSON
 * contract (`docs/backend/03-api-contract-and-errors.md`) onto the shapes
 * expected by Shalom Treks Server Components.
 */

interface RustDestinationDto {
  id: string;
  slug: string;
  name_en: string;
  name_he: string;
  description_en: string;
  description_he: string;
  hero_image?: string | null;
  created_at?: string;
  updated_at?: string;
  trips?: RustTripSummaryDto[];
}

interface RustCategoryDto {
  id: string;
  slug: string;
  name_en: string;
  name_he: string;
  description_en?: string | null;
  description_he?: string | null;
  created_at?: string;
  updated_at?: string;
}

interface RustTripSummaryDto {
  id: string;
  slug: string;
  title_en: string;
  title_he: string;
  summary_en?: string;
  summary_he?: string;
  description_en?: string;
  description_he?: string;
  featured_image?: string | null;
  duration_days: number;
  difficulty: string;
  max_altitude_meters?: number | null;
  best_seasons?: string;
  starting_point?: string | null;
  ending_point?: string | null;
  base_price_cents: number;
  featured?: boolean;
  booking_mode?: string;
  deposit_percent?: number;
  is_published?: boolean;
  created_at?: string;
  updated_at?: string;
  destination?: RustDestinationDto;
  category?: RustCategoryDto;
}

interface RustDepartureDto {
  id: string;
  trip_id?: string;
  start_date: string;
  end_date: string;
  max_capacity: number;
  booked_seats?: number;
  seats_remaining?: number;
  price_override_cents?: number | null;
  status: string;
  notes?: string | null;
  created_at?: string;
  updated_at?: string;
  trip?: RustTripSummaryDto;
}

interface RustAddonDto {
  id: string;
  slug: string;
  name_en: string;
  name_he: string;
  description_en?: string | null;
  description_he?: string | null;
  price_cents: number;
  pricing_type: string;
  category: string;
  incompatible_with_slug?: string | null;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

interface RustTripDetailDto extends RustTripSummaryDto {
  itinerary?: Array<{
    id?: string;
    day_number: number;
    title_en: string;
    title_he: string;
    description_en: string;
    description_he: string;
    altitude_meters?: number | null;
    accommodation?: string | null;
    meals?: string | null;
  }>;
  addons?: RustAddonDto[];
  departures?: RustDepartureDto[];
  inclusions_en?: string | null;
  inclusions_he?: string | null;
  exclusions_en?: string | null;
  exclusions_he?: string | null;
}

function toDate(value: string | undefined): Date {
  if (!value) return new Date(0);
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? new Date(0) : d;
}

function mapDestinationBase(dto: RustDestinationDto) {
  return {
    id: dto.id,
    slug: dto.slug,
    nameEn: dto.name_en,
    nameHe: dto.name_he,
    descriptionEn: dto.description_en,
    descriptionHe: dto.description_he,
    heroImage: dto.hero_image ?? null,
    createdAt: toDate(dto.created_at),
    updatedAt: toDate(dto.updated_at),
  };
}

function mapCategoryBase(dto: RustCategoryDto) {
  return {
    id: dto.id,
    slug: dto.slug,
    nameEn: dto.name_en,
    nameHe: dto.name_he,
    descriptionEn: dto.description_en ?? null,
    descriptionHe: dto.description_he ?? null,
    createdAt: toDate(dto.created_at),
    updatedAt: toDate(dto.updated_at),
  };
}

function mapTripSummary(dto: RustTripSummaryDto) {
  return {
    id: dto.id,
    slug: dto.slug,
    titleEn: dto.title_en,
    titleHe: dto.title_he,
    summaryEn: dto.summary_en ?? "",
    summaryHe: dto.summary_he ?? "",
    descriptionEn: dto.description_en ?? "",
    descriptionHe: dto.description_he ?? "",
    featuredImage: dto.featured_image ?? null,
    durationDays: dto.duration_days,
    difficulty: dto.difficulty,
    maxAltitudeMeters: dto.max_altitude_meters ?? null,
    bestSeasons: dto.best_seasons ?? "",
    startingPoint: dto.starting_point ?? null,
    endingPoint: dto.ending_point ?? null,
    basePriceCents: dto.base_price_cents,
    featured: Boolean(dto.featured),
    bookingMode: dto.booking_mode ?? "HYBRID",
    depositPercent: dto.deposit_percent ?? 20,
    isPublished: dto.is_published ?? true,
    inclusionsEn: null as string | null,
    inclusionsHe: null as string | null,
    exclusionsEn: null as string | null,
    exclusionsHe: null as string | null,
    destinationId: dto.destination?.id ?? "",
    categoryId: dto.category?.id ?? "",
    createdAt: toDate(dto.created_at),
    updatedAt: toDate(dto.updated_at),
    destination: dto.destination
      ? mapDestinationBase(dto.destination)
      : {
          id: "",
          slug: "",
          nameEn: "",
          nameHe: "",
          descriptionEn: "",
          descriptionHe: "",
          heroImage: null,
          createdAt: new Date(0),
          updatedAt: new Date(0),
        },
    category: dto.category
      ? mapCategoryBase(dto.category)
      : {
          id: "",
          slug: "",
          nameEn: "",
          nameHe: "",
          descriptionEn: null,
          descriptionHe: null,
          createdAt: new Date(0),
          updatedAt: new Date(0),
        },
  };
}

function mapAddon(dto: RustAddonDto) {
  return {
    id: dto.id,
    slug: dto.slug,
    nameEn: dto.name_en,
    nameHe: dto.name_he,
    descriptionEn: dto.description_en ?? null,
    descriptionHe: dto.description_he ?? null,
    priceCents: dto.price_cents,
    pricingType: dto.pricing_type,
    category: dto.category,
    incompatibleWithSlug: dto.incompatible_with_slug ?? null,
    isActive: dto.is_active ?? true,
    createdAt: toDate(dto.created_at),
    updatedAt: toDate(dto.updated_at),
  };
}

function unwrapItems<T>(payload: T[] | { items?: T[] }): T[] {
  return Array.isArray(payload) ? payload : (payload.items ?? []);
}

export async function fetchTripsFromRust(params?: {
  destinationSlug?: string;
  categorySlug?: string;
  durationDays?: number;
  difficulty?: string;
  featuredOnly?: boolean;
}) {
  const qs = new URLSearchParams();
  if (params?.destinationSlug) qs.set("destination", params.destinationSlug);
  if (params?.categorySlug) qs.set("category", params.categorySlug);
  if (params?.durationDays) qs.set("duration", String(params.durationDays));
  if (params?.difficulty) qs.set("difficulty", params.difficulty);
  if (params?.featuredOnly) qs.set("featured", "true");
  const suffix = qs.toString() ? `?${qs.toString()}` : "";

  const payload = await rustApiFetch<
    RustTripSummaryDto[] | { items?: RustTripSummaryDto[] }
  >(`/v1/trips${suffix}`, { revalidate: 180, tags: ["catalog"] });

  return unwrapItems(payload).map(mapTripSummary);
}

export async function fetchTripBySlugFromRust(slug: string) {
  const dto = await rustApiFetch<RustTripDetailDto>(
    `/v1/trips/${encodeURIComponent(slug)}`,
    { cache: "no-store" },
  );
  const base = mapTripSummary(dto);
  return {
    ...base,
    inclusionsEn: dto.inclusions_en ?? null,
    inclusionsHe: dto.inclusions_he ?? null,
    exclusionsEn: dto.exclusions_en ?? null,
    exclusionsHe: dto.exclusions_he ?? null,
    itinerary: (dto.itinerary ?? []).map((day, idx) => ({
      id: day.id ?? `day-${day.day_number}-${idx}`,
      tripId: dto.id,
      dayNumber: day.day_number,
      titleEn: day.title_en,
      titleHe: day.title_he,
      descriptionEn: day.description_en,
      descriptionHe: day.description_he,
      altitudeMeters: day.altitude_meters ?? null,
      accommodation: day.accommodation ?? null,
      meals: day.meals ?? null,
    })),
    addons: (dto.addons ?? []).map(mapAddon),
    departures: (dto.departures ?? []).map((dep) => ({
      id: dep.id,
      tripId: dep.trip_id ?? dto.id,
      startDate: toDate(dep.start_date),
      endDate: toDate(dep.end_date),
      maxCapacity: dep.max_capacity,
      bookedSeats:
        dep.booked_seats ??
        Math.max(0, dep.max_capacity - (dep.seats_remaining ?? dep.max_capacity)),
      priceOverrideCents: dep.price_override_cents ?? null,
      status: dep.status,
      notes: dep.notes ?? null,
      createdAt: toDate(dep.created_at),
      updatedAt: toDate(dep.updated_at),
    })),
  };
}

export async function fetchAddonsFromRust() {
  const payload = await rustApiFetch<
    RustAddonDto[] | { items?: RustAddonDto[] }
  >("/v1/addons", { revalidate: 300, tags: ["catalog"] });
  return unwrapItems(payload).map(mapAddon);
}

export async function fetchDestinationsFromRust() {
  const payload = await rustApiFetch<
    RustDestinationDto[] | { items?: RustDestinationDto[] }
  >("/v1/destinations", { revalidate: 300, tags: ["catalog"] });
  return unwrapItems(payload).map((d) => ({
    ...mapDestinationBase(d),
    trips: (d.trips ?? []).map((t) => ({
      id: t.id,
      slug: t.slug,
      titleEn: t.title_en,
      titleHe: t.title_he,
      durationDays: t.duration_days,
      difficulty: t.difficulty,
      bestSeasons: t.best_seasons ?? "",
      basePriceCents: t.base_price_cents,
    })),
  }));
}

export async function fetchDestinationBySlugFromRust(slug: string) {
  const dto = await rustApiFetch<RustDestinationDto>(
    `/v1/destinations/${encodeURIComponent(slug)}`,
    { revalidate: 300, tags: ["catalog"] },
  );
  return {
    ...mapDestinationBase(dto),
    trips: (dto.trips ?? []).map((t) => mapTripSummary(t)),
  };
}

export async function fetchUpcomingDeparturesFromRust(limit = 12) {
  const payload = await rustApiFetch<
    RustDepartureDto[] | { items?: RustDepartureDto[] }
  >(`/v1/departures?limit=${encodeURIComponent(String(limit))}`, {
    cache: "no-store",
  });
  return unwrapItems(payload).map((dep) => ({
    id: dep.id,
    tripId: dep.trip_id ?? dep.trip?.id ?? "",
    startDate: toDate(dep.start_date),
    endDate: toDate(dep.end_date),
    maxCapacity: dep.max_capacity,
    bookedSeats:
      dep.booked_seats ??
      Math.max(0, dep.max_capacity - (dep.seats_remaining ?? dep.max_capacity)),
    priceOverrideCents: dep.price_override_cents ?? null,
    status: dep.status,
    notes: dep.notes ?? null,
    createdAt: toDate(dep.created_at),
    updatedAt: toDate(dep.updated_at),
    trip: dep.trip ? mapTripSummary(dep.trip) : mapTripSummary({
      id: dep.trip_id ?? "",
      slug: "",
      title_en: "",
      title_he: "",
      duration_days: 0,
      difficulty: "MODERATE",
      base_price_cents: 0,
    }),
  }));
}
