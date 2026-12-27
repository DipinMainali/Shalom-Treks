import "server-only";
import {
  RustApiError,
  rustApiFetch,
  rustApiFetchRaw,
} from "@/lib/api/rust-backend-client";
import { createMoney, type CurrencyCode } from "@/lib/money/currency";
import type {
  PriceCalculationResult,
  PriceLineItem,
} from "@/features/pricing/pricing-engine";
import type { PortalLookupSummary } from "@/features/portal/types";
import type { ChatMessage } from "@/features/chat/types";
import { toDate } from "./rust-catalog-adapter";

/**
 * Edge-safe HTTP adapters for Public Postman Collection endpoints:
 * - Folder 01: /healthz, /readyz
 * - Folder 03: /v1/pricing/estimate, /v1/enquiries, /v1/newsletter/subscribe
 * - Folder 04: /v1/quotes, /v1/quotes/{ref}, /pdf, /accept, /reject, /request-changes
 * - Folder 05: /v1/bookings, /checkout-session, /v1/bookings/{ref}, /receipt
 * - Folder 06: /v1/portal/lookup, /v1/portal/verify
 * - Folder 07: /v1/chat/messages, /v1/analytics/events
 */

// -----------------------------------------------------------------------------
// Folder 01 — Health & Readiness
// -----------------------------------------------------------------------------

export interface RustHealthResponse {
  status: string;
  service?: string;
}

export interface RustReadyResponse {
  status: string;
  database?: string;
  cache?: string;
}

export async function fetchHealthzFromRust(): Promise<RustHealthResponse> {
  return rustApiFetch<RustHealthResponse>("/healthz", { cache: "no-store" });
}

export async function fetchReadyzFromRust(): Promise<RustReadyResponse> {
  return rustApiFetch<RustReadyResponse>("/readyz", { cache: "no-store" });
}

// -----------------------------------------------------------------------------
// Folder 03 — Pricing Estimate, Enquiries & Newsletter
// -----------------------------------------------------------------------------

export interface RustPricingEstimateRequest {
  trip_slug: string;
  travel_mode: "FIXED" | "PRIVATE";
  departure_id?: string | null;
  departure_start_date?: string | null;
  travelers_count: number;
  extra_days: number;
  selected_addon_slugs: string[];
  promo_code?: string;
  is_local_traveler?: boolean;
  display_currency?: CurrencyCode;
}

interface RustLineItemDto {
  id: string;
  label: string;
  type: string;
  quantity: number;
  unit_price_cents: number;
  total_price_cents: number;
}

interface RustEstimateDto {
  authoritative_currency?: CurrencyCode;
  currency?: CurrencyCode;
  display_currency?: CurrencyCode;
  booking_mode?: string;
  travelers_count?: number;
  duration_days?: number;
  line_items?: RustLineItemDto[];
  base_subtotal_cents?: number;
  addons_subtotal_cents?: number;
  seasonal_surcharge_cents?: number;
  gross_subtotal_cents?: number;
  discount_percent?: number;
  group_discount_cents?: number;
  local_discount_cents?: number;
  promo_discount_cents?: number;
  total_discount_cents?: number;
  net_total_cents: number;
  per_person_cents?: number;
  deposit_percent?: number;
  estimated_deposit_cents?: number;
  rule_version?: number;
  applied_rules?: Array<{
    name: string;
    rule_type: string;
    effect_cents: number;
  }>;
  promo_validation?: {
    status: "EMPTY" | "APPLIED" | "OUTBID" | "NOT_FOUND";
    matched_rule_name?: string;
    calc_method?: string;
    value?: number;
  };
}

