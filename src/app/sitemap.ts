import type { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/features/admin-seo/seo-scoring";
import { getAllTrips } from "@/server/db/repositories/trip-repository";
import { getAllDestinations } from "@/server/db/repositories/destination-repository";
import { listSeoRecords } from "@/server/db/repositories/seo-repository";

export const dynamic = "force-dynamic";

const STATIC_ROUTE_KEYS: Array<{
  routeKey: string;
  pathSuffix: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { routeKey: "home", pathSuffix: "", priority: 1, changeFrequency: "weekly" },
  {
    routeKey: "trips",
    pathSuffix: "/trips",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    routeKey: "destinations",
    pathSuffix: "/destinations",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    routeKey: "guides",
    pathSuffix: "/guides",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    routeKey: "trip-builder",
    pathSuffix: "/trip-builder",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    routeKey: "portal",
    pathSuffix: "/portal",
    priority: 0.5,
    changeFrequency: "monthly",
  },
  {
    routeKey: "find-my-trek",
    pathSuffix: "/find-my-trek",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    routeKey: "readiness",
    pathSuffix: "/readiness",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    routeKey: "compare",
    pathSuffix: "/compare",
    priority: 0.75,
    changeFrequency: "weekly",
  },
  {
    routeKey: "season-planner",
    pathSuffix: "/season-planner",
    priority: 0.75,
    changeFrequency: "monthly",
  },
  {
    routeKey: "departures",
    pathSuffix: "/departures",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  {
    routeKey: "stories",
    pathSuffix: "/stories",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    routeKey: "impact",
    pathSuffix: "/impact",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    routeKey: "safety",
    pathSuffix: "/safety",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    routeKey: "reviews",
    pathSuffix: "/reviews",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    routeKey: "honest-pricing",
    pathSuffix: "/honest-pricing",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    routeKey: "rules",
    pathSuffix: "/rules",
    priority: 0.75,
    changeFrequency: "monthly",
  },
  {
    routeKey: "packing-list",
    pathSuffix: "/packing-list",
    priority: 0.7,
    changeFrequency: "monthly",
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteBaseUrl();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const noIndexKeys = new Set<string>();
  let trips: Array<{ slug: string; updatedAt: Date }> = [];
  let destinations: Array<{ slug: string; updatedAt: Date }> = [];

  if (process.env.DATABASE_URL?.trim()) {
    try {
      const [seoRecords, fetchedTrips, fetchedDestinations] = await Promise.all([
        listSeoRecords(),
        getAllTrips(),
        getAllDestinations(),
      ]);

      for (const rec of seoRecords) {
        if (!rec.robotsIndex) {
          noIndexKeys.add(rec.routeKey);
        }
      }
      trips = fetchedTrips;
      destinations = fetchedDestinations;
    } catch {
      // Fail open to static entries when DB is unavailable at build/edge time
    }
  }

  for (const route of STATIC_ROUTE_KEYS) {
    if (noIndexKeys.has(route.routeKey)) continue;
    for (const locale of ["en", "he"] as const) {
      entries.push({
        url: `${baseUrl}/${locale}${route.pathSuffix}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: {
            en: `${baseUrl}/en${route.pathSuffix}`,
            he: `${baseUrl}/he${route.pathSuffix}`,
          },
        },
      });
    }
  }

  for (const trip of trips) {
    if (noIndexKeys.has(`trip:${trip.slug}`)) continue;
    for (const locale of ["en", "he"] as const) {
      entries.push({
        url: `${baseUrl}/${locale}/trips/${trip.slug}`,
        lastModified: trip.updatedAt,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: {
          languages: {
            en: `${baseUrl}/en/trips/${trip.slug}`,
            he: `${baseUrl}/he/trips/${trip.slug}`,
          },
        },
      });
    }
  }

  for (const dest of destinations) {
    if (noIndexKeys.has(`destination:${dest.slug}`)) continue;
    for (const locale of ["en", "he"] as const) {
      entries.push({
        url: `${baseUrl}/${locale}/destinations/${dest.slug}`,
        lastModified: dest.updatedAt,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: {
          languages: {
            en: `${baseUrl}/en/destinations/${dest.slug}`,
            he: `${baseUrl}/he/destinations/${dest.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
