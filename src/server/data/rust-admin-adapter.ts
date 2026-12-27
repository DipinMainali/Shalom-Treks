import "server-only";
import {
  rustApiFetch,
  rustApiFetchRaw,
} from "@/lib/api/rust-backend-client";
import type { AdminRole } from "@/server/auth/rbac";
import type { AdminOverviewData } from "@/server/db/repositories/admin-overview-repository";
import type {
  AddonPopularityItem,
  AnalyticsRange,
  FunnelStep,
} from "@/server/db/repositories/analytics-repository";
import type { RoutePerformanceItem } from "@/features/analytics/types";
import type { WhatsAppMessageAuditRecord } from "@/server/integrations/whatsapp/whatsapp-service";
import {
  mapAddon,
  mapDeparture,
  mapDestinationBase,
  mapTripSummary,
  toDate,
  unwrapItems,
  type RustAddonDto,
  type RustDepartureDto,
  type RustDestinationDto,
  type RustTripSummaryDto,
} from "./rust-catalog-adapter";
import {
  mapBookingRecord,
  mapQuoteRecord,
  type RustBookingRecordDto,
  type RustQuoteRecordDto,
} from "./rust-public-adapter";

/**
 * Edge-safe HTTP adapters for Admin Postman Collection endpoints (Folders 09–12):
 * - Folder 09: /v1/admin/auth/{login,me,refresh,logout}
 * - Folder 10: /v1/admin/{overview,enquiries,quotes,bookings} ops
 * - Folder 11: /v1/admin/{destinations,trips,departures,addons,guides,pricing-rules} CRUD
 * - Folder 12: /v1/admin/{customers,messages/whatsapp,reports/*,audit-logs}
 */

// -----------------------------------------------------------------------------
// Folder 09 — Admin Auth
// -----------------------------------------------------------------------------

export interface RustAdminLoginResponse {
  access_token: string;
  refresh_token: string;
  user?: {
    id: string;
    email: string;
    role: AdminRole;
    permissions?: string[];
  };
}

export interface RustAdminMeResponse {
  id: string;
  email: string;
  role: string;
  permissions: string[];
}