export function mapEstimateToCalculation(
  dto: RustEstimateDto,
  fallbackTravelers = 1,
  fallbackDuration = 1,
): PriceCalculationResult {
  const currency: CurrencyCode =
    dto.authoritative_currency ?? dto.currency ?? "USD";
  const travelersCount = dto.travelers_count ?? fallbackTravelers;
  const durationDays = dto.duration_days ?? fallbackDuration;
  const baseSubtotalCents = dto.base_subtotal_cents ?? 0;
  const addonsSubtotalCents = dto.addons_subtotal_cents ?? 0;
  const seasonalCents = dto.seasonal_surcharge_cents ?? 0;
  const grossCents =
    dto.gross_subtotal_cents ??
    baseSubtotalCents + addonsSubtotalCents + seasonalCents;
  const totalDiscountCents = dto.total_discount_cents ?? 0;
  const netCents = dto.net_total_cents;
  const perPersonCents =
    dto.per_person_cents ?? Math.round(netCents / Math.max(1, travelersCount));

  const appliedRules = (dto.applied_rules ?? []).map((r) => ({
    name: r.name,
    ruleType: r.rule_type,
    effectCents: r.effect_cents,
  }));

  const promoSuffix =
    dto.promo_validation?.status === "OUTBID"
      ? ` (promo outbid by larger discount)`
      : "";
  const appliedRuleSummary =
    appliedRules.length > 0
      ? appliedRules.map((r) => r.name).join(" • ") + promoSuffix
      : "Standard rate" + promoSuffix;

  const lineItems: PriceLineItem[] = (dto.line_items ?? []).map((item) => ({
    id: item.id,
    label: item.label,
    quantity: item.quantity,
    unitPrice: createMoney(item.unit_price_cents, currency),
    totalPrice: createMoney(item.total_price_cents, currency),
    type: (item.type as PriceLineItem["type"]) ?? "ADDON",
  }));

  return {
    currency,
    travelersCount,
    durationDays,
    lineItems,
    baseSubtotal: createMoney(baseSubtotalCents, currency),
    addonsSubtotal: createMoney(addonsSubtotalCents, currency),
    seasonalSurcharge: createMoney(seasonalCents, currency),
    grossSubtotal: createMoney(grossCents, currency),
    groupDiscountPercent: dto.discount_percent ?? 0,
    groupDiscountAmount: createMoney(dto.group_discount_cents ?? 0, currency),
    localDiscountAmount: createMoney(dto.local_discount_cents ?? 0, currency),
    promoDiscountAmount: createMoney(dto.promo_discount_cents ?? 0, currency),
    totalDiscountAmount: createMoney(totalDiscountCents, currency),
    netTotal: createMoney(netCents, currency),
    perPersonTotal: createMoney(perPersonCents, currency),
    appliedRuleSummary,
    appliedRules,
    ruleVersion: dto.rule_version ?? 1,
  };
}

export async function estimatePricingFromRust(
  input: RustPricingEstimateRequest,
  locale: "en" | "he" = "en",
): Promise<{
  calculation: PriceCalculationResult;
  promoValidation?: RustEstimateDto["promo_validation"];
}> {
  const dto = await rustApiFetch<RustEstimateDto>("/v1/pricing/estimate", {
    method: "POST",
    locale,
    cache: "no-store",
    body: JSON.stringify(input),
  });
  return {
    calculation: mapEstimateToCalculation(
      dto,
      input.travelers_count,
      Math.max(1, input.extra_days + 1),
    ),
    promoValidation: dto.promo_validation,
  };
}

export interface RustCreateEnquiryRequest {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  country?: string;
  trip_slug?: string;
  travelers_count: number;
  extra_days?: number;
  travel_mode?: "FIXED" | "PRIVATE";
  selected_addon_slugs?: string[];
  message?: string;
  locale: "en" | "he";
  whatsapp_consent?: boolean;
  email_consent?: boolean;
}

export async function submitEnquiryToRust(input: RustCreateEnquiryRequest) {
  return rustApiFetch<{ enquiry_reference: string; status?: string }>(
    "/v1/enquiries",
    {
      method: "POST",
      locale: input.locale,
      cache: "no-store",
      body: JSON.stringify(input),
    },
  );
}

export async function subscribeNewsletterToRust(input: {
  email: string;
  locale: "en" | "he";
  source?: string;
}) {
  return rustApiFetch<{ subscribed: boolean }>("/v1/newsletter/subscribe", {
    method: "POST",
    locale: input.locale,
    cache: "no-store",
    body: JSON.stringify({
      email: input.email,
      locale: input.locale,
      source: input.source ?? "web_footer",
    }),
  });
}

// -----------------------------------------------------------------------------
// Folder 04 — Quotations
// -----------------------------------------------------------------------------

