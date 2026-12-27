import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled, getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import {
  fetchDepartureByIdFromRust,
  fetchUpcomingDeparturesFromRust,
} from "@/server/data/rust-catalog-adapter";
import {
  createAdminDepartureInRust,
  deleteAdminDepartureInRust,
  fetchAdminDeparturesFromRust,
  updateAdminDepartureInRust,
} from "@/server/data/rust-admin-adapter";

export async function getUpcomingDepartures(limit = 12) {
  const source = getCatalogDataSource();
  if (source === "api") {
    return fetchUpcomingDeparturesFromRust(limit);
  }
  if (source === "unconfigured") {
    return [];
  }

  return prisma.departure.findMany({
    where: {
      startDate: { gte: new Date() },
      status: { in: ["OPEN", "LIMITED", "FULL"] },
      trip: { isPublished: true },
    },
    include: {
      trip: {
        include: {
          destination: true,
          category: true,
        },
      },
    },
    orderBy: { startDate: "asc" },
    take: limit,
  });
}

export async function getDeparturesByTripId(tripId: string) {
  return prisma.departure.findMany({
    where: {
      tripId,
      startDate: { gte: new Date() },
      status: { not: "CANCELLED" },
    },
    orderBy: { startDate: "asc" },
  });
}

export async function getAllDeparturesAdmin() {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminDeparturesFromRust(token);
  }
  return prisma.departure.findMany({
    include: {
      trip: {
        select: {
          id: true,
          slug: true,
          titleEn: true,
          titleHe: true,
          basePriceCents: true,
        },
      },
    },
    orderBy: { startDate: "asc" },
  });
}

export async function getDepartureById(id: string) {
  if (isBackendApiEnabled()) {
    return fetchDepartureByIdFromRust(id);
  }
  return prisma.departure.findUnique({
    where: { id },
    include: {
      trip: true,
    },
  });
}

export async function createDeparture(data: {
  tripId: string;
  startDate: Date;
  endDate: Date;
  maxCapacity: number;
  priceOverrideCents?: number | null;
  status?: string;
  notes?: string | null;
}) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return createAdminDepartureInRust(token, {
      trip_id: data.tripId,
      start_date: data.startDate.toISOString().slice(0, 10),
      end_date: data.endDate.toISOString().slice(0, 10),
      max_capacity: data.maxCapacity,
      price_override_cents: data.priceOverrideCents ?? null,
      status: data.status ?? "OPEN",
      notes: data.notes ?? null,
    });
  }
  return prisma.departure.create({
    data: {
      tripId: data.tripId,
      startDate: data.startDate,
      endDate: data.endDate,
      maxCapacity: data.maxCapacity,
      priceOverrideCents: data.priceOverrideCents ?? null,
      status: data.status ?? "OPEN",
      notes: data.notes ?? null,
    },
  });
}

export async function updateDeparture(
  id: string,
  data: {
    startDate?: Date;
    endDate?: Date;
    maxCapacity?: number;
    priceOverrideCents?: number | null;
    status?: string;
    notes?: string | null;
  },
) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return updateAdminDepartureInRust(token, id, {
      ...(data.startDate ? { start_date: data.startDate.toISOString().slice(0, 10) } : {}),
      ...(data.endDate ? { end_date: data.endDate.toISOString().slice(0, 10) } : {}),
      ...(data.maxCapacity !== undefined ? { max_capacity: data.maxCapacity } : {}),
      ...(data.priceOverrideCents !== undefined ? { price_override_cents: data.priceOverrideCents } : {}),
      ...(data.status !== undefined ? { status: data.status } : {}),
      ...(data.notes !== undefined ? { notes: data.notes } : {}),
    });
  }
  return prisma.departure.update({
    where: { id },
    data,
  });
}

export async function deleteDeparture(id: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return deleteAdminDepartureInRust(token, id);
  }
  return prisma.departure.delete({
    where: { id },
  });
}
