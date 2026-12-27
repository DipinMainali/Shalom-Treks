import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import { trackAnalyticsEventToRust } from "@/server/data/rust-public-adapter";
import {
  fetchAdminAddonsReportFromRust,
  fetchAdminFinancialReportFromRust,
  fetchAdminFunnelReportFromRust,
  fetchAdminTripsReportFromRust,
} from "@/server/data/rust-admin-adapter";
import type { RoutePerformanceItem } from "@/features/analytics/types";

export type { RoutePerformanceItem };

export interface RecordAnalyticsEventInput {
  eventName:
    | "PAGE_VIEW"
    | "TRIP_VIEW"
    | "BUILDER_STEP"
    | "ENQUIRY_SUBMITTED"
    | "QUOTE_REQUESTED"
    | "QUOTE_ACCEPTED"
    | "BOOKING_CONFIRMED";
  tripSlug?: string;
  locale?: string;
  currency?: string;
  valueCents?: number;
  metadata?: Record<string, unknown>;
  sessionId: string;
}

export async function recordAnalyticsEvent(input: RecordAnalyticsEventInput) {
  if (isBackendApiEnabled()) {
    const res = await trackAnalyticsEventToRust({
      eventName: input.eventName,
      sessionId: input.sessionId,
      tripSlug: input.tripSlug,
      locale: input.locale,
      metadata: input.metadata,
      consented: true,
    });
    return {
      id: res.id ?? `evt-${input.sessionId}`,
      eventName: input.eventName,
      tripSlug: input.tripSlug || null,
      locale: input.locale || "en",
      currency: input.currency || "USD",
      valueCents: input.valueCents || null,
      metadata: input.metadata ? JSON.stringify(input.metadata) : null,
      sessionId: input.sessionId,
      createdAt: new Date(),
    };
  }
  return prisma.analyticsEvent.create({
    data: {
      eventName: input.eventName,
      tripSlug: input.tripSlug || null,
      locale: input.locale || "en",
      currency: input.currency || "USD",
      valueCents: input.valueCents || null,
      metadata: input.metadata ? JSON.stringify(input.metadata) : null,
      sessionId: input.sessionId,
    },
  });
}

export interface FunnelStep {
  stepName: string;
  count: number;
  conversionFromPrevious: number; // Percentage, e.g. 25.5
}

export type AnalyticsRange = "7d" | "30d" | "all";

function getRangeCutoff(range?: AnalyticsRange): Date | undefined {
  if (!range || range === "all") return undefined;
  const days = range === "7d" ? 7 : 30;
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

export async function getFunnelMetrics(
  range?: AnalyticsRange,
): Promise<FunnelStep[]> {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminFunnelReportFromRust(token, range ?? "all");
  }
  const since = getRangeCutoff(range);
  const createdFilter = since ? { createdAt: { gte: since } } : {};

  const [
    tripViews,
    builderSteps,
    enquiries,
    quotesRequested,
    quotesAccepted,
    bookingsConfirmed,
  ] = await Promise.all([
    prisma.analyticsEvent.count({
      where: { eventName: "TRIP_VIEW", ...createdFilter },
    }),
    prisma.analyticsEvent.count({
      where: { eventName: "BUILDER_STEP", ...createdFilter },
    }),
    prisma.enquiry.count({ where: createdFilter }),
    prisma.quote.count({ where: createdFilter }),
    prisma.quote.count({ where: { status: "ACCEPTED", ...createdFilter } }),
    prisma.booking.count({ where: { status: "CONFIRMED", ...createdFilter } }),
  ]);

  const baseViews = Math.max(1, tripViews);
  const baseQuotes = Math.max(1, quotesRequested);

  return [
    {
      stepName: "Trip Catalog Views",
      count: tripViews,
      conversionFromPrevious: 100,
    },
    {
      stepName: "Trip Builder Invocations",
      count: builderSteps,
      conversionFromPrevious: Math.min(
        100,
        Math.round((builderSteps / baseViews) * 100),
      ),
    },
    {
      stepName: "Enquiries & Quote Requests",
      count: enquiries + quotesRequested,
      conversionFromPrevious: Math.min(
        100,
        Math.round(
          ((enquiries + quotesRequested) / Math.max(1, builderSteps)) * 100,
        ),
      ),
    },
    {
      stepName: "Accepted Quotations",
      count: quotesAccepted,
      conversionFromPrevious: Math.min(
        100,
        Math.round((quotesAccepted / baseQuotes) * 100),
      ),
    },
    {
      stepName: "Confirmed Mountain Bookings",
      count: bookingsConfirmed,
      conversionFromPrevious: Math.min(
        100,
        Math.round((bookingsConfirmed / Math.max(1, quotesAccepted)) * 100),
      ),
    },
  ];
}