export interface RustCreateQuoteRequest extends RustPricingEstimateRequest {
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  country?: string;
  notes?: string;
  locale: "en" | "he";
  whatsapp_consent?: boolean;
  email_consent?: boolean;
}

export interface RustCreateQuoteResponse {
  quote_reference: string;
  quote_token: string;
  enquiry_reference?: string;
  trip_slug?: string;
  trip_title?: string;
  booking_mode?: string;
  calculation?: RustEstimateDto;
  net_total_cents?: number;
  created_at?: string;
  valid_until?: string;
}

export async function createQuoteInRust(
  input: RustCreateQuoteRequest,
  idempotencyKey?: string,
): Promise<RustCreateQuoteResponse> {
  const key =
    idempotencyKey ??
    (typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `quote-${Date.now()}`);
  return rustApiFetch<RustCreateQuoteResponse>("/v1/quotes", {
    method: "POST",
    locale: input.locale,
    idempotencyKey: key,
    cache: "no-store",
    body: JSON.stringify(input),
  });
}

export interface RustQuoteRecordDto {
  id: string;
  reference: string;
  version: number;
  status: string;
  trip_slug?: string | null;
  trip_title: string;
  trip_id?: string | null;
  departure_id?: string | null;
  customer_id?: string;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  customer_country?: string | null;
  currency: string;
  travelers_count: number;
  duration_days: number;
  base_subtotal_cents: number;
  addons_subtotal_cents: number;
  gross_subtotal_cents: number;
  discount_percent: number;
  discount_amount_cents: number;
  custom_adjustment_cents: number;
  net_total_cents: number;
  per_person_cents: number;
  deposit_percent?: number;
  terms?: string | null;
  notes?: string | null;
  change_request_note?: string | null;
  rejection_reason?: string | null;
  pricing_snapshot_json?: string | null;
  valid_until: string;
  accepted_at?: string | null;
  created_at: string;
  updated_at?: string;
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
    title_en?: string;
    title_he?: string;
    deposit_percent?: number;
    destination?: {
      name_en: string;
      name_he: string;
    };
  };
}

export interface RustQuoteLineItemRecordDto {
  id?: string;
  label: string;
  type: string;
  quantity: number;
  unit_price_cents: number;
  total_price_cents: number;
}

type RustQuoteDetailPayload =
  | {
      quote: RustQuoteRecordDto;
      line_items?: RustQuoteLineItemRecordDto[];
      customer?: RustQuoteRecordDto["customer"];
      trip?: RustQuoteRecordDto["trip"];
    }
  | (RustQuoteRecordDto & { line_items?: RustQuoteLineItemRecordDto[] });

export function mapQuoteRecord(
  q: RustQuoteRecordDto,
  lineItems: RustQuoteLineItemRecordDto[] = [],
  overrideCustomer?: RustQuoteRecordDto["customer"],
  overrideTrip?: RustQuoteRecordDto["trip"],
) {
  const customer = overrideCustomer ??
    q.customer ?? {
      id: q.customer_id ?? "",
      name: q.customer_name ?? "",
      email: q.customer_email ?? "",
      phone: q.customer_phone ?? "",
      country: q.customer_country ?? null,
    };
  const trip = overrideTrip ?? q.trip;

  return {
    id: q.id ?? q.reference,
    reference: q.reference,
    version: q.version ?? 1,
    customerId: q.customer_id ?? customer.id ?? "",
    enquiryId: null as string | null,
    tripId: q.trip_id ?? trip?.id ?? null,
    departureId: q.departure_id ?? null,
    tripTitle: q.trip_title,
    currency: q.currency || "USD",
    travelersCount: q.travelers_count,
    durationDays: q.duration_days,
    baseSubtotalCents: q.base_subtotal_cents ?? 0,
    addonsSubtotalCents: q.addons_subtotal_cents ?? 0,
    grossSubtotalCents: q.gross_subtotal_cents ?? q.net_total_cents,
    discountPercent: q.discount_percent ?? 0,
    discountAmountCents: q.discount_amount_cents ?? 0,
    customAdjustmentCents: q.custom_adjustment_cents ?? 0,
    netTotalCents: q.net_total_cents,
    perPersonCents:
      q.per_person_cents ??
      Math.round(q.net_total_cents / Math.max(1, q.travelers_count)),
    status: q.status,
    terms: q.terms ?? null,
    notes: q.notes ?? null,
    changeRequestNote: q.change_request_note ?? null,
    rejectionReason: q.rejection_reason ?? null,
    pricingSnapshotJson: q.pricing_snapshot_json ?? null,
    validUntil: toDate(q.valid_until),
    acceptedAt: q.accepted_at ? toDate(q.accepted_at) : null,
    createdAt: toDate(q.created_at),
    updatedAt: toDate(q.updated_at ?? q.created_at),
    customer: {
      id: customer.id ?? q.customer_id ?? "",
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      country: customer.country ?? null,
    },
    trip: trip
      ? {
          id: trip.id ?? "",
          slug: trip.slug ?? q.trip_slug ?? "",
          titleEn: trip.title_en ?? q.trip_title,
          titleHe: trip.title_he ?? q.trip_title,
          depositPercent: trip.deposit_percent ?? q.deposit_percent ?? 20,
          destination: trip.destination
            ? {
                nameEn: trip.destination.name_en,
                nameHe: trip.destination.name_he,
              }
            : null,
        }
      : null,
    lineItems: lineItems.map((li, idx) => ({
      id: li.id ?? `li-${idx}`,
      quoteId: q.id ?? q.reference,
      label: li.label,
      type: li.type,
      quantity: li.quantity,
      unitPriceCents: li.unit_price_cents,
      totalPriceCents: li.total_price_cents,
    })),
  };
}

