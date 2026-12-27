import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled, getCatalogDataSource } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import {
  fetchDestinationBySlugFromRust,
  fetchDestinationsFromRust,
} from "@/server/data/rust-catalog-adapter";
import {
  createAdminDestinationInRust,
  deleteAdminDestinationInRust,
  updateAdminDestinationInRust,
} from "@/server/data/rust-admin-adapter";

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
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return createAdminDestinationInRust(token, {
      slug: data.slug,
      name_en: data.nameEn,
      name_he: data.nameHe,
      description_en: data.descriptionEn,
      description_he: data.descriptionHe,
      hero_image: data.heroImage ?? null,
    });
  }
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
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return updateAdminDestinationInRust(token, id, {
      ...(data.nameEn !== undefined ? { name_en: data.nameEn } : {}),
      ...(data.nameHe !== undefined ? { name_he: data.nameHe } : {}),
      ...(data.descriptionEn !== undefined ? { description_en: data.descriptionEn } : {}),
      ...(data.descriptionHe !== undefined ? { description_he: data.descriptionHe } : {}),
      ...(data.heroImage !== undefined ? { hero_image: data.heroImage } : {}),
    });
  }
  return prisma.destination.update({ where: { id }, data });
}

export async function deleteDestination(id: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return deleteAdminDestinationInRust(token, id);
  }
  return prisma.destination.delete({ where: { id } });
}
