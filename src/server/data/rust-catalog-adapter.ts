import "server-only";
import { RustApiError, rustApiFetch } from "@/lib/api/rust-backend-client";
import { getGuidesContent, type GuidesContent } from "@/features/content/guides-content";

/**
 * Typed HTTP adapter mapping the Rust `shalom-api` `/v1/*` snake_case JSON
 * contract (`shalom-treks-api.postman_collection.json` Folder 02 and
 * `docs/backend/03-api-contract-and-errors.md`) onto the shapes expected by
 * Shalom Treks Server Components.
 */

export interface RustDestinationDto {
  id: string;
  slug: string;
  name_en: string;
  name_he: string;
  description_en: string;
  description_he: string;
  hero_image?: string | null;
  country?: string | null;
  region?: string | null;
  best_seasons?: string | string[] | null;
  sort_order?: number;
  is_published?: boolean;
  created_at?: string;
  updated_at?: string;
  trips?: RustTripSummaryDto[];
}

export interface RustCategoryDto {
  id: string;
  slug: string;
  name_en: string;
  name_he: string;
  description_en?: string | null;
  description_he?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface RustTripSummaryDto {
  id: string;
  slug: string;
  destination_id?: string;
  title_en: string;
  title_he: string;
  subtitle_en?: string | null;
  subtitle_he?: string | null;
  summary_en?: string;
  summary_he?: string;
  description_en?: string;
  description_he?: string;
  featured_image?: string | null;
  duration_days: number;
  difficulty: string;
  max_altitude_meters?: number | null;
  max_altitude_m?: number | null;
  best_seasons?: string | string[] | null;
  starting_point?: string | null;
  ending_point?: string | null;
  base_price_cents: number;
  currency?: string;
  featured?: boolean;
  is_featured?: boolean;
  booking_mode?: string;
  deposit_percent?: number;
  is_published?: boolean;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
  destination?: RustDestinationDto;
  category?: RustCategoryDto;
}

export interface RustDepartureDto {
  id: string;
  trip_id?: string;
  trip_slug?: string;
  start_date: string;
  end_date: string;
  max_capacity: number;
  booked_seats?: number;
  seats_remaining?: number;
  remaining_seats?: number;
  price_override_cents?: number | null;
  status: string;
  notes?: string | null;
  created_at?: string;
  updated_at?: string;
  trip?: RustTripSummaryDto;
}

export interface RustAddonDto {
  id: string;
  slug: string;
  name_en: string;
  name_he: string;
  description_en?: string | null;
  description_he?: string | null;
  price_cents: number;
  currency?: string;
  pricing_type: string;
  category: string;
  incompatible_with_slug?: string | null;
  is_active?: boolean;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface RustItineraryDayDto {
  id?: string;
  day_number: number;
  title_en: string;
  title_he: string;
  description_en: string;
  description_he: string;
  altitude_meters?: number | null;
  elevation_m?: number | null;
  accommodation?: string | null;
  meals?: string | null;
}

export interface RustTripDetailFlatDto extends RustTripSummaryDto {
  itinerary?: RustItineraryDayDto[];
  addons?: RustAddonDto[];
  departures?: RustDepartureDto[];
  inclusions_en?: string | null;
  inclusions_he?: string | null;
  exclusions_en?: string | null;
  exclusions_he?: string | null;
}

export interface RustTripDetailWrappedDto {
  trip: RustTripSummaryDto & {
    inclusions_en?: string | null;
    inclusions_he?: string | null;
    exclusions_en?: string | null;
    exclusions_he?: string | null;
  };
  itinerary?: RustItineraryDayDto[];
  addons?: RustAddonDto[];
  departures?: RustDepartureDto[];
}

export interface RustDestinationWrappedDto {
  destination: RustDestinationDto;
  trips?: RustTripSummaryDto[];
}

export interface RustPublicGuidesResponse {
  locale?: string;
  toc?: Array<{ id: string; label: string }>;
  sections?: Array<{
    section_key?: string;
    id?: string;
    title?: string;
    subtitle?: string;
    payload?: unknown;
  }>;
  regions?: Partial<GuidesContent["regions"]>;
  permits?: Partial<GuidesContent["permits"]>;
  altitude?: Partial<GuidesContent["altitude"]>;
  packing?: Partial<GuidesContent["packing"]>;
  kosher?: Partial<GuidesContent["kosher"]>;
  faq?: Partial<GuidesContent["faq"]>;
}

export function toDate(value: string | Date | undefined | null): Date {
  if (!value) return new Date(0);
  if (value instanceof Date) return value;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? new Date(0) : d;
}

export function normalizeSeasons(value: string | string[] | null | undefined): string {
  if (!value) return "";
  return Array.isArray(value) ? value.join(", ") : value;
}

export function mapDestinationBase(dto: RustDestinationDto) {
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

export function mapCategoryBase(dto: RustCategoryDto) {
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

export function mapTripSummary(dto: RustTripSummaryDto) {
  return {
    id: dto.id,
    slug: dto.slug,
    titleEn: dto.title_en,
    titleHe: dto.title_he,
    summaryEn: dto.summary_en ?? dto.subtitle_en ?? "",
    summaryHe: dto.summary_he ?? dto.subtitle_he ?? "",
    descriptionEn: dto.description_en ?? "",
    descriptionHe: dto.description_he ?? "",
    featuredImage: dto.featured_image ?? null,
    durationDays: dto.duration_days,
    difficulty: dto.difficulty,
    maxAltitudeMeters: dto.max_altitude_meters ?? dto.max_altitude_m ?? null,
    bestSeasons: normalizeSeasons(dto.best_seasons),
    startingPoint: dto.starting_point ?? null,
    endingPoint: dto.ending_point ?? null,
    basePriceCents: dto.base_price_cents,
    featured: Boolean(dto.featured ?? dto.is_featured),
    bookingMode: dto.booking_mode ?? "HYBRID",
    depositPercent: dto.deposit_percent ?? 20,
    isPublished: dto.is_published ?? true,
    inclusionsEn: null as string | null,
    inclusionsHe: null as string | null,
    exclusionsEn: null as string | null,
    exclusionsHe: null as string | null,
    destinationId: dto.destination?.id ?? dto.destination_id ?? "",
    categoryId: dto.category?.id ?? "",
    createdAt: toDate(dto.created_at),
    updatedAt: toDate(dto.updated_at),
    destination: dto.destination
      ? mapDestinationBase(dto.destination)
      : {
          id: dto.destination_id ?? "",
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

export function mapAddon(dto: RustAddonDto) {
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

export function mapDeparture(dep: RustDepartureDto, fallbackTripId = "") {
  const remaining = dep.remaining_seats ?? dep.seats_remaining;
  return {
    id: dep.id,
    tripId: dep.trip_id ?? dep.trip?.id ?? fallbackTripId,
    startDate: toDate(dep.start_date),
    endDate: toDate(dep.end_date),
    maxCapacity: dep.max_capacity,
    bookedSeats:
      dep.booked_seats ??
      Math.max(0, dep.max_capacity - (remaining ?? dep.max_capacity)),
    priceOverrideCents: dep.price_override_cents ?? null,
    status: dep.status,
    notes: dep.notes ?? null,
    createdAt: toDate(dep.created_at),
    updatedAt: toDate(dep.updated_at),
  };
}

export function unwrapItems<T>(payload: T[] | { items?: T[] }): T[] {
  return Array.isArray(payload) ? payload : (payload.items ?? []);
}

export async function fetchTripsFromRust(params?: {
  destinationSlug?: string;
  categorySlug?: string;
  durationDays?: number;
  difficulty?: string;
  bookingMode?: string;
  featuredOnly?: boolean;
  limit?: number;
  offset?: number;
}) {
  const qs = new URLSearchParams();
  if (params?.destinationSlug) qs.set("destination", params.destinationSlug);
  if (params?.categorySlug) qs.set("category", params.categorySlug);
  if (params?.durationDays) qs.set("duration", String(params.durationDays));
  if (params?.difficulty) qs.set("difficulty", params.difficulty);
  if (params?.bookingMode) qs.set("booking_mode", params.bookingMode);
  if (params?.featuredOnly) qs.set("featured", "true");
  if (params?.limit !== undefined) qs.set("limit", String(params.limit));
  if (params?.offset !== undefined) qs.set("offset", String(params.offset));
  const suffix = qs.toString() ? `?${qs.toString()}` : "";

  const payload = await rustApiFetch<
    RustTripSummaryDto[] | { items?: RustTripSummaryDto[] }
  >(`/v1/trips${suffix}`, { revalidate: 180, tags: ["catalog"] });

  return unwrapItems(payload).map(mapTripSummary);
}

export async function fetchTripBySlugFromRust(slug: string) {
  let payload: RustTripDetailWrappedDto | RustTripDetailFlatDto;
  try {
    payload = await rustApiFetch<
      RustTripDetailWrappedDto | RustTripDetailFlatDto
    >(`/v1/trips/${encodeURIComponent(slug)}`, { cache: "no-store" });
  } catch (error) {
    if (error instanceof RustApiError && error.status === 404) {
      return null;
    }
    throw error;
  }

  const isWrapped = "trip" in payload && Boolean(payload.trip);
  const tripDto = isWrapped
    ? (payload as RustTripDetailWrappedDto).trip
    : (payload as RustTripDetailFlatDto);
  const itineraryDtos = payload.itinerary ?? [];
  const addonDtos = payload.addons ?? [];
  const departureDtos = payload.departures ?? [];
  const base = mapTripSummary(tripDto);

  return {
    ...base,
    inclusionsEn: tripDto.inclusions_en ?? null,
    inclusionsHe: tripDto.inclusions_he ?? null,
    exclusionsEn: tripDto.exclusions_en ?? null,
    exclusionsHe: tripDto.exclusions_he ?? null,
    itinerary: itineraryDtos.map((day, idx) => ({
      id: day.id ?? `day-${day.day_number}-${idx}`,
      tripId: tripDto.id,
      dayNumber: day.day_number,
      titleEn: day.title_en,
      titleHe: day.title_he,
      descriptionEn: day.description_en,
      descriptionHe: day.description_he,
      altitudeMeters: day.altitude_meters ?? day.elevation_m ?? null,
      accommodation: day.accommodation ?? null,
      meals: day.meals ?? null,
    })),
    addons: addonDtos.map(mapAddon),
    departures: departureDtos.map((dep) => mapDeparture(dep, tripDto.id)),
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
      bestSeasons: normalizeSeasons(t.best_seasons),
      basePriceCents: t.base_price_cents,
    })),
  }));
}

export async function fetchDestinationBySlugFromRust(slug: string) {
  let payload: RustDestinationWrappedDto | RustDestinationDto;
  try {
    payload = await rustApiFetch<
      RustDestinationWrappedDto | RustDestinationDto
    >(`/v1/destinations/${encodeURIComponent(slug)}`, {
      revalidate: 300,
      tags: ["catalog"],
    });
  } catch (error) {
    if (error instanceof RustApiError && error.status === 404) {
      return null;
    }
    throw error;
  }

  const isWrapped = "destination" in payload && Boolean(payload.destination);
  const destDto = isWrapped
    ? (payload as RustDestinationWrappedDto).destination
    : (payload as RustDestinationDto);
  const tripsDto = payload.trips ?? [];

  return {
    ...mapDestinationBase(destDto),
    trips: tripsDto.map((t) => mapTripSummary(t)),
  };
}

export async function fetchUpcomingDeparturesFromRust(
  limit = 12,
  filters?: { tripSlug?: string; status?: string },
) {
  const qs = new URLSearchParams();
  qs.set("limit", String(limit));
  if (filters?.tripSlug) qs.set("trip_slug", filters.tripSlug);
  if (filters?.status) qs.set("status", filters.status);

  const payload = await rustApiFetch<
    RustDepartureDto[] | { items?: RustDepartureDto[] }
  >(`/v1/departures?${qs.toString()}`, {
    cache: "no-store",
  });
  return unwrapItems(payload).map((dep) => ({
    ...mapDeparture(dep),
    trip: dep.trip
      ? mapTripSummary(dep.trip)
      : mapTripSummary({
          id: dep.trip_id ?? "",
          slug: dep.trip_slug ?? "",
          title_en: "",
          title_he: "",
          duration_days: 0,
          difficulty: "MODERATE",
          base_price_cents: 0,
        }),
  }));
}

export async function fetchDepartureByIdFromRust(id: string) {
  const list = await fetchUpcomingDeparturesFromRust(100);
  return list.find((d) => d.id === id) ?? null;
}

export async function fetchPublicGuidesFromRust(
  locale: "en" | "he",
): Promise<GuidesContent> {
  const fallback = getGuidesContent(locale);
  const data = await rustApiFetch<RustPublicGuidesResponse>(
    `/v1/public/guides?locale=${encodeURIComponent(locale)}`,
    { locale, revalidate: 300, tags: ["guides"] },
  );

  // Extract section-keyed payloads if the backend uses `{ sections: [...] }`.
  const sectionMap = new Map<string, Record<string, unknown>>();
  for (const s of data.sections ?? []) {
    const key = s.section_key ?? s.id;
    if (key && s.payload && typeof s.payload === "object") {
      sectionMap.set(key, s.payload as Record<string, unknown>);
    }
  }

  const pickSection = <K extends keyof Omit<GuidesContent, "toc">>(
    key: K,
  ): GuidesContent[K] => {
    const direct = data[key];
    const fromArray = sectionMap.get(key);
    const merged = {
      ...fallback[key],
      ...(fromArray ?? {}),
      ...(direct ?? {}),
    };
    return merged as GuidesContent[K];
  };

  return {
    toc:
      Array.isArray(data.toc) && data.toc.length > 0
        ? data.toc
        : fallback.toc,
    regions: pickSection("regions"),
    permits: pickSection("permits"),
    altitude: pickSection("altitude"),
    packing: pickSection("packing"),
    kosher: {
      ...pickSection("kosher"),
      // Preserve rich Summit Dawn Israeli Hub guidance unless backend overrides it.
      israeliHub:
        (data.kosher as { israeliHub?: GuidesContent["kosher"]["israeliHub"] } | undefined)
          ?.israeliHub ?? fallback.kosher.israeliHub,
    },
    faq: pickSection("faq"),
  };
}