export async function fetchQuoteFromRust(
  reference: string,
  auth: { quoteToken?: string; adminAccessToken?: string } = {},
) {
  try {
    const payload = await rustApiFetch<RustQuoteDetailPayload>(
      `/v1/quotes/${encodeURIComponent(reference)}`,
      {
        quoteToken: auth.quoteToken,
        accessToken: auth.adminAccessToken,
        cache: "no-store",
      },
    );
    if ("quote" in payload && payload.quote) {
      return mapQuoteRecord(
        payload.quote,
        payload.line_items ?? [],
        payload.customer,
        payload.trip,
      );
    }
    const flat = payload as RustQuoteRecordDto & {
      line_items?: RustQuoteLineItemRecordDto[];
    };
    return mapQuoteRecord(flat, flat.line_items ?? []);
  } catch (error) {
    if (
      error instanceof RustApiError &&
      (error.status === 404 || error.status === 401 || error.status === 403)
    ) {
      return null;
    }
    throw error;
  }
}

export async function acceptQuoteInRust(reference: string, quoteToken: string) {
  return rustApiFetch<{ reference?: string; status: string; accepted_at?: string }>(
    `/v1/quotes/${encodeURIComponent(reference)}/accept`,
    {
      method: "POST",
      quoteToken,
      cache: "no-store",
    },
  );
}

export async function rejectQuoteInRust(
  reference: string,
  quoteToken: string,
  reason?: string,
) {
  return rustApiFetch<{ reference?: string; status: string }>(
    `/v1/quotes/${encodeURIComponent(reference)}/reject`,
    {
      method: "POST",
      quoteToken,
      cache: "no-store",
      body: JSON.stringify({ reason: reason ?? "" }),
    },
  );
}

export async function requestQuoteChangesInRust(
  reference: string,
  quoteToken: string,
  note: string,
) {
  return rustApiFetch<{ reference?: string; status: string }>(
    `/v1/quotes/${encodeURIComponent(reference)}/request-changes`,
    {
      method: "POST",
      quoteToken,
      cache: "no-store",
      body: JSON.stringify({ note }),
    },
  );
}

export async function fetchQuotePdfFromRust(
  reference: string,
  locale: "en" | "he",
  auth: { quoteToken?: string; adminAccessToken?: string } = {},
): Promise<Response> {
  return rustApiFetchRaw(
    `/v1/quotes/${encodeURIComponent(reference)}/pdf?locale=${encodeURIComponent(locale)}`,
    {
      locale,
      quoteToken: auth.quoteToken,
      accessToken: auth.adminAccessToken,
      cache: "no-store",
      headers: { Accept: "application/pdf" },
    },
  );
}

