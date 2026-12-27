import "server-only";
import { prisma } from "@/server/db/client";
import { getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { fetchUpcomingDeparturesFromRust } from "@/server/data/rust-catalog-adapter";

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
  return prisma.departure.update({
    where: { id },
    data,
  });
}

export async function deleteDeparture(id: string) {
  return prisma.departure.delete({
    where: { id },
  });
}
