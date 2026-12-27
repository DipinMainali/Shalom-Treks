import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import { fetchAdminOverviewFromRust } from "@/server/data/rust-admin-adapter";

export interface AdminOverviewPermissions {
  canReadEnquiries: boolean;
  canReadQuotes: boolean;
  canReadBookings: boolean;
  canReadCatalog: boolean;
  canReadReports: boolean;
  canReadAudit: boolean;
}

export interface AdminOverviewEnquiriesSlice {
  totalCount: number;
  pendingCount: number;
  quotedCount: number;
  recent: Array<{
    id: string;
    reference: string;
    tripTitle: string;
    travelersCount: number;
    status: string;
    createdAt: Date;
    customerName: string;
    customerEmail: string;
  }>;
}

export interface AdminOverviewQuotesSlice {
  totalCount: number;
  activeCount: number;
  acceptedCount: number;
  recent: Array<{
    id: string;
    reference: string;
    version: number;
    tripTitle: string;
    currency: string;
    netTotalCents: number;
    status: string;
    validUntil: Date;
    customerName: string;
  }>;
}

export interface AdminOverviewBookingsSlice {
  totalCount: number;
  confirmedCount: number;
  pendingCount: number;
  recent: Array<{
    id: string;
    reference: string;
    tripTitle: string;
    currency: string;
    paidAmountCents: number;
    balanceDueCents: number;
    status: string;
    departureDate: Date;
    customerName: string;
  }>;
}

export interface AdminOverviewCatalogSlice {
  publishedTripsCount: number;
  totalTripsCount: number;
  openDeparturesCount: number;
  activeRulesCount: number;
  upcomingDepartures: Array<{
    id: string;
    startDate: Date;
    endDate: Date;
    maxCapacity: number;
    bookedSeats: number;
    status: string;
    tripTitleEn: string;
    tripTitleHe: string;
  }>;
}

export interface AdminOverviewReportsSlice {
  totalRevenuePaidCents: number;
  totalOutstandingBalanceCents: number;
  totalQuotedCents: number;
  tripViewsCount: number;
  builderStepsCount: number;
  confirmedBookingsCount: number;
}

export interface AdminOverviewAuditSlice {
  recent: Array<{
    id: string;
    actorEmail: string;
    actorRole: string;
    action: string;
    entityType: string;
    entityId: string;
    createdAt: Date;
  }>;
}

export interface AdminOverviewData {
  enquiries: AdminOverviewEnquiriesSlice | null;
  quotes: AdminOverviewQuotesSlice | null;
  bookings: AdminOverviewBookingsSlice | null;
  catalog: AdminOverviewCatalogSlice | null;
  reports: AdminOverviewReportsSlice | null;
  audit: AdminOverviewAuditSlice | null;
}

export async function getAdminOverviewData(
  permissions: AdminOverviewPermissions,
): Promise<AdminOverviewData> {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) {
      return {
        enquiries: null,
        quotes: null,
        bookings: null,
        catalog: null,
        reports: null,
        audit: null,
      };
    }
    return fetchAdminOverviewFromRust(token);
  }

  const now = new Date();

  const [enquiries, quotes, bookings, catalog, reports, audit] =
    await Promise.all([
      permissions.canReadEnquiries ? fetchEnquiriesSlice() : Promise.resolve(null),
      permissions.canReadQuotes ? fetchQuotesSlice(now) : Promise.resolve(null),
      permissions.canReadBookings ? fetchBookingsSlice() : Promise.resolve(null),
      permissions.canReadCatalog ? fetchCatalogSlice(now) : Promise.resolve(null),
      permissions.canReadReports ? fetchReportsSlice() : Promise.resolve(null),
      permissions.canReadAudit ? fetchAuditSlice() : Promise.resolve(null),
    ]);

  return {
    enquiries,
    quotes,
    bookings,
    catalog,
    reports,
    audit,
  };
}

async function fetchEnquiriesSlice(): Promise<AdminOverviewEnquiriesSlice> {
  const [totalCount, pendingCount, quotedCount, recentRows] = await Promise.all([
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { status: "PENDING" } }),
    prisma.enquiry.count({ where: { status: "QUOTED" } }),
    prisma.enquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        reference: true,
        tripTitle: true,
        travelersCount: true,
        status: true,
        createdAt: true,
        customer: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    }),
  ]);

  return {
    totalCount,
    pendingCount,
    quotedCount,
    recent: recentRows.map((row) => ({
      id: row.id,
      reference: row.reference,
      tripTitle: row.tripTitle,
      travelersCount: row.travelersCount,
      status: row.status,
      createdAt: row.createdAt,
      customerName: row.customer.name,
      customerEmail: row.customer.email,
    })),
  };
}