// -----------------------------------------------------------------------------
// Folder 05 — Bookings, Checkout Session & Receipts
// -----------------------------------------------------------------------------

export interface RustCreateBookingRequest {
  quote_reference: string;
  quote_token: string;
  payment_option: "DEPOSIT_ONLY" | "FULL_PAYMENT";
  departure_id?: string | null;
  passport_details: string;
  emergency_contact: string;
  special_requests?: string;
}

export interface RustCreateBookingResponse {
  booking_reference: string;
  booking_token: string;
  status: string;
  total_amount_cents?: number;
  deposit_amount_cents?: number;
  currency?: string;
}

export async function createBookingInRust(
  input: RustCreateBookingRequest,
  idempotencyKey?: string,
): Promise<RustCreateBookingResponse> {
  const key =
    idempotencyKey ??
    (typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `booking-${Date.now()}`);
  return rustApiFetch<RustCreateBookingResponse>("/v1/bookings", {
    method: "POST",
    idempotencyKey: key,
    cache: "no-store",
    body: JSON.stringify(input),
  });
}

export async function createCheckoutSessionInRust(
  reference: string,
  bookingToken: string,
  input: {
    payment_option: "DEPOSIT_ONLY" | "FULL_PAYMENT";
    success_url: string;
    cancel_url: string;
  },
  idempotencyKey?: string,
) {
  const key =
    idempotencyKey ??
    (typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `checkout-${Date.now()}`);
  return rustApiFetch<{
    session_id: string;
    checkout_url: string;
    amount_cents: number;
    mode?: string;
  }>(`/v1/bookings/${encodeURIComponent(reference)}/checkout-session`, {
    method: "POST",
    bookingToken,
    idempotencyKey: key,
    cache: "no-store",
    body: JSON.stringify(input),
  });
}

export interface RustBookingRecordDto {
  id: string;
  reference: string;
  status: string;
  quote_id?: string;
  customer_id?: string;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  trip_id?: string | null;
  trip_slug?: string | null;
  trip_title: string;
  currency: string;
  travelers_count: number;
  departure_date: string;
  total_amount_cents: number;
  deposit_amount_cents: number;
  paid_amount_cents: number;
  balance_due_cents: number;
  refunded_amount_cents?: number;
  payment_option: string;
  special_requests?: string | null;
  passport_masked?: string | null;
  created_at: string;
  updated_at?: string;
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
    title_en?: string;
    title_he?: string;
  };
}

export interface RustPaymentRecordDto {
  id: string;
  reference?: string;
  amount_cents: number;
  currency: string;
  status: string;
  provider: string;
  payment_method?: string;
  created_at?: string;
}

type RustBookingDetailPayload =
  | {
      booking: RustBookingRecordDto;
      payments?: RustPaymentRecordDto[];
      customer?: RustBookingRecordDto["customer"];
      trip?: RustBookingRecordDto["trip"];
    }
  | (RustBookingRecordDto & { payments?: RustPaymentRecordDto[] });

export function mapBookingRecord(
  b: RustBookingRecordDto,
  payments: RustPaymentRecordDto[] = [],
  overrideCustomer?: RustBookingRecordDto["customer"],
  overrideTrip?: RustBookingRecordDto["trip"],
) {
  const customer = overrideCustomer ??
    b.customer ?? {
      id: b.customer_id ?? "",
      name: b.customer_name ?? "",
      email: b.customer_email ?? "",
      phone: b.customer_phone ?? "",
      country: null,
    };
  const trip = overrideTrip ?? b.trip;

  return {
    id: b.id ?? b.reference,
    reference: b.reference,
    status: b.status,
    quoteId: b.quote_id ?? "",
    customerId: b.customer_id ?? customer.id ?? "",
    tripId: b.trip_id ?? trip?.id ?? null,
    tripTitle: b.trip_title,
    currency: b.currency || "USD",
    travelersCount: b.travelers_count,
    departureDate: toDate(b.departure_date),
    totalAmountCents: b.total_amount_cents,
    depositAmountCents: b.deposit_amount_cents,
    paidAmountCents: b.paid_amount_cents ?? 0,
    balanceDueCents:
      b.balance_due_cents ?? Math.max(0, b.total_amount_cents - (b.paid_amount_cents ?? 0)),
    refundedAmountCents: b.refunded_amount_cents ?? 0,
    paymentOption: b.payment_option || "DEPOSIT_ONLY",
    specialRequests: b.special_requests ?? null,
    passportMasked: b.passport_masked ?? null,
    createdAt: toDate(b.created_at),
    updatedAt: toDate(b.updated_at ?? b.created_at),
    customer: {
      id: customer.id ?? b.customer_id ?? "",
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      country: customer.country ?? null,
    },
    trip: trip
      ? {
          id: trip.id ?? "",
          slug: trip.slug ?? b.trip_slug ?? "",
          titleEn: trip.title_en ?? b.trip_title,
          titleHe: trip.title_he ?? b.trip_title,
        }
      : null,
    payments: payments.map((p) => ({
      id: p.id,
      reference: p.reference ?? p.id,
      amountCents: p.amount_cents,
      currency: p.currency,
      status: p.status,
      provider: p.provider,
      paymentMethod: p.payment_method ?? "CARD",
      createdAt: toDate(p.created_at),
    })),
  };
}

