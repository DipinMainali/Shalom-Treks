import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  RustApiError,
  getBackendApiBaseUrl,
  getCatalogDataSource,
  rustApiFetch,
} from "@/lib/api/rust-backend-client";
import {
  getAllAddons,
  getAllTrips,
  getTripBySlug,
  getTripSearchOptions,
} from "@/server/db/repositories/trip-repository";
import {
  getAllDestinations,
  getDestinationBySlug,
} from "@/server/db/repositories/destination-repository";
import { getUpcomingDepartures } from "@/server/db/repositories/departure-repository";
import { getActivePricingRules } from "@/server/db/repositories/pricing-rule-repository";

describe("Decoupled Rust API Client & Serverless/Edge Data-Source Routing", () => {
  const originalBackendUrl = process.env.BACKEND_API_URL;
  const originalDbUrl = process.env.DATABASE_URL;

  beforeEach(() => {
    delete process.env.BACKEND_API_URL;
    delete process.env.DATABASE_URL;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalBackendUrl !== undefined) {
      process.env.BACKEND_API_URL = originalBackendUrl;
    } else {
      delete process.env.BACKEND_API_URL;
    }
    if (originalDbUrl !== undefined) {
      process.env.DATABASE_URL = originalDbUrl;
    } else {
      delete process.env.DATABASE_URL;
    }
  });

  it("selects api, prisma, or unconfigured deterministically", () => {
    expect(getCatalogDataSource()).toBe("unconfigured");
    expect(getBackendApiBaseUrl()).toBeNull();

    process.env.DATABASE_URL = "file:./prisma/dev.db";
    expect(getCatalogDataSource()).toBe("prisma");

    process.env.BACKEND_API_URL = "https://api.shalomtreks.com///";
    expect(getCatalogDataSource()).toBe("api");
    expect(getBackendApiBaseUrl()).toBe("https://api.shalomtreks.com");
  });

  it("fails open cleanly with honest empty results when neither BACKEND_API_URL nor local SQLite is configured", async () => {
    await expect(getAllTrips()).resolves.toEqual([]);
    await expect(getTripSearchOptions()).resolves.toEqual({
      categories: [],
      durations: [],
      difficulties: [],
    });
    await expect(getTripBySlug("everest-base-camp")).resolves.toBeNull();
    await expect(getAllAddons()).resolves.toEqual([]);
    await expect(getAllDestinations()).resolves.toEqual([]);
    await expect(getDestinationBySlug("everest")).resolves.toBeNull();
    await expect(getUpcomingDepartures(4)).resolves.toEqual([]);
    await expect(getActivePricingRules()).resolves.toEqual([]);
  });

  it("throws typed RustApiError when calling rustApiFetch without BACKEND_API_URL", async () => {
    await expect(rustApiFetch("/v1/trips")).rejects.toBeInstanceOf(RustApiError);
  });

  it("attaches X-Request-Id and Accept-Language and parses RFC 9457 error envelopes", async () => {
    process.env.BACKEND_API_URL = "https://api.shalomtreks.com";
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          title: "Departure Capacity Exceeded",
          status: 409,
          code: "DEPARTURE_FULL",
          detail: "Only 1 seat remains.",
          request_id: "req-123",
        }),
        { status: 409, headers: { "Content-Type": "application/json" } },
      ),
    );

    try {
      await rustApiFetch("/v1/bookings", {
        method: "POST",
        locale: "he",
        body: JSON.stringify({ trip_slug: "everest-base-camp" }),
      });
      expect.unreachable("Expected RustApiError");
    } catch (err) {
      expect(err).toBeInstanceOf(RustApiError);
      const apiErr = err as RustApiError;
      expect(apiErr.status).toBe(409);
      expect(apiErr.code).toBe("DEPARTURE_FULL");
      expect(apiErr.requestId).toBe("req-123");
      expect(apiErr.message).toBe("Only 1 seat remains.");
    }

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://api.shalomtreks.com/v1/bookings");
    const headers = init?.headers as Record<string, string>;
    expect(headers["Accept-Language"]).toBe("he");
    expect(headers["X-Request-Id"]).toBeTruthy();
  });

  it("maps live Rust API /v1/trips snake_case response cleanly", async () => {
    process.env.BACKEND_API_URL = "https://api.shalomtreks.com";
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          items: [
            {
              id: "trip-1",
              slug: "everest-base-camp",
              title_en: "Everest Base Camp",
              title_he: "אברסט בייס קמפ",
              duration_days: 12,
              difficulty: "CHALLENGING",
              base_price_cents: 138000,
              featured: true,
              destination: {
                id: "dest-1",
                slug: "everest",
                name_en: "Everest",
                name_he: "אברסט",
                description_en: "Khumbu",
                description_he: "חומבו",
              },
              category: {
                id: "cat-1",
                slug: "classic",
                name_en: "Classic",
                name_he: "קלאסי",
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const trips = await getAllTrips({ featuredOnly: true });
    expect(trips).toHaveLength(1);
    expect(trips[0].slug).toBe("everest-base-camp");
    expect(trips[0].titleHe).toBe("אברסט בייס קמפ");
    expect(trips[0].basePriceCents).toBe(138000);
    expect(trips[0].destination.slug).toBe("everest");
  });
});