async function fetchQuotesSlice(now: Date): Promise<AdminOverviewQuotesSlice> {
  const [totalCount, activeCount, acceptedCount, recentRows] = await Promise.all([
    prisma.quote.count(),
    prisma.quote.count({
      where: {
        status: "ISSUED",
        validUntil: { gte: now },
      },
    }),
    prisma.quote.count({ where: { status: "ACCEPTED" } }),
    prisma.quote.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        reference: true,
        version: true,
        tripTitle: true,
        currency: true,
        netTotalCents: true,
        status: true,
        validUntil: true,
        customer: {
          select: {
            name: true,
          },
        },
      },
    }),
  ]);

  return {
    totalCount,
    activeCount,
    acceptedCount,
    recent: recentRows.map((row) => ({
      id: row.id,
      reference: row.reference,
      version: row.version,
      tripTitle: row.tripTitle,
      currency: row.currency,
      netTotalCents: row.netTotalCents,
      status: row.status,
      validUntil: row.validUntil,
      customerName: row.customer.name,
    })),
  };
}

async function fetchBookingsSlice(): Promise<AdminOverviewBookingsSlice> {
  const [totalCount, confirmedCount, pendingCount, recentRows] =
    await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { status: "CONFIRMED" } }),
      prisma.booking.count({ where: { status: "PENDING_PAYMENT" } }),
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          reference: true,
          tripTitle: true,
          currency: true,
          paidAmountCents: true,
          balanceDueCents: true,
          status: true,
          departureDate: true,
          customer: {
            select: {
              name: true,
            },
          },
        },
      }),
    ]);

  return {
    totalCount,
    confirmedCount,
    pendingCount,
    recent: recentRows.map((row) => ({
      id: row.id,
      reference: row.reference,
      tripTitle: row.tripTitle,
      currency: row.currency,
      paidAmountCents: row.paidAmountCents,
      balanceDueCents: row.balanceDueCents,
      status: row.status,
      departureDate: row.departureDate,
      customerName: row.customer.name,
    })),
  };
}

async function fetchCatalogSlice(now: Date): Promise<AdminOverviewCatalogSlice> {
  const [
    publishedTripsCount,
    totalTripsCount,
    openDeparturesCount,
    activeRulesCount,
    upcomingRows,
  ] = await Promise.all([
    prisma.trip.count({ where: { isPublished: true } }),
    prisma.trip.count(),
    prisma.departure.count({
      where: {
        status: { in: ["OPEN", "LIMITED"] },
        startDate: { gte: now },
      },
    }),
    prisma.pricingRule.count({ where: { isActive: true } }),
    prisma.departure.findMany({
      where: {
        status: { in: ["OPEN", "LIMITED"] },
        startDate: { gte: now },
      },
      take: 5,
      orderBy: { startDate: "asc" },
      select: {
        id: true,
        startDate: true,
        endDate: true,
        maxCapacity: true,
        bookedSeats: true,
        status: true,
        trip: {
          select: {
            titleEn: true,
            titleHe: true,
          },
        },
      },
    }),
  ]);

  return {
    publishedTripsCount,
    totalTripsCount,
    openDeparturesCount,
    activeRulesCount,
    upcomingDepartures: upcomingRows.map((row) => ({
      id: row.id,
      startDate: row.startDate,
      endDate: row.endDate,
      maxCapacity: row.maxCapacity,
      bookedSeats: row.bookedSeats,
      status: row.status,
      tripTitleEn: row.trip.titleEn,
      tripTitleHe: row.trip.titleHe,
    })),
  };
}

async function fetchReportsSlice(): Promise<AdminOverviewReportsSlice> {
  const [
    bookingAgg,
    outstandingAgg,
    quoteAgg,
    tripViewsCount,
    builderStepsCount,
    confirmedBookingsCount,
  ] = await Promise.all([
    prisma.booking.aggregate({
      _sum: { paidAmountCents: true },
    }),
    prisma.booking.aggregate({
      where: { status: { not: "CANCELLED" } },
      _sum: { balanceDueCents: true },
    }),
    prisma.quote.aggregate({
      _sum: { netTotalCents: true },
    }),
    prisma.analyticsEvent.count({ where: { eventName: "TRIP_VIEW" } }),
    prisma.analyticsEvent.count({ where: { eventName: "BUILDER_STEP" } }),
    prisma.booking.count({ where: { status: "CONFIRMED" } }),
  ]);

  return {
    totalRevenuePaidCents: bookingAgg._sum.paidAmountCents ?? 0,
    totalOutstandingBalanceCents: outstandingAgg._sum.balanceDueCents ?? 0,
    totalQuotedCents: quoteAgg._sum.netTotalCents ?? 0,
    tripViewsCount,
    builderStepsCount,
    confirmedBookingsCount,
  };
}

async function fetchAuditSlice(): Promise<AdminOverviewAuditSlice> {
  const rows = await prisma.adminAuditLog.findMany({
    take: 8,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      actorEmail: true,
      actorRole: true,
      action: true,
      entityType: true,
      entityId: true,
      createdAt: true,
    },
  });

  return { recent: rows };
}