export async function fetchBookingFromRust(
  reference: string,
  auth: { bookingToken?: string; adminAccessToken?: string } = {},
) {
  try {
    const payload = await rustApiFetch<RustBookingDetailPayload>(
      `/v1/bookings/${encodeURIComponent(reference)}`,
      {
        bookingToken: auth.bookingToken,
        accessToken: auth.adminAccessToken,
        cache: "no-store",
      },
    );
    if ("booking" in payload && payload.booking) {
      return mapBookingRecord(
        payload.booking,
        payload.payments ?? [],
        payload.customer,
        payload.trip,
      );
    }
    const flat = payload as RustBookingRecordDto & {
      payments?: RustPaymentRecordDto[];
    };
    return mapBookingRecord(flat, flat.payments ?? []);
  } catch (error) {
    if (
      error instanceof RustApiError &&
      (error.status === 404 || error.status === 401 || error.status === 403)
    ) {
      return null;
    }
    throw error;
  }
}

export async function fetchBookingReceiptPdfFromRust(
  reference: string,
  locale: "en" | "he",
  auth: { bookingToken?: string; adminAccessToken?: string } = {},
): Promise<Response> {
  return rustApiFetchRaw(
    `/v1/bookings/${encodeURIComponent(reference)}/receipt?locale=${encodeURIComponent(locale)}`,
    {
      locale,
      bookingToken: auth.bookingToken,
      accessToken: auth.adminAccessToken,
      cache: "no-store",
      headers: { Accept: "application/pdf" },
    },
  );
}

// -----------------------------------------------------------------------------
// Folder 06 — Guest Self-Service Portal
// -----------------------------------------------------------------------------

interface RustPortalSummaryDto {
  kind: "QUOTE" | "BOOKING";
  reference: string;
  status: string;
  trip_title_en: string;
  trip_title_he: string;
  travelers_count: number;
  duration_days: number | null;
  departure_date: string | null;
  currency: string;
  total_amount_cents: number;
  deposit_amount_cents: number | null;
  paid_amount_cents: number | null;
  balance_due_cents: number | null;
  valid_until: string | null;
  target_path: string;
  access_token?: string;
  quote_token?: string;
  booking_token?: string;
}

function mapPortalSummary(dto: RustPortalSummaryDto): PortalLookupSummary {
  return {
    kind: dto.kind,
    reference: dto.reference,
    status: dto.status,
    tripTitleEn: dto.trip_title_en,
    tripTitleHe: dto.trip_title_he,
    travelersCount: dto.travelers_count,
    durationDays: dto.duration_days ?? null,
    departureDate: dto.departure_date ?? null,
    currency: dto.currency || "USD",
    totalAmountCents: dto.total_amount_cents,
    depositAmountCents: dto.deposit_amount_cents ?? null,
    paidAmountCents: dto.paid_amount_cents ?? null,
    balanceDueCents: dto.balance_due_cents ?? null,
    validUntil: dto.valid_until ?? null,
    targetPath: dto.target_path,
  };
}

