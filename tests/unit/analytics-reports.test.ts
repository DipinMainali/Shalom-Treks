import { describe, expect, it } from "vitest";
import {
  recordAnalyticsEvent,
  getFunnelMetrics,
  getOperationalFinancialSummary,
  getTripPerformanceReport,
  getAddonUsageReport,
} from "@/server/db/repositories/analytics-repository";
import { trackEventAction } from "@/features/analytics/actions";

describe("Analytics Event Recording & Server Action", () => {
  it("records an analytics event into the database with session attribution", async () => {
    const event = await recordAnalyticsEvent({
      eventName: "TRIP_VIEW",
      tripSlug: "annapurna-circuit",
      locale: "he",
      currency: "USD",
      sessionId: "test-session-001",
      metadata: { referrer: "search_engine" },
    });

    expect(event.id).toBeDefined();
    expect(event.eventName).toBe("TRIP_VIEW");
    expect(event.tripSlug).toBe("annapurna-circuit");
  });

  it("validates and records events via trackEventAction server action", async () => {
    const result = await trackEventAction({
      eventName: "BUILDER_STEP",
      tripSlug: "everest-base-camp",
      locale: "en",
      currency: "USD",
      sessionId: "test-session-002",
      metadata: { step: 2, travelers: 3 },
    });

    expect(result.success).toBe(true);
    expect(result.data?.recorded).toBe(true);
  });
});

describe("Operational Reports & Funnel Metrics Aggregation", () => {
  it("computes the 5-stage conversion funnel with step percentages", async () => {
    const funnel = await getFunnelMetrics();

    expect(funnel.length).toBe(5);
    expect(funnel[0].stepName).toContain("Views");
    expect(funnel[funnel.length - 1].stepName).toContain("Bookings");

    for (const step of funnel) {
      expect(typeof step.count).toBe("number");
      expect(step.conversionFromPrevious).toBeGreaterThanOrEqual(0);
      expect(step.conversionFromPrevious).toBeLessThanOrEqual(100);
    }
  });

  it("aggregates authoritative financial metrics in minor units", async () => {
    const financials = await getOperationalFinancialSummary();

    expect(financials.totalQuotesIssued).toBeGreaterThanOrEqual(1);
    expect(financials.totalQuotedCents).toBeGreaterThan(0);
    expect(financials.totalBookingsCount).toBeGreaterThanOrEqual(1);
    expect(financials.totalRevenuePaidCents).toBeGreaterThan(0);
    expect(typeof financials.totalOutstandingBalanceCents).toBe("number");
  });

  it("generates trip performance reports with views, quotes, bookings, and revenue", async () => {
    const report = await getTripPerformanceReport();

    expect(report.length).toBeGreaterThanOrEqual(1);
    const annapurna = report.find((r) => r.slug === "annapurna-circuit");
    expect(annapurna).toBeDefined();
    expect(annapurna?.titleEn).toContain("Annapurna");
    expect(typeof annapurna?.views).toBe("number");
    expect(typeof annapurna?.revenueCents).toBe("number");
  });

  it("calculates add-on popularity and demand breakdown", async () => {
    const addons = await getAddonUsageReport();
    expect(Array.isArray(addons)).toBe(true);

    if (addons.length > 0) {
      expect(addons[0].label).toBeDefined();
      expect(addons[0].count).toBeGreaterThan(0);
      expect(addons[0].totalCents).toBeGreaterThan(0);
    }
  });
});