export async function loginAdminInRust(email: string, password: string) {
  return rustApiFetch<RustAdminLoginResponse>("/v1/admin/auth/login", {
    method: "POST",
    cache: "no-store",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchAdminMeFromRust(accessToken: string) {
  return rustApiFetch<RustAdminMeResponse>("/v1/admin/auth/me", {
    accessToken,
    cache: "no-store",
  });
}

export async function refreshAdminInRust(refreshToken: string) {
  return rustApiFetch<{ access_token: string; refresh_token: string }>(
    "/v1/admin/auth/refresh",
    {
      method: "POST",
      cache: "no-store",
      body: JSON.stringify({ refresh_token: refreshToken }),
    },
  );
}

export async function logoutAdminInRust(accessToken: string) {
  return rustApiFetch<{ logged_out?: boolean }>("/v1/admin/auth/logout", {
    method: "POST",
    accessToken,
    cache: "no-store",
  });
}

// -----------------------------------------------------------------------------
// Folder 10 — Overview, Enquiries, Quotes & Bookings Ops
// -----------------------------------------------------------------------------

interface RustAdminOverviewResponse {
  enquiries?: {
    total_count: number;
    pending_count: number;
    quoted_count: number;
    recent: Array<{
      id: string;
      reference: string;
      trip_title: string;
      travelers_count: number;
      status: string;
      created_at: string;
      customer_name: string;
      customer_email: string;
    }>;
  } | null;
  quotes?: {
    total_count: number;
    active_count: number;
    accepted_count: number;
    recent: Array<{
      id: string;
      reference: string;
      version: number;
      trip_title: string;
      currency: string;
      net_total_cents: number;
      status: string;
      valid_until: string;
      customer_name: string;
    }>;
  } | null;
  bookings?: {
    total_count: number;
    confirmed_count: number;
    pending_count: number;
    recent: Array<{
      id: string;
      reference: string;
      trip_title: string;
      currency: string;
      paid_amount_cents: number;
      balance_due_cents: number;
      status: string;
      departure_date: string;
      customer_name: string;
    }>;
  } | null;
  catalog?: {
    published_trips_count: number;
    total_trips_count: number;
    open_departures_count: number;
    active_rules_count: number;
    upcoming_departures: Array<{
      id: string;
      start_date: string;
      end_date: string;
      max_capacity: number;
      booked_seats: number;
      status: string;
      trip_title_en: string;
      trip_title_he: string;
    }>;
  } | null;
  reports?: {
    total_revenue_paid_cents: number;
    total_outstanding_balance_cents: number;
    total_quoted_cents: number;
    trip_views_count: number;
    builder_steps_count: number;
    confirmed_bookings_count: number;
  } | null;
  audit?: {
    recent: Array<{
      id: string;
      actor_email: string;
      actor_role: string;
      action: string;
      entity_type: string;
      entity_id: string;
      created_at: string;
    }>;
  } | null;
}

export async function fetchAdminOverviewFromRust(
  accessToken: string,
): Promise<AdminOverviewData> {
  const data = await rustApiFetch<RustAdminOverviewResponse>(
    "/v1/admin/overview",
    { accessToken, cache: "no-store" },
  );

  return {
    enquiries: data.enquiries
      ? {
          totalCount: data.enquiries.total_count,
          pendingCount: data.enquiries.pending_count,
          quotedCount: data.enquiries.quoted_count,
          recent: data.enquiries.recent.map((r) => ({
            id: r.id,
            reference: r.reference,
            tripTitle: r.trip_title,
            travelersCount: r.travelers_count,
            status: r.status,
            createdAt: toDate(r.created_at),
            customerName: r.customer_name,
            customerEmail: r.customer_email,
          })),
        }
      : null,
    quotes: data.quotes
      ? {
          totalCount: data.quotes.total_count,
          activeCount: data.quotes.active_count,
          acceptedCount: data.quotes.accepted_count,
          recent: data.quotes.recent.map((r) => ({
            id: r.id,
            reference: r.reference,
            version: r.version,
            tripTitle: r.trip_title,
            currency: r.currency,
            netTotalCents: r.net_total_cents,
            status: r.status,
            validUntil: toDate(r.valid_until),
            customerName: r.customer_name,
          })),
        }
      : null,
    bookings: data.bookings
      ? {
          totalCount: data.bookings.total_count,
          confirmedCount: data.bookings.confirmed_count,
          pendingCount: data.bookings.pending_count,
          recent: data.bookings.recent.map((r) => ({
            id: r.id,
            reference: r.reference,
            tripTitle: r.trip_title,
            currency: r.currency,
            paidAmountCents: r.paid_amount_cents,
            balanceDueCents: r.balance_due_cents,
            status: r.status,
            departureDate: toDate(r.departure_date),
            customerName: r.customer_name,
          })),
        }
      : null,
    catalog: data.catalog
      ? {
          publishedTripsCount: data.catalog.published_trips_count,
          totalTripsCount: data.catalog.total_trips_count,
          openDeparturesCount: data.catalog.open_departures_count,
          activeRulesCount: data.catalog.active_rules_count,
          upcomingDepartures: data.catalog.upcoming_departures.map((r) => ({
            id: r.id,
            startDate: toDate(r.start_date),
            endDate: toDate(r.end_date),
            maxCapacity: r.max_capacity,
            bookedSeats: r.booked_seats,
            status: r.status,
            tripTitleEn: r.trip_title_en,
            tripTitleHe: r.trip_title_he,
          })),
        }
      : null,
    reports: data.reports
      ? {
          totalRevenuePaidCents: data.reports.total_revenue_paid_cents,
          totalOutstandingBalanceCents:
            data.reports.total_outstanding_balance_cents,
          totalQuotedCents: data.reports.total_quoted_cents,
          tripViewsCount: data.reports.trip_views_count,
          builderStepsCount: data.reports.builder_steps_count,
          confirmedBookingsCount: data.reports.confirmed_bookings_count,
        }
      : null,
    audit: data.audit
      ? {
          recent: data.audit.recent.map((r) => ({
            id: r.id,
            actorEmail: r.actor_email,
            actorRole: r.actor_role,
            action: r.action,
            entityType: r.entity_type,
            entityId: r.entity_id,
            createdAt: toDate(r.created_at),
          })),
        }
      : null,
  };
}

interface RustAdminEnquiryDto {
  id: string;
  reference: string;
  customer_id?: string;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  trip_id?: string | null;
  trip_slug?: string | null;
  trip_title: string;
  travelers_count: number;
  preferred_start_date?: string | null;
  flexible_dates?: boolean;
  custom_duration_days?: number | null;
  selected_addon_slugs?: string | string[] | null;
  message?: string | null;
  source?: string;
  status: string;
  created_at: string;
  customer?: {
    id?: string;
    name: string;
    email: string;
    phone: string;
    country?: string | null;
  };
  trip?: {
    id?: string;
    slug?: string;
    base_price_cents?: number;
  };
  quotes?: Array<{
    id: string;
    reference: string;
    net_total_cents: number;
    status: string;
  }>;
}

export async function fetchAdminEnquiriesFromRust(
  accessToken: string,
  limit = 100,
  offset = 0,
) {
  const payload = await rustApiFetch<
    RustAdminEnquiryDto[] | { items?: RustAdminEnquiryDto[] }
  >(`/v1/admin/enquiries?limit=${limit}&offset=${offset}`, {
    accessToken,
    cache: "no-store",
  });

  return unwrapItems(payload).map((e) => ({
    id: e.id ?? e.reference,
    reference: e.reference,
    tripTitle: e.trip_title,
    travelersCount: e.travelers_count,
    preferredStartDate: e.preferred_start_date
      ? toDate(e.preferred_start_date)
      : null,
    flexibleDates: e.flexible_dates ?? true,
    customDurationDays: e.custom_duration_days ?? null,
    selectedAddonSlugs: Array.isArray(e.selected_addon_slugs)
      ? JSON.stringify(e.selected_addon_slugs)
      : (e.selected_addon_slugs ?? null),
    message: e.message ?? null,
    source: e.source ?? "WEB",
    status: e.status,
    createdAt: toDate(e.created_at),
    customer: {
      id: e.customer?.id ?? e.customer_id ?? "",
      name: e.customer?.name ?? e.customer_name ?? "",
      email: e.customer?.email ?? e.customer_email ?? "",
      phone: e.customer?.phone ?? e.customer_phone ?? "",
      country: e.customer?.country ?? null,
    },
    trip: e.trip
      ? {
          id: e.trip.id ?? "",
          slug: e.trip.slug ?? e.trip_slug ?? "",
          basePriceCents: e.trip.base_price_cents ?? 95000,
        }
      : null,
    quotes: (e.quotes ?? []).map((q) => ({
      id: q.id,
      reference: q.reference,
      netTotalCents: q.net_total_cents,
      status: q.status,
    })),
  }));
}

export async function patchAdminEnquiryInRust(
  accessToken: string,
  reference: string,
  payload: { status: string; internal_notes?: string },
) {
  return rustApiFetch<{ reference?: string; status: string }>(
    `/v1/admin/enquiries/${encodeURIComponent(reference)}`,
    {
      method: "PATCH",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
}

export async function convertAdminEnquiryToQuoteInRust(
  accessToken: string,
  reference: string,
  payload: {
    trip_slug?: string;
    travelers_count: number;
    notes?: string;
  },
  idempotencyKey?: string,
) {
  const key =
    idempotencyKey ??
    (typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `enq-quote-${Date.now()}`);
  return rustApiFetch<{ quote_reference: string }>(
    `/v1/admin/enquiries/${encodeURIComponent(reference)}/quote`,
    {
      method: "POST",
      accessToken,
      idempotencyKey: key,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
}

export async function fetchAdminQuotesFromRust(
  accessToken: string,
  limit = 100,
  offset = 0,
) {
  const payload = await rustApiFetch<
    RustQuoteRecordDto[] | { items?: RustQuoteRecordDto[] }
  >(`/v1/admin/quotes?limit=${limit}&offset=${offset}`, {
    accessToken,
    cache: "no-store",
  });
  return unwrapItems(payload).map((q) => mapQuoteRecord(q));
}

export async function reviseAdminQuoteInRust(
  accessToken: string,
  reference: string,
  payload: {
    selected_addon_slugs?: string[];
    custom_adjustment_cents?: number;
    notes?: string;
    validity_days?: number;
  },
) {
  return rustApiFetch<{ reference: string; version: number }>(
    `/v1/admin/quotes/${encodeURIComponent(reference)}/revise`,
    {
      method: "POST",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
}

export async function fetchAdminBookingsFromRust(
  accessToken: string,
  limit = 100,
  offset = 0,
) {
  const payload = await rustApiFetch<
    RustBookingRecordDto[] | { items?: RustBookingRecordDto[] }
  >(`/v1/admin/bookings?limit=${limit}&offset=${offset}`, {
    accessToken,
    cache: "no-store",
  });
  return unwrapItems(payload).map((b) => mapBookingRecord(b));
}

export async function recordManualPaymentInRust(
  accessToken: string,
  reference: string,
  payload: {
    amount_cents: number;
    currency: string;
    provider: string;
    notes?: string;
  },
) {
  return rustApiFetch<{ reference: string; status: string }>(
    `/v1/admin/bookings/${encodeURIComponent(reference)}/payments`,
    {
      method: "POST",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
}

export async function createRefundInRust(
  accessToken: string,
  reference: string,
  payload: {
    payment_record_id: string;
    amount_cents: number;
    reason: string;
  },
  idempotencyKey?: string,
) {
  const key =
    idempotencyKey ??
    (typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `refund-${Date.now()}`);
  return rustApiFetch<{
    id?: string;
    reference?: string;
    amount_cents: number;
    status: string;
  }>(`/v1/admin/bookings/${encodeURIComponent(reference)}/refunds`, {
    method: "POST",
    accessToken,
    idempotencyKey: key,
    cache: "no-store",
    body: JSON.stringify(payload),
  });
}

export async function cancelBookingInRust(
  accessToken: string,
  reference: string,
  reason: string,
) {
  return rustApiFetch<{ reference?: string; status: string }>(
    `/v1/admin/bookings/${encodeURIComponent(reference)}/cancel`,
    {
      method: "POST",
      accessToken,
      cache: "no-store",
      body: JSON.stringify({ reason }),
    },
  );
}

// -----------------------------------------------------------------------------
// Folder 11 — Admin Catalog, Guides & Pricing Rules CRUD
// -----------------------------------------------------------------------------

export async function fetchAdminDestinationsFromRust(accessToken: string) {
  const payload = await rustApiFetch<
    RustDestinationDto[] | { items?: RustDestinationDto[] }
  >("/v1/admin/destinations", { accessToken, cache: "no-store" });
  return unwrapItems(payload).map((d) => ({
    ...mapDestinationBase(d),
    trips: (d.trips ?? []).map((t) => ({
      id: t.id,
      slug: t.slug,
      titleEn: t.title_en,
      titleHe: t.title_he,
      durationDays: t.duration_days,
      difficulty: t.difficulty,
      bestSeasons: Array.isArray(t.best_seasons)
        ? t.best_seasons.join(", ")
        : (t.best_seasons ?? ""),
      basePriceCents: t.base_price_cents,
    })),
  }));
}

export async function createAdminDestinationInRust(
  accessToken: string,
  payload: Record<string, unknown>,
) {
  return rustApiFetch<RustDestinationDto>("/v1/admin/destinations", {
    method: "POST",
    accessToken,
    cache: "no-store",
    body: JSON.stringify(payload),
  });
}

export async function updateAdminDestinationInRust(
  accessToken: string,
  id: string,
  payload: Record<string, unknown>,
) {
  return rustApiFetch<RustDestinationDto>(
    `/v1/admin/destinations/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
}

export async function deleteAdminDestinationInRust(
  accessToken: string,
  id: string,
) {
  await rustApiFetch<void>(`/v1/admin/destinations/${encodeURIComponent(id)}`, {
    method: "DELETE",
    accessToken,
    cache: "no-store",
  });
  return { id };
}

export async function fetchAdminTripsFromRust(accessToken: string) {
  const payload = await rustApiFetch<
    RustTripSummaryDto[] | { items?: RustTripSummaryDto[] }
  >("/v1/admin/trips", { accessToken, cache: "no-store" });
  return unwrapItems(payload).map(mapTripSummary);
}

export async function createAdminTripInRust(
  accessToken: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustTripSummaryDto>("/v1/admin/trips", {
    method: "POST",
    accessToken,
    cache: "no-store",
    body: JSON.stringify(payload),
  });
  return mapTripSummary(dto);
}

export async function updateAdminTripInRust(
  accessToken: string,
  id: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustTripSummaryDto>(
    `/v1/admin/trips/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
  return mapTripSummary(dto);
}

export async function deleteAdminTripInRust(accessToken: string, id: string) {
  await rustApiFetch<void>(`/v1/admin/trips/${encodeURIComponent(id)}`, {
    method: "DELETE",
    accessToken,
    cache: "no-store",
  });
  return { id, slug: id };
}

export async function replaceAdminTripItineraryInRust(
  accessToken: string,
  tripId: string,
  days: Array<{
    day_number: number;
    title_en: string;
    title_he: string;
    description_en: string;
    description_he: string;
    elevation_m?: number | null;
  }>,
) {
  return rustApiFetch<unknown[]>(
    `/v1/admin/trips/${encodeURIComponent(tripId)}/itinerary`,
    {
      method: "PUT",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(days),
    },
  );
}

export async function fetchAdminDeparturesFromRust(
  accessToken: string,
  tripId?: string,
) {
  const qs = tripId ? `?trip_id=${encodeURIComponent(tripId)}` : "";
  const payload = await rustApiFetch<
    RustDepartureDto[] | { items?: RustDepartureDto[] }
  >(`/v1/admin/departures${qs}`, { accessToken, cache: "no-store" });
  return unwrapItems(payload).map((dep) => ({
    ...mapDeparture(dep),
    trip: {
      id: dep.trip?.id ?? dep.trip_id ?? "",
      slug: dep.trip?.slug ?? dep.trip_slug ?? "",
      titleEn: dep.trip?.title_en ?? "",
      titleHe: dep.trip?.title_he ?? "",
      basePriceCents: dep.trip?.base_price_cents ?? 0,
    },
  }));
}

export async function createAdminDepartureInRust(
  accessToken: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustDepartureDto>("/v1/admin/departures", {
    method: "POST",
    accessToken,
    cache: "no-store",
    body: JSON.stringify(payload),
  });
  return mapDeparture(dto);
}

export async function updateAdminDepartureInRust(
  accessToken: string,
  id: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustDepartureDto>(
    `/v1/admin/departures/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
  return mapDeparture(dto);
}

export async function deleteAdminDepartureInRust(
  accessToken: string,
  id: string,
) {
  await rustApiFetch<void>(`/v1/admin/departures/${encodeURIComponent(id)}`, {
    method: "DELETE",
    accessToken,
    cache: "no-store",
  });
  return { id };
}

export async function fetchAdminAddonsFromRust(accessToken: string) {
  const payload = await rustApiFetch<
    RustAddonDto[] | { items?: RustAddonDto[] }
  >("/v1/admin/addons", { accessToken, cache: "no-store" });
  return unwrapItems(payload).map(mapAddon);
}

export async function createAdminAddonInRust(
  accessToken: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustAddonDto>("/v1/admin/addons", {
    method: "POST",
    accessToken,
    cache: "no-store",
    body: JSON.stringify(payload),
  });
  return mapAddon(dto);
}

export async function updateAdminAddonInRust(
  accessToken: string,
  id: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustAddonDto>(
    `/v1/admin/addons/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
  return mapAddon(dto);
}

export async function deleteAdminAddonInRust(accessToken: string, id: string) {
  await rustApiFetch<void>(`/v1/admin/addons/${encodeURIComponent(id)}`, {
    method: "DELETE",
    accessToken,
    cache: "no-store",
  });
  return { id, slug: id };
}

export interface RustAdminGuideSectionDto {
  section_key: string;
  title_en: string;
  title_he: string;
  subtitle_en: string;
  subtitle_he: string;
  payload_en: unknown;
  payload_he: unknown;
  is_published: boolean;
}

export async function fetchAdminGuidesFromRust(accessToken: string) {
  const payload = await rustApiFetch<
    RustAdminGuideSectionDto[] | { items?: RustAdminGuideSectionDto[] }
  >("/v1/admin/guides", { accessToken, cache: "no-store" });
  return unwrapItems(payload);
}

export async function patchAdminGuideSectionInRust(
  accessToken: string,
  sectionKey: string,
  payload: Omit<RustAdminGuideSectionDto, "section_key">,
) {
  return rustApiFetch<RustAdminGuideSectionDto>(
    `/v1/admin/guides/${encodeURIComponent(sectionKey)}`,
    {
      method: "PATCH",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
}

interface RustPricingRuleDto {
  id: string;
  name: string;
  description?: string | null;
  rule_type: string;
  calc_method: string;
  value?: number;
  value_decimal?: string;
  trip_id?: string | null;
  code?: string | null;
  min_travelers?: number | null;
  max_travelers?: number | null;
  start_date?: string | null;
  end_date?: string | null;
  priority?: number;
  stackable?: boolean;
  is_active?: boolean;
  version?: number;
  trip?: { slug: string; title_en: string; title_he: string } | null;
}

function mapPricingRule(r: RustPricingRuleDto) {
  const parsedVal =
    r.value !== undefined
      ? r.value
      : r.value_decimal !== undefined
        ? Math.round(Number(r.value_decimal))
        : 0;
  return {
    id: r.id,
    name: r.name,
    description: r.description ?? null,
    ruleType: r.rule_type,
    calcMethod: r.calc_method,
    value: Number.isFinite(parsedVal) ? parsedVal : 0,
    tripId: r.trip_id ?? null,
    code: r.code ?? null,
    minTravelers: r.min_travelers ?? null,
    maxTravelers: r.max_travelers ?? null,
    startDate: r.start_date ? toDate(r.start_date) : null,
    endDate: r.end_date ? toDate(r.end_date) : null,
    priority: r.priority ?? 100,
    stackable: Boolean(r.stackable),
    isActive: r.is_active ?? true,
    version: r.version ?? 1,
    trip: r.trip
      ? {
          slug: r.trip.slug,
          titleEn: r.trip.title_en,
          titleHe: r.trip.title_he,
        }
      : null,
  };
}

export async function fetchAdminPricingRulesFromRust(accessToken: string) {
  const payload = await rustApiFetch<
    RustPricingRuleDto[] | { items?: RustPricingRuleDto[] }
  >("/v1/admin/pricing-rules", { accessToken, cache: "no-store" });
  return unwrapItems(payload).map(mapPricingRule);
}

export async function createAdminPricingRuleInRust(
  accessToken: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustPricingRuleDto>(
    "/v1/admin/pricing-rules",
    {
      method: "POST",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
  return mapPricingRule(dto);
}

export async function updateAdminPricingRuleInRust(
  accessToken: string,
  id: string,
  payload: Record<string, unknown>,
) {
  const dto = await rustApiFetch<RustPricingRuleDto>(
    `/v1/admin/pricing-rules/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      accessToken,
      cache: "no-store",
      body: JSON.stringify(payload),
    },
  );
  return mapPricingRule(dto);
}

export async function deleteAdminPricingRuleInRust(
  accessToken: string,
  id: string,
) {
  await rustApiFetch<void>(
    `/v1/admin/pricing-rules/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      accessToken,
      cache: "no-store",
    },
  );
  return { id };
}

// -----------------------------------------------------------------------------
// Folder 12 — CRM, WhatsApp Messages, Reports (JSON & CSV) & Audit Logs
// -----------------------------------------------------------------------------

interface RustCustomerDto {
  id: string;
  name: string;
  email: string;
  phone: string;
  country?: string | null;
  created_at?: string;
  total_paid_cents?: number;
  total_outstanding_cents?: number;
  enquiries?: Array<{
    id: string;
    reference: string;
    status: string;
    created_at: string;
  }>;
  quotes?: Array<{
    id: string;
    reference: string;
    status: string;
    net_total_cents: number;
  }>;
  bookings?: Array<{
    id: string;
    reference: string;
    status: string;
    paid_amount_cents: number;
    balance_due_cents: number;
  }>;
}

export async function fetchAdminCustomersFromRust(
  accessToken: string,
  search?: string,
  limit = 200,
  offset = 0,
) {
  const qs = new URLSearchParams({ limit: String(limit), offset: String(offset) });
  if (search?.trim()) qs.set("q", search.trim());
  const payload = await rustApiFetch<
    RustCustomerDto[] | { items?: RustCustomerDto[] }
  >(`/v1/admin/customers?${qs.toString()}`, {
    accessToken,
    cache: "no-store",
  });

  return unwrapItems(payload).map((c) => {
    const bookings = (c.bookings ?? []).map((b) => ({
      id: b.id,
      reference: b.reference,
      status: b.status,
      paidAmountCents: b.paid_amount_cents,
      balanceDueCents: b.balance_due_cents,
    }));
    return {
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      country: c.country ?? null,
      createdAt: toDate(c.created_at),
      enquiries: (c.enquiries ?? []).map((e) => ({
        id: e.id,
        reference: e.reference,
        status: e.status,
        createdAt: toDate(e.created_at),
      })),
      quotes: (c.quotes ?? []).map((q) => ({
        id: q.id,
        reference: q.reference,
        status: q.status,
        netTotalCents: q.net_total_cents,
      })),
      bookings,
      totalPaidCents:
        c.total_paid_cents ??
        bookings.reduce((sum, b) => sum + b.paidAmountCents, 0),
      totalOutstandingCents:
        c.total_outstanding_cents ??
        bookings
          .filter((b) => b.status !== "CANCELLED")
          .reduce((sum, b) => sum + b.balanceDueCents, 0),
    };
  });
}

export async function fetchAdminCustomerDetailFromRust(
  accessToken: string,
  id: string,
) {
  const payload = await rustApiFetch<
    | {
        customer: RustCustomerDto;
        enquiries?: RustCustomerDto["enquiries"];
        quotes?: RustCustomerDto["quotes"];
        bookings?: RustCustomerDto["bookings"];
      }
    | RustCustomerDto
  >(`/v1/admin/customers/${encodeURIComponent(id)}`, {
    accessToken,
    cache: "no-store",
  });

  const c = "customer" in payload ? payload.customer : payload;
  const enquiries = ("customer" in payload ? payload.enquiries : c.enquiries) ?? [];
  const quotes = ("customer" in payload ? payload.quotes : c.quotes) ?? [];
  const bookings = ("customer" in payload ? payload.bookings : c.bookings) ?? [];

  return {
    id: c.id,
    name: c.name,
    email: c.email,
    phone: c.phone,
    country: c.country ?? null,
    createdAt: toDate(c.created_at),
    enquiries,
    quotes,
    bookings,
  };
}

interface RustWhatsAppLogDto {
  id?: string;
  message_id?: string;
  to: string;
  recipient_name?: string;
  trigger: string;
  template_name?: string;
  body_preview?: string;
  provider?: string;
  status: string;
  created_at?: string;
  timestamp?: string;
}

export async function fetchAdminWhatsAppLogsFromRust(
  accessToken: string,
  limit = 100,
  offset = 0,
): Promise<WhatsAppMessageAuditRecord[]> {
  const payload = await rustApiFetch<
    RustWhatsAppLogDto[] | { items?: RustWhatsAppLogDto[] }
  >(`/v1/admin/messages/whatsapp?limit=${limit}&offset=${offset}`, {
    accessToken,
    cache: "no-store",
  });
  return unwrapItems(payload).map((r) => ({
    id: r.message_id ?? r.id ?? "",
    to: r.to,
    trigger: r.trigger as WhatsAppMessageAuditRecord["trigger"],
    recipientName: r.recipient_name ?? "",
    templateName: r.template_name ?? "",
    bodyPreview: r.body_preview ?? "",
    provider: r.provider,
    status: r.status as WhatsAppMessageAuditRecord["status"],
    timestamp: r.timestamp ?? r.created_at ?? new Date(0).toISOString(),
  }));
}

export type AdminReportKind = "funnel" | "financials" | "trips" | "addons";

export async function fetchAdminReportCsvFromRust(
  accessToken: string,
  report: AdminReportKind,
  range: AnalyticsRange = "30d",
): Promise<Response> {
  return rustApiFetchRaw(
    `/v1/admin/reports/${encodeURIComponent(report)}?range=${encodeURIComponent(range)}&format=csv`,
    {
      accessToken,
      cache: "no-store",
      headers: { Accept: "text/csv" },
    },
  );
}

export async function fetchAdminFunnelReportFromRust(
  accessToken: string,
  range: AnalyticsRange = "30d",
): Promise<FunnelStep[]> {
  const payload = await rustApiFetch<
    | Array<{
        step_name?: string;
        stepName?: string;
        count: number;
        conversion_from_previous?: number;
        conversionFromPrevious?: number;
      }>
    | {
        steps?: Array<{
          step_name?: string;
          stepName?: string;
          count: number;
          conversion_from_previous?: number;
          conversionFromPrevious?: number;
        }>;
      }
  >(`/v1/admin/reports/funnel?range=${encodeURIComponent(range)}`, {
    accessToken,
    cache: "no-store",
  });
  const list = Array.isArray(payload) ? payload : (payload.steps ?? []);
  return list.map((s) => ({
    stepName: s.step_name ?? s.stepName ?? "",
    count: s.count ?? 0,
    conversionFromPrevious:
      s.conversion_from_previous ?? s.conversionFromPrevious ?? 0,
  }));
}

export async function fetchAdminFinancialReportFromRust(
  accessToken: string,
  range: AnalyticsRange = "30d",
) {
  const data = await rustApiFetch<{
    total_quotes_issued?: number;
    total_quoted_cents?: number;
    total_bookings_count?: number;
    total_booked_cents?: number;
    total_revenue_paid_cents?: number;
    total_outstanding_balance_cents?: number;
  }>(`/v1/admin/reports/financials?range=${encodeURIComponent(range)}`, {
    accessToken,
    cache: "no-store",
  });
  return {
    totalQuotesIssued: data.total_quotes_issued ?? 0,
    totalQuotedCents: data.total_quoted_cents ?? 0,
    totalBookingsCount: data.total_bookings_count ?? 0,
    totalBookedCents: data.total_booked_cents ?? 0,
    totalRevenuePaidCents: data.total_revenue_paid_cents ?? 0,
    totalOutstandingBalanceCents: data.total_outstanding_balance_cents ?? 0,
  };
}

export async function fetchAdminTripsReportFromRust(
  accessToken: string,
  range: AnalyticsRange = "30d",
): Promise<RoutePerformanceItem[]> {
  const payload = await rustApiFetch<
    | Array<{
        slug: string;
        title_en: string;
        title_he: string;
        views: number;
        quotes_count: number;
        bookings_count: number;
        revenue_cents: number;
      }>
    | {
        items?: Array<{
          slug: string;
          title_en: string;
          title_he: string;
          views: number;
          quotes_count: number;
          bookings_count: number;
          revenue_cents: number;
        }>;
      }
  >(`/v1/admin/reports/trips?range=${encodeURIComponent(range)}`, {
    accessToken,
    cache: "no-store",
  });
  return unwrapItems(payload).map((r) => ({
    slug: r.slug,
    titleEn: r.title_en,
    titleHe: r.title_he,
    views: r.views ?? 0,
    quotesCount: r.quotes_count ?? 0,
    bookingsCount: r.bookings_count ?? 0,
    revenueCents: r.revenue_cents ?? 0,
  }));
}

export async function fetchAdminAddonsReportFromRust(
  accessToken: string,
  range: AnalyticsRange = "30d",
): Promise<AddonPopularityItem[]> {
  const payload = await rustApiFetch<
    | Array<{
        label: string;
        type?: string;
        count: number;
        total_cents: number;
      }>
    | {
        items?: Array<{
          label: string;
          type?: string;
          count: number;
          total_cents: number;
        }>;
      }
  >(`/v1/admin/reports/addons?range=${encodeURIComponent(range)}`, {
    accessToken,
    cache: "no-store",
  });
  return unwrapItems(payload).map((r) => ({
    label: r.label,
    type: r.type ?? "ADDON",
    count: r.count ?? 0,
    totalCents: r.total_cents ?? 0,
  }));
}

interface RustAuditLogDto {
  id: string;
  actor_user_id?: string | null;
  actor_email: string;
  actor_role: string;
  action: string;
  entity_type: string;
  entity_id: string;
  metadata_json?: string | null;
  created_at: string;
}

export async function fetchAdminAuditLogsFromRust(
  accessToken: string,
  limit = 50,
  offset = 0,
) {
  const payload = await rustApiFetch<
    RustAuditLogDto[] | { items?: RustAuditLogDto[] }
  >(`/v1/admin/audit-logs?limit=${limit}&offset=${offset}`, {
    accessToken,
    cache: "no-store",
  });
  return unwrapItems(payload).map((r) => ({
    id: r.id,
    actorUserId: r.actor_user_id ?? null,
    actorEmail: r.actor_email,
    actorRole: r.actor_role,
    action: r.action,
    entityType: r.entity_type,
    entityId: r.entity_id,
    metadataJson: r.metadata_json ?? null,
    createdAt: toDate(r.created_at),
  }));
}