export type PortalLookupRustResult =
  | {
      mode: "DIRECT";
      summary: PortalLookupSummary;
      token?: string;
    }
  | {
      mode: "OTP_REQUIRED";
      accepted: true;
    }
  | null;

export async function lookupPortalInRust(
  reference: string,
  email: string,
): Promise<PortalLookupRustResult> {
  try {
    const response = await rustApiFetchRaw("/v1/portal/lookup", {
      method: "POST",
      cache: "no-store",
      body: JSON.stringify({ reference, email }),
    });

    if (response.status === 202) {
      return { mode: "OTP_REQUIRED", accepted: true };
    }

    const dto = (await response.json()) as RustPortalSummaryDto;
    return {
      mode: "DIRECT",
      summary: mapPortalSummary(dto),
      token: dto.booking_token ?? dto.quote_token ?? dto.access_token,
    };
  } catch (error) {
    if (error instanceof RustApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function verifyPortalOtpInRust(
  reference: string,
  otpCode: string,
): Promise<{
  portalToken?: string;
  summary?: PortalLookupSummary;
}> {
  const dto = await rustApiFetch<
    Partial<RustPortalSummaryDto> & {
      portal_token?: string;
      summary?: RustPortalSummaryDto;
    }
  >("/v1/portal/verify", {
    method: "POST",
    cache: "no-store",
    body: JSON.stringify({ reference, otp_code: otpCode }),
  });

  const rawSummary = dto.summary ?? (dto.reference ? (dto as RustPortalSummaryDto) : undefined);
  return {
    portalToken: dto.portal_token ?? dto.access_token,
    summary: rawSummary ? mapPortalSummary(rawSummary) : undefined,
  };
}

// -----------------------------------------------------------------------------
// Folder 07 — AI Hybrid RAG Chat & Privacy-Safe Analytics
// -----------------------------------------------------------------------------

interface RustChatResponse {
  reply: string;
  locale?: string;
  citations?: Array<{ title: string; link: string }>;
  suggest_handover?: boolean;
}

export async function sendChatMessageToRust(input: {
  message: string;
  locale: "en" | "he";
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}): Promise<ChatMessage> {
  const data = await rustApiFetch<RustChatResponse>("/v1/chat/messages", {
    method: "POST",
    locale: input.locale,
    cache: "no-store",
    body: JSON.stringify({
      message: input.message,
      locale: input.locale,
      history: input.history ?? [],
    }),
  });

  const citations = (data.citations ?? []).map((c) => ({
    title: c.title,
    link:
      c.link.startsWith("/") &&
      !c.link.startsWith("/en/") &&
      !c.link.startsWith("/he/")
        ? `/${input.locale}${c.link}`
        : c.link,
  }));

  return {
    role: "assistant",
    content: data.reply,
    citations,
    suggestHandover: Boolean(data.suggest_handover),
  };
}

const PII_METADATA_KEYS = new Set([
  "email",
  "phone",
  "name",
  "customer_name",
  "customer_email",
  "customer_phone",
  "passport",
  "passport_details",
  "passport_number",
  "address",
  "emergency_contact",
]);

function stripPiiMetadata(
  metadata?: Record<string, unknown>,
): Record<string, unknown> | undefined {
  if (!metadata) return undefined;
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(metadata)) {
    if (!PII_METADATA_KEYS.has(k.toLowerCase())) {
      clean[k] = v;
    }
  }
  return clean;
}

export async function trackAnalyticsEventToRust(input: {
  eventName: string;
  sessionId: string;
  tripSlug?: string;
  locale?: string;
  source?: string;
  utmSource?: string;
  metadata?: Record<string, unknown>;
  consented?: boolean;
}) {
  return rustApiFetch<{ accepted?: boolean; id?: string }>(
    "/v1/analytics/events",
    {
      method: "POST",
      locale: input.locale === "he" ? "he" : "en",
      cache: "no-store",
      body: JSON.stringify({
        event_name: input.eventName,
        session_id: input.sessionId,
        trip_slug: input.tripSlug,
        locale: input.locale ?? "en",
        source: input.source ?? "web",
        utm_source: input.utmSource,
        metadata: stripPiiMetadata(input.metadata) ?? {},
        consented: input.consented ?? true,
      }),
    },
  );
}
