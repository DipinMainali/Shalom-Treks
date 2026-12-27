import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { RustApiError } from "@/lib/api/rust-backend-client";
import {
  fetchDepartureByIdFromRust,
  fetchDestinationBySlugFromRust,
  fetchPublicGuidesFromRust,
  fetchTripBySlugFromRust,
} from "@/server/data/rust-catalog-adapter";
import {
  acceptQuoteInRust,
  createBookingInRust,
  createCheckoutSessionInRust,
  createQuoteInRust,
  estimatePricingFromRust,
  fetchBookingFromRust,
  fetchBookingReceiptPdfFromRust,
  fetchHealthzFromRust,
  fetchQuoteFromRust,
  fetchQuotePdfFromRust,
  fetchReadyzFromRust,
  lookupPortalInRust,
  rejectQuoteInRust,
  requestQuoteChangesInRust,
  sendChatMessageToRust,
  submitEnquiryToRust,
  subscribeNewsletterToRust,
  trackAnalyticsEventToRust,
  verifyPortalOtpInRust,
} from "@/server/data/rust-public-adapter";
import {
  cancelBookingInRust,
  convertAdminEnquiryToQuoteInRust,
  createAdminAddonInRust,
  createAdminDepartureInRust,
  createAdminDestinationInRust,
  createAdminPricingRuleInRust,
  createAdminTripInRust,
  createRefundInRust,
  deleteAdminAddonInRust,
  deleteAdminDepartureInRust,
  deleteAdminDestinationInRust,
  deleteAdminPricingRuleInRust,
  deleteAdminTripInRust,
  fetchAdminAddonsReportFromRust,
  fetchAdminAuditLogsFromRust,
  fetchAdminBookingsFromRust,
  fetchAdminCustomerDetailFromRust,
  fetchAdminCustomersFromRust,
  fetchAdminEnquiriesFromRust,
  fetchAdminFinancialReportFromRust,
  fetchAdminFunnelReportFromRust,
  fetchAdminGuidesFromRust,
  fetchAdminMeFromRust,
  fetchAdminOverviewFromRust,
  fetchAdminPricingRulesFromRust,
  fetchAdminQuotesFromRust,
  fetchAdminReportCsvFromRust,
  fetchAdminTripsReportFromRust,
  fetchAdminWhatsAppLogsFromRust,
  loginAdminInRust,
  logoutAdminInRust,
  patchAdminEnquiryInRust,
  patchAdminGuideSectionInRust,
  recordManualPaymentInRust,
  refreshAdminInRust,
  replaceAdminTripItineraryInRust,
  reviseAdminQuoteInRust,
  updateAdminAddonInRust,
  updateAdminDepartureInRust,
  updateAdminDestinationInRust,
  updateAdminPricingRuleInRust,
  updateAdminTripInRust,
} from "@/server/data/rust-admin-adapter";
import { GET as healthRouteGet } from "@/app/api/health/route";
import { GET as quotePdfRouteGet } from "@/app/api/quotes/[reference]/pdf/route";
import { GET as bookingReceiptRouteGet } from "@/app/api/bookings/[reference]/receipt/route";
import { GET as adminReportRouteGet } from "@/app/api/admin/reports/[report]/route";

const TEST_BASE = "https://api.shalomtreks.test";

type RecordedCall = {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string | undefined;
};