export async function getOperationalFinancialSummary(range?: AnalyticsRange) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminFinancialReportFromRust(token, range ?? "all");
  }
  const since = getRangeCutoff(range);
  const createdFilter = since ? { createdAt: { gte: since } } : {};

  const [quoteAgg, bookingAgg, outstandingAgg] = await Promise.all([
    prisma.quote.aggregate({
      where: createdFilter,
      _count: { _all: true },
      _sum: { netTotalCents: true },
    }),
    prisma.booking.aggregate({
      where: createdFilter,
      _count: { _all: true },
      _sum: {
        totalAmountCents: true,
        paidAmountCents: true,
      },
    }),
    prisma.booking.aggregate({
      where: {
        ...createdFilter,
        status: { not: "CANCELLED" },
      },
      _sum: { balanceDueCents: true },
    }),
  ]);

  return {
    totalQuotesIssued: quoteAgg._count._all,
    totalQuotedCents: quoteAgg._sum.netTotalCents ?? 0,
    totalBookingsCount: bookingAgg._count._all,
    totalBookedCents: bookingAgg._sum.totalAmountCents ?? 0,
    totalRevenuePaidCents: bookingAgg._sum.paidAmountCents ?? 0,
    totalOutstandingBalanceCents: outstandingAgg._sum.balanceDueCents ?? 0,
  };
}

export async function getTripPerformanceReport(
  range?: AnalyticsRange,
): Promise<RoutePerformanceItem[]> {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminTripsReportFromRust(token, range ?? "all");
  }
  const since = getRangeCutoff(range);
  const createdFilter = since ? { createdAt: { gte: since } } : {};

  const trips = await prisma.trip.findMany({
    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleHe: true,
      quotes: {
        where: createdFilter,
        select: { id: true, netTotalCents: true },
      },
      bookings: {
        where: createdFilter,
        select: { id: true, paidAmountCents: true, status: true },
      },
    },
  });

  const eventCounts = await prisma.analyticsEvent.groupBy({
    by: ["tripSlug"],
    _count: { id: true },
    where: {
      eventName: "TRIP_VIEW",
      tripSlug: { not: null },
      ...createdFilter,
    },
  });

  const viewsMap = new Map<string, number>();
  for (const item of eventCounts) {
    if (item.tripSlug) {
      viewsMap.set(item.tripSlug, item._count.id);
    }
  }

  return trips.map((trip) => {
    const views = viewsMap.get(trip.slug) || 0;
    const quotesCount = trip.quotes.length;
    const bookingsCount = trip.bookings.filter(
      (b) => b.status === "CONFIRMED",
    ).length;
    const revenueCents = trip.bookings.reduce(
      (sum, b) => sum + b.paidAmountCents,
      0,
    );

    return {
      slug: trip.slug,
      titleEn: trip.titleEn,
      titleHe: trip.titleHe,
      views,
      quotesCount,
      bookingsCount,
      revenueCents,
    };
  });
}

export interface AddonPopularityItem {
  label: string;
  type: string;
  count: number;
  totalCents: number;
}

export async function getAddonUsageReport(
  range?: AnalyticsRange,
): Promise<AddonPopularityItem[]> {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminAddonsReportFromRust(token, range ?? "all");
  }
  const since = getRangeCutoff(range);
  const lineItems = await prisma.quoteLineItem.findMany({
    where: {
      type: "ADDON",
      ...(since ? { quote: { createdAt: { gte: since } } } : {}),
    },
    select: { label: true, type: true, totalPriceCents: true },
  });

  const map = new Map<string, { count: number; totalCents: number }>();
  for (const item of lineItems) {
    const current = map.get(item.label) || { count: 0, totalCents: 0 };
    map.set(item.label, {
      count: current.count + 1,
      totalCents: current.totalCents + item.totalPriceCents,
    });
  }

  return Array.from(map.entries())
    .map(([label, data]) => ({
      label,
      type: "ADDON",
      count: data.count,
      totalCents: data.totalCents,
    }))
    .sort((a, b) => b.count - a.count);
}
