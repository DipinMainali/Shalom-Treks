import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "@/server/db/client";
import { getCatalogDataSource } from "@/lib/api/rust-backend-client";
import {
  fetchDestinationBySlugFromRust,
  fetchDestinationsFromRust,
} from "@/server/data/rust-catalog-adapter";

function toDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value);
}

async function fetchAllDestinations() {
  return prisma.destination.findMany({
    include: {
      trips: {
        where: { isPublished: true },
        select: {
          id: true,
          slug: true,
          titleEn: true,
          titleHe: true,
          durationDays: true,
          difficulty: true,
          bestSeasons: true,
          basePriceCents: true,
        },
      },
    },
    orderBy: {
      nameEn: "asc",
    },
  });
}

const getCachedAllDestinations = unstable_cache(
  async () => fetchAllDestinations(),
  ["catalog:getAllDestinations:v2"],
  { tags: ["catalog"], revalidate: 3600 },
);

export async function getAllDestinations() {
  const source = getCatalogDataSource();
  if (source === "api") {
    return fetchDestinationsFromRust();
  }
  if (source === "unconfigured") {
    return [];
  }

  let destinations: Awaited<ReturnType<typeof fetchAllDestinations>>;
  try {
    destinations = await getCachedAllDestinations();
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("incrementalCache missing")
    ) {
      destinations = await fetchAllDestinations();
    } else {
      throw error;
    }
  }

  return destinations.map((dest) => ({
    ...dest,
    createdAt: toDate(dest.createdAt),
    updatedAt: toDate(dest.updatedAt),
  }));
}

async function fetchDestinationBySlug(slug: string) {
  return prisma.destination.findUnique({
    where: { slug },
    include: {
      trips: {
        where: { isPublished: true },
        include: {
          category: true,
        },
        orderBy: {
          durationDays: "asc",
        },
      },
    },
  });
}

const getCachedDestinationBySlug = unstable_cache(
  async (slug: string) => fetchDestinationBySlug(slug),
  ["catalog:getDestinationBySlug"],
  { tags: ["catalog"], revalidate: 3600 },
);

export async function getDestinationBySlug(slug: string) {
  const source = getCatalogDataSource();
  if (source === "api") {
    return fetchDestinationBySlugFromRust(slug);
  }
  if (source === "unconfigured") {
    return null;
  }

  let destination: Awaited<ReturnType<typeof fetchDestinationBySlug>>;
  try {
    destination = await getCachedDestinationBySlug(slug);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("incrementalCache missing")
    ) {
      destination = await fetchDestinationBySlug(slug);
    } else {
      throw error;
    }
  }

  if (!destination) {
    return null;
  }

  return {
    ...destination,
    createdAt: toDate(destination.createdAt),
    updatedAt: toDate(destination.updatedAt),
    trips: destination.trips.map((trip) => ({
      ...trip,
      createdAt: toDate(trip.createdAt),
      updatedAt: toDate(trip.updatedAt),
      category: {
        ...trip.category,
        createdAt: toDate(trip.category.createdAt),
        updatedAt: toDate(trip.category.updatedAt),
      },
    })),
  };
}

export async function createDestination(data: {
  slug: string;
  nameEn: string;
  nameHe: string;
  descriptionEn: string;
  descriptionHe: string;
  heroImage?: string | null;
}) {
  return prisma.destination.create({ data });
}

export async function updateDestination(
  id: string,
  data: Partial<{
    nameEn: string;
    nameHe: string;
    descriptionEn: string;
    descriptionHe: string;
    heroImage: string | null;
  }>,
) {
  return prisma.destination.update({ where: { id }, data });
}

export async function deleteDestination(id: string) {
  return prisma.destination.delete({ where: { id } });
}