function makeJsonResponse(data: unknown, status = 200): Response {
  return new Response(status === 204 ? null : JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("Postman API Integration (Folders 01–07 & 09–12)", () => {
  const originalBase = process.env.BACKEND_API_URL;
  let calls: RecordedCall[] = [];
  let mockHandler: (url: URL, init: RequestInit) => Response | Promise<Response>;

  beforeEach(() => {
    process.env.BACKEND_API_URL = TEST_BASE;
    calls = [];
    mockHandler = () => makeJsonResponse({ ok: true });

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request, init: RequestInit = {}) => {
        const rawUrl = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
        const headersObj: Record<string, string> = {};
        if (init.headers instanceof Headers) {
          init.headers.forEach((v, k) => {
            headersObj[k.toLowerCase()] = v;
          });
        } else if (Array.isArray(init.headers)) {
          for (const [k, v] of init.headers) {
            headersObj[k.toLowerCase()] = v;
          }
        } else if (init.headers) {
          for (const [k, v] of Object.entries(init.headers)) {
            headersObj[k.toLowerCase()] = String(v);
          }
        }
        calls.push({
          url: rawUrl,
          method: (init.method ?? "GET").toUpperCase(),
          headers: headersObj,
          body: typeof init.body === "string" ? init.body : undefined,
        });
        return mockHandler(new URL(rawUrl), init);
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    if (originalBase === undefined) {
      delete process.env.BACKEND_API_URL;
    } else {
      process.env.BACKEND_API_URL = originalBase;
    }
  });

  it("Folder 01: checks /healthz, /readyz, and /api/health BFF route", async () => {
    mockHandler = (url) => {
      if (url.pathname === "/healthz") {
        return makeJsonResponse({ status: "ok", service: "shalom-api" });
      }
      if (url.pathname === "/readyz") {
        return makeJsonResponse({ status: "ready", database: "ok", cache: "ok" });
      }
      return makeJsonResponse({}, 404);
    };

    const h = await fetchHealthzFromRust();
    const r = await fetchReadyzFromRust();
    expect(h.status).toBe("ok");
    expect(r.database).toBe("ok");

    const bffRes = await healthRouteGet();
    expect(bffRes.status).toBe(200);
    const json = await bffRes.json();
    expect(json).toMatchObject({ mode: "api", status: "ok" });
  });

  it("Folder 01: /api/health returns 503 degraded honestly when /readyz fails", async () => {
    mockHandler = (url) => {
      if (url.pathname === "/healthz") {
        return makeJsonResponse({ status: "ok" });
      }
      return makeJsonResponse({ detail: "DB unreachable" }, 503);
    };

    const bffRes = await healthRouteGet();
    expect(bffRes.status).toBe(503);
    const json = await bffRes.json();
    expect(json.status).toBe("degraded");
    expect(json.readyz.error).toContain("DB unreachable");
  });

  it("Folder 02: maps wrapped trip, destination, departure, and EN/HE guides", async () => {
    mockHandler = (url) => {
      if (url.pathname === "/v1/trips/everest-base-camp") {
        return makeJsonResponse({
          trip: {
            id: "trip-ebc",
            slug: "everest-base-camp",
            title_en: "Everest Base Camp",
            title_he: "מחנה הבסיס של האוורסט",
            duration_days: 14,
            difficulty: "CHALLENGING",
            max_altitude_m: 5545,
            best_seasons: ["Spring", "Autumn"],
            base_price_cents: 149000,
            is_featured: true,
          },
          itinerary: [
            {
              day_number: 1,
              title_en: "Fly to Lukla",
              title_he: "טיסה ללוקלה",
              description_en: "Scenic flight",
              description_he: "טיסת נוף",
              elevation_m: 2860,
            },
          ],
          addons: [],
          departures: [
            {
              id: "dep-1",
              start_date: "2027-04-10T00:00:00Z",
              end_date: "2027-04-23T00:00:00Z",
              max_capacity: 12,
              remaining_seats: 5,
              status: "OPEN",
            },
          ],
        });
      }
      if (url.pathname === "/v1/destinations/everest-region") {
        return makeJsonResponse({
          destination: {
            id: "dest-ebc",
            slug: "everest-region",
            name_en: "Everest Region",
            name_he: "אזור האוורסט",
            description_en: "Khumbu valley",
            description_he: "עמק החומבו",
          },
          trips: [
            {
              id: "trip-ebc",
              slug: "everest-base-camp",
              title_en: "Everest Base Camp",
              title_he: "מחנה הבסיס של האוורסט",
              duration_days: 14,
              difficulty: "CHALLENGING",
              base_price_cents: 149000,
            },
          ],
        });
      }
      if (url.pathname === "/v1/departures") {
        return makeJsonResponse({
          items: [
            {
              id: "dep-1",
              trip_id: "trip-ebc",
              start_date: "2027-04-10T00:00:00Z",
              end_date: "2027-04-23T00:00:00Z",
              max_capacity: 12,
              remaining_seats: 5,
              status: "OPEN",
            },
          ],
        });
      }
      if (url.pathname === "/v1/public/guides") {
        return makeJsonResponse({
          locale: url.searchParams.get("locale"),
          toc: [{ id: "permits", label: "Permits" }],
          sections: [
            {
              section_key: "permits",
              payload: { title: "Updated Backend Permits" },
            },
          ],
        });
      }
      return makeJsonResponse({ detail: "Not found" }, 404);
    };

    const trip = await fetchTripBySlugFromRust("everest-base-camp");
    expect(trip?.maxAltitudeMeters).toBe(5545);
    expect(trip?.featured).toBe(true);
    expect(trip?.bestSeasons).toBe("Spring, Autumn");
    expect(trip?.itinerary[0]?.altitudeMeters).toBe(2860);
    expect(trip?.departures[0]?.bookedSeats).toBe(7);

    const dest = await fetchDestinationBySlugFromRust("everest-region");
    expect(dest?.trips).toHaveLength(1);

    const dep = await fetchDepartureByIdFromRust("dep-1");
    expect(dep?.id).toBe("dep-1");

    const guides = await fetchPublicGuidesFromRust("he");
    expect(guides.permits.title).toBe("Updated Backend Permits");
    expect(guides.kosher.israeliHub).toBeDefined();

    const missing = await fetchTripBySlugFromRust("does-not-exist");
    expect(missing).toBeNull();
  });

  it("Folder 03: handles pricing OUTBID, 400 incompatible add-on, enquiry, and newsletter", async () => {
    mockHandler = (url, init) => {
      if (url.pathname === "/v1/pricing/estimate") {
        const body = JSON.parse(String(init.body));
        if (body.selected_addon_slugs?.includes("bad-combo")) {
          return makeJsonResponse(
            { title: "Conflict", detail: "Incompatible add-on pair", code: "ADDON_CONFLICT" },
            400,
          );
        }
        return makeJsonResponse({
          currency: "USD",
          travelers_count: 6,
          duration_days: 14,
          net_total_cents: 804600,
          discount_percent: 10,
          promo_validation: { status: "OUTBID", matched_rule_name: "SHALOM5" },
          applied_rules: [
            { name: "Group 10%", rule_type: "GROUP_DISCOUNT", effect_cents: -89400 },
          ],
        });
      }
      if (url.pathname === "/v1/enquiries") {
        return makeJsonResponse({ enquiry_reference: "ENQ-1001", status: "NEW" }, 201);
      }
      if (url.pathname === "/v1/newsletter/subscribe") {
        return makeJsonResponse({ subscribed: true }, 201);
      }
      return makeJsonResponse({}, 404);
    };

    const est = await estimatePricingFromRust({
      trip_slug: "everest-base-camp",
      travel_mode: "PRIVATE",
      travelers_count: 6,
      extra_days: 0,
      selected_addon_slugs: [],
      promo_code: "SHALOM5",
    });
    expect(est.promoValidation?.status).toBe("OUTBID");
    expect(est.calculation.appliedRuleSummary).toContain("outbid");

    await expect(
      estimatePricingFromRust({
        trip_slug: "everest-base-camp",
        travel_mode: "PRIVATE",
        travelers_count: 2,
        extra_days: 0,
        selected_addon_slugs: ["bad-combo"],
      }),
    ).rejects.toThrow(RustApiError);

    const enq = await submitEnquiryToRust({
      customer_name: "Avi",
      customer_email: "avi@example.com",
      customer_phone: "+972501234567",
      travelers_count: 2,
      locale: "en",
    });
    expect(enq.enquiry_reference).toBe("ENQ-1001");

    const nl = await subscribeNewsletterToRust({ email: "avi@example.com", locale: "he" });
    expect(nl.subscribed).toBe(true);
  });

  it("Folder 04: covers quotes create/get/pdf/accept/reject/request-changes + PDF BFF route", async () => {
    mockHandler = (url) => {
      if (url.pathname === "/v1/quotes") {
        return makeJsonResponse(
          { quote_reference: "ST-2027-0001", quote_token: "qt_secret" },
          201,
        );
      }
      if (url.pathname === "/v1/quotes/ST-2027-0001") {
        return makeJsonResponse({
          quote: {
            id: "q-1",
            reference: "ST-2027-0001",
            version: 1,
            status: "ISSUED",
            trip_title: "EBC",
            currency: "USD",
            travelers_count: 2,
            duration_days: 14,
            base_subtotal_cents: 298000,
            addons_subtotal_cents: 0,
            gross_subtotal_cents: 298000,
            discount_percent: 0,
            discount_amount_cents: 0,
            custom_adjustment_cents: 0,
            net_total_cents: 298000,
            per_person_cents: 149000,
            valid_until: "2027-01-15T00:00:00Z",
            created_at: "2027-01-01T00:00:00Z",
            customer: { name: "Avi", email: "avi@example.com", phone: "+97250" },
          },
          line_items: [
            { label: "Base", type: "BASE", quantity: 2, unit_price_cents: 149000, total_price_cents: 298000 },
          ],
        });
      }
      if (url.pathname === "/v1/quotes/ST-2027-0001/pdf") {
        return new Response("%PDF-1.4 fake", {
          status: 200,
          headers: { "Content-Type": "application/pdf" },
        });
      }
      if (url.pathname === "/v1/quotes/ST-2027-0001/accept") {
        return makeJsonResponse({ status: "ACCEPTED", accepted_at: "2027-01-02T00:00:00Z" });
      }
      if (url.pathname === "/v1/quotes/ST-2027-0001/reject") {
        return makeJsonResponse({ status: "REJECTED" });
      }
      if (url.pathname === "/v1/quotes/ST-2027-0001/request-changes") {
        return makeJsonResponse({ status: "CHANGES_REQUESTED" });
      }
      return makeJsonResponse({}, 404);
    };

    const created = await createQuoteInRust({
      trip_slug: "everest-base-camp",
      travel_mode: "PRIVATE",
      travelers_count: 2,
      extra_days: 0,
      selected_addon_slugs: [],
      customer_name: "Avi",
      customer_email: "avi@example.com",
      locale: "en",
    });
    expect(created.quote_token).toBe("qt_secret");
    expect(calls[0]?.headers["idempotency-key"]).toBeTruthy();

    const quote = await fetchQuoteFromRust("ST-2027-0001", { quoteToken: "qt_secret" });
    expect(quote?.lineItems).toHaveLength(1);
    expect(calls[1]?.headers["x-quote-token"]).toBe("qt_secret");

    const pdfDirect = await fetchQuotePdfFromRust("ST-2027-0001", "en", { quoteToken: "qt_secret" });
    expect(pdfDirect.headers.get("content-type")).toBe("application/pdf");

    const bffUnauth = await quotePdfRouteGet(
      new NextRequest("http://localhost:3000/api/quotes/ST-2027-0001/pdf?locale=en"),
      { params: Promise.resolve({ reference: "ST-2027-0001" }) },
    );
    expect(bffUnauth.status).toBe(401);

    const bffPdf = await quotePdfRouteGet(
      new NextRequest("http://localhost:3000/api/quotes/ST-2027-0001/pdf?locale=he&token=qt_secret"),
      { params: Promise.resolve({ reference: "ST-2027-0001" }) },
    );
    expect(bffPdf.status).toBe(200);
    expect(bffPdf.headers.get("cache-control")).toBe("private, no-store");

    expect((await acceptQuoteInRust("ST-2027-0001", "qt_secret")).status).toBe("ACCEPTED");
    expect((await rejectQuoteInRust("ST-2027-0001", "qt_secret", "Dates")).status).toBe("REJECTED");
    expect((await requestQuoteChangesInRust("ST-2027-0001", "qt_secret", "Add day")).status).toBe("CHANGES_REQUESTED");
  });

  it("Folder 05: covers bookings create/checkout-session/get/receipt + BFF route", async () => {
    mockHandler = (url) => {
      if (url.pathname === "/v1/bookings") {
        return makeJsonResponse(
          {
            booking_reference: "BK-2027-0001",
            booking_token: "bt_secret",
            status: "PENDING_PAYMENT",
            total_amount_cents: 298000,
            deposit_amount_cents: 59600,
            currency: "USD",
          },
          201,
        );
      }
      if (url.pathname === "/v1/bookings/BK-2027-0001/checkout-session") {
        return makeJsonResponse({
          session_id: "cs_123",
          checkout_url: "https://checkout.shalomtreks.test/cs_123",
          amount_cents: 59600,
        });
      }
      if (url.pathname === "/v1/bookings/BK-2027-0001") {
        return makeJsonResponse({
          booking: {
            id: "bk-1",
            reference: "BK-2027-0001",
            status: "PENDING_PAYMENT",
            trip_title: "EBC",
            currency: "USD",
            travelers_count: 2,
            departure_date: "2027-04-10T00:00:00Z",
            total_amount_cents: 298000,
            deposit_amount_cents: 59600,
            paid_amount_cents: 0,
            balance_due_cents: 298000,
            payment_option: "DEPOSIT_ONLY",
            passport_masked: "••••5678",
            created_at: "2027-01-01T00:00:00Z",
          },
          payments: [],
        });
      }
      if (url.pathname === "/v1/bookings/BK-2027-0001/receipt") {
        return new Response("%PDF-1.4 receipt", {
          status: 200,
          headers: { "Content-Type": "application/pdf" },
        });
      }
      return makeJsonResponse({}, 404);
    };

    const created = await createBookingInRust({
      quote_reference: "ST-2027-0001",
      quote_token: "qt_secret",
      payment_option: "DEPOSIT_ONLY",
      passport_details: "IL 12345678",
      emergency_contact: "Yossi +97250",
    });
    expect(created.booking_token).toBe("bt_secret");
    expect(calls[0]?.headers["idempotency-key"]).toBeTruthy();

    const session = await createCheckoutSessionInRust("BK-2027-0001", "bt_secret", {
      payment_option: "DEPOSIT_ONLY",
      success_url: "https://shalomtreks.test/en/booking/BK-2027-0001",
      cancel_url: "https://shalomtreks.test/en/booking/BK-2027-0001",
    });
    expect(session.checkout_url).toContain("cs_123");

    const bk = await fetchBookingFromRust("BK-2027-0001", { bookingToken: "bt_secret" });
    expect(bk?.passportMasked).toBe("••••5678");

    const receiptDirect = await fetchBookingReceiptPdfFromRust("BK-2027-0001", "en", {
      bookingToken: "bt_secret",
    });
    expect(receiptDirect.status).toBe(200);

    const bffReceipt = await bookingReceiptRouteGet(
      new NextRequest(
        "http://localhost:3000/api/bookings/BK-2027-0001/receipt?locale=en&token=bt_secret",
      ),
      { params: Promise.resolve({ reference: "BK-2027-0001" }) },
    );
    expect(bffReceipt.status).toBe(200);
    expect(bffReceipt.headers.get("content-type")).toBe("application/pdf");
  });

  it("Folder 06: covers portal 200 direct, 202 OTP required, 404 null, and OTP verify", async () => {
    let mode: 200 | 202 | 404 = 200;
    mockHandler = (url) => {
      if (url.pathname === "/v1/portal/lookup") {
        if (mode === 404) return makeJsonResponse({}, 404);
        if (mode === 202) return makeJsonResponse({ accepted: true }, 202);
        return makeJsonResponse({
          kind: "QUOTE",
          reference: "ST-2027-0001",
          status: "ISSUED",
          trip_title_en: "EBC",
          trip_title_he: "אוורסט",
          travelers_count: 2,
          duration_days: 14,
          departure_date: null,
          currency: "USD",
          total_amount_cents: 298000,
          deposit_amount_cents: 59600,
          paid_amount_cents: null,
          balance_due_cents: null,
          valid_until: "2027-01-15T00:00:00Z",
          target_path: "/quotes/ST-2027-0001",
          quote_token: "qt_portal",
        });
      }
      if (url.pathname === "/v1/portal/verify") {
        return makeJsonResponse({
          portal_token: "pt_123",
          summary: {
            kind: "BOOKING",
            reference: "BK-2027-0001",
            status: "CONFIRMED",
            trip_title_en: "EBC",
            trip_title_he: "אוורסט",
            travelers_count: 2,
            duration_days: 14,
            departure_date: "2027-04-10T00:00:00Z",
            currency: "USD",
            total_amount_cents: 298000,
            deposit_amount_cents: 59600,
            paid_amount_cents: 59600,
            balance_due_cents: 238400,
            valid_until: null,
            target_path: "/booking/BK-2027-0001",
          },
        });
      }
      return makeJsonResponse({}, 404);
    };

    const direct = await lookupPortalInRust("ST-2027-0001", "avi@example.com");
    expect(direct?.mode).toBe("DIRECT");

    mode = 202;
    const otpPending = await lookupPortalInRust("BK-2027-0001", "avi@example.com");
    expect(otpPending).toEqual({ mode: "OTP_REQUIRED", accepted: true });

    mode = 404;
    expect(await lookupPortalInRust("MISSING", "no@example.com")).toBeNull();

    const verified = await verifyPortalOtpInRust("BK-2027-0001", "123456");
    expect(verified.portalToken).toBe("pt_123");
    expect(verified.summary?.kind).toBe("BOOKING");
  });

  it("Folder 07: covers chat EN/HE handover and analytics PII stripping", async () => {
    mockHandler = (url) => {
      if (url.pathname === "/v1/chat/messages") {
        return makeJsonResponse({
          reply: "Speak to our Kathmandu team on WhatsApp.",
          locale: "he",
          citations: [{ title: "Permits", link: "/guides" }],
          suggest_handover: true,
        });
      }
      if (url.pathname === "/v1/analytics/events") {
        return makeJsonResponse({ accepted: true }, 202);
      }
      return makeJsonResponse({}, 404);
    };

    const reply = await sendChatMessageToRust({
      message: "Need custom helicopter",
      locale: "he",
      history: [{ role: "user", content: "Hi" }],
    });
    expect(reply.suggestHandover).toBe(true);
    expect(reply.citations?.[0]?.link).toBe("/he/guides");

    await trackAnalyticsEventToRust({
      eventName: "TRIP_VIEW",
      sessionId: "sess-1",
      tripSlug: "everest-base-camp",
      metadata: {
        email: "secret@example.com",
        phone: "+97250",
        passport_number: "IL999",
        filter: "spring",
      },
    });
    const sent = JSON.parse(calls[1]!.body!);
    expect(sent.metadata).toEqual({ filter: "spring" });
    expect(sent.metadata.email).toBeUndefined();
  });

  it("Folders 09–12: covers admin auth, ops, CRUD, CRM, WhatsApp, reports JSON+CSV, audit logs", async () => {
    mockHandler = (url) => {
      if (url.pathname === "/v1/admin/auth/login") {
        return makeJsonResponse({ access_token: "acc", refresh_token: "ref" });
      }
      if (url.pathname === "/v1/admin/auth/me") {
        return makeJsonResponse({ id: "u1", email: "admin@shalom.test", role: "OWNER", permissions: ["*"] });
      }
      if (url.pathname === "/v1/admin/auth/refresh") {
        return makeJsonResponse({ access_token: "acc2", refresh_token: "ref2" });
      }
      if (url.pathname === "/v1/admin/auth/logout") {
        return makeJsonResponse({ logged_out: true });
      }
      if (url.pathname === "/v1/admin/overview") {
        return makeJsonResponse({
          enquiries: { total_count: 1, pending_count: 1, quoted_count: 0, recent: [] },
          quotes: null,
          bookings: null,
          catalog: null,
          reports: null,
          audit: null,
        });
      }
      if (url.pathname === "/v1/admin/enquiries") {
        return makeJsonResponse({ items: [] });
      }
      if (url.pathname === "/v1/admin/enquiries/ENQ-1") {
        return makeJsonResponse({ status: "IN_REVIEW" });
      }
      if (url.pathname === "/v1/admin/enquiries/ENQ-1/quote") {
        return makeJsonResponse({ quote_reference: "ST-2" });
      }
      if (url.pathname === "/v1/admin/quotes") {
        return makeJsonResponse({ items: [] });
      }
      if (url.pathname === "/v1/admin/quotes/ST-2/revise") {
        return makeJsonResponse({ reference: "ST-2-V2", version: 2 });
      }
      if (url.pathname === "/v1/admin/bookings") {
        return makeJsonResponse({ items: [] });
      }
      if (url.pathname === "/v1/admin/bookings/BK-1/payments") {
        return makeJsonResponse({ reference: "PAY-1", status: "CONFIRMED" });
      }
      if (url.pathname === "/v1/admin/bookings/BK-1/refunds") {
        return makeJsonResponse({ id: "ref-1", amount_cents: 5000, status: "RECORDED" });
      }
      if (url.pathname === "/v1/admin/bookings/BK-1/cancel") {
        return makeJsonResponse({ status: "CANCELLED" });
      }
      if (url.pathname.includes("/reports/")) {
        if (url.searchParams.get("format") === "csv") {
          return new Response("slug,views\nebc,10\n", {
            status: 200,
            headers: { "Content-Type": "text/csv; charset=utf-8" },
          });
        }
        if (url.pathname.endsWith("/funnel")) return makeJsonResponse([]);
        if (url.pathname.endsWith("/financials")) return makeJsonResponse({ total_revenue_paid_cents: 1000 });
        if (url.pathname.endsWith("/trips")) return makeJsonResponse({ items: [] });
        if (url.pathname.endsWith("/addons")) return makeJsonResponse({ items: [] });
      }
      if (url.pathname === "/v1/admin/pricing-rules") {
        return makeJsonResponse({
          items: [
            {
              id: "pr-1",
              name: "Spring Promo",
              rule_type: "PROMO_CODE",
              calc_method: "PERCENTAGE",
              value_decimal: "5",
            },
          ],
        });
      }
      if (url.pathname === "/v1/admin/customers/c1") {
        return makeJsonResponse({
          customer: { id: "c1", name: "Avi", email: "a@b.c", phone: "+972" },
          enquiries: [],
          quotes: [],
          bookings: [],
        });
      }
      if (url.pathname === "/v1/admin/messages/whatsapp") {
        return makeJsonResponse({ items: [{ message_id: "wa-1", to: "+972", trigger: "QUOTE_ISSUED", status: "SENT" }] });
      }
      if (url.pathname === "/v1/admin/audit-logs") {
        return makeJsonResponse({
          items: [
            {
              id: "al-1",
              actor_email: "admin@shalom.test",
              actor_role: "OWNER",
              action: "LOGIN",
              entity_type: "User",
              entity_id: "u1",
              created_at: "2027-01-01T00:00:00Z",
            },
          ],
        });
      }
      return makeJsonResponse({ id: "gen-1", slug: "gen", name_en: "N", name_he: "שם", description_en: "D", description_he: "ת", title_en: "T", title_he: "כ", duration_days: 7, difficulty: "EASY", base_price_cents: 10000, price_cents: 5000, pricing_type: "FLAT", category: "GEAR", start_date: "2027-04-01", end_date: "2027-04-08", max_capacity: 10, status: "OPEN", rule_type: "PROMO_CODE", calc_method: "PERCENTAGE", value_decimal: "10" });
    };

    const token = (await loginAdminInRust("admin@shalom.test", "pw")).access_token;
    expect((await fetchAdminMeFromRust(token)).role).toBe("OWNER");
    expect((await refreshAdminInRust("ref")).access_token).toBe("acc2");
    expect((await logoutAdminInRust(token)).logged_out).toBe(true);

    expect((await fetchAdminOverviewFromRust(token)).enquiries?.totalCount).toBe(1);
    expect(await fetchAdminEnquiriesFromRust(token)).toEqual([]);
    expect((await patchAdminEnquiryInRust(token, "ENQ-1", { status: "IN_REVIEW" })).status).toBe("IN_REVIEW");
    expect((await convertAdminEnquiryToQuoteInRust(token, "ENQ-1", { travelers_count: 2 })).quote_reference).toBe("ST-2");
    expect(await fetchAdminQuotesFromRust(token)).toEqual([]);
    expect((await reviseAdminQuoteInRust(token, "ST-2", { custom_adjustment_cents: -1000 })).version).toBe(2);
    expect(await fetchAdminBookingsFromRust(token)).toEqual([]);
    expect((await recordManualPaymentInRust(token, "BK-1", { amount_cents: 10000, currency: "USD", provider: "CASH_OFFICE" })).status).toBe("CONFIRMED");
    expect((await createRefundInRust(token, "BK-1", { payment_record_id: "p1", amount_cents: 5000, reason: "Overpay" })).status).toBe("RECORDED");
    expect((await cancelBookingInRust(token, "BK-1", "Weather")).status).toBe("CANCELLED");

    await createAdminDestinationInRust(token, { slug: "d1" });
    await updateAdminDestinationInRust(token, "d1", { name_en: "D1" });
    await deleteAdminDestinationInRust(token, "d1");
    await createAdminTripInRust(token, { slug: "t1" });
    await updateAdminTripInRust(token, "t1", { title_en: "T1" });
    await replaceAdminTripItineraryInRust(token, "t1", [
      { day_number: 1, title_en: "Day 1", title_he: "יום 1", description_en: "Start", description_he: "התחלה", elevation_m: 1400 },
    ]);
    await deleteAdminTripInRust(token, "t1");
    await createAdminDepartureInRust(token, { trip_id: "t1" });
    await updateAdminDepartureInRust(token, "dep-1", { status: "CLOSED" });
    await deleteAdminDepartureInRust(token, "dep-1");
    await createAdminAddonInRust(token, { slug: "a1" });
    await updateAdminAddonInRust(token, "a1", { price_cents: 6000 });
    await deleteAdminAddonInRust(token, "a1");
    await fetchAdminGuidesFromRust(token);
    await patchAdminGuideSectionInRust(token, "permits", {
      title_en: "Permits",
      title_he: "אישורים",
      subtitle_en: "Sub",
      subtitle_he: "תת",
      payload_en: {},
      payload_he: {},
      is_published: true,
    });
    expect((await fetchAdminPricingRulesFromRust(token))[0]?.value).toBe(5);
    await createAdminPricingRuleInRust(token, { name: "R1" });
    await updateAdminPricingRuleInRust(token, "pr-1", { is_active: false });
    await deleteAdminPricingRuleInRust(token, "pr-1");

    await fetchAdminCustomersFromRust(token, "avi");
    expect((await fetchAdminCustomerDetailFromRust(token, "c1")).email).toBe("a@b.c");
    expect((await fetchAdminWhatsAppLogsFromRust(token))[0]?.id).toBe("wa-1");
    expect(await fetchAdminFunnelReportFromRust(token, "30d")).toEqual([]);
    expect((await fetchAdminFinancialReportFromRust(token, "30d")).totalRevenuePaidCents).toBe(1000);
    expect(await fetchAdminTripsReportFromRust(token, "30d")).toEqual([]);
    expect(await fetchAdminAddonsReportFromRust(token, "30d")).toEqual([]);
    const csvRes = await fetchAdminReportCsvFromRust(token, "trips", "30d");
    expect(await csvRes.text()).toContain("slug,views");
    expect((await fetchAdminAuditLogsFromRust(token))[0]?.action).toBe("LOGIN");

    // Admin CSV BFF route validates report param and rejects unauthenticated requests
    const badReport = await adminReportRouteGet(
      new NextRequest("http://localhost:3000/api/admin/reports/invalid?range=30d"),
      { params: Promise.resolve({ report: "invalid" }) },
    );
    expect(badReport.status).toBe(400);

    const badRange = await adminReportRouteGet(
      new NextRequest("http://localhost:3000/api/admin/reports/trips?range=99d"),
      { params: Promise.resolve({ report: "trips" }) },
    );
    expect(badRange.status).toBe(400);

    const unauthCsv = await adminReportRouteGet(
      new NextRequest("http://localhost:3000/api/admin/reports/trips?range=30d"),
      { params: Promise.resolve({ report: "trips" }) },
    );
    expect(unauthCsv.status).toBe(401);
  });
});
