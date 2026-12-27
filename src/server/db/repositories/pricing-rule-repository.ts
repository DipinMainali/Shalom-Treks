import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "@/server/db/client";
import { getCatalogDataSource } from "@/lib/api/rust-backend-client";
import type { PricingRuleInput } from "@/features/pricing/pricing-engine";

function toNullableDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

async function fetchActivePricingRules(): Promise<PricingRuleInput[]> {
  const rules = await prisma.pricingRule.findMany({
    where: { isActive: true },
    orderBy: [{ priority: "asc" }, { createdAt: "asc" }],
  });

  return rules.map((r) => ({
    id: r.id,
    name: r.name,
    ruleType: r.ruleType as PricingRuleInput["ruleType"],
    calcMethod: r.calcMethod as PricingRuleInput["calcMethod"],
    value: r.value,
    tripId: r.tripId,
    code: r.code,
    minTravelers: r.minTravelers,
    maxTravelers: r.maxTravelers,
    startDate: r.startDate,
    endDate: r.endDate,
    priority: r.priority,
    stackable: r.stackable,
    isActive: r.isActive,
    version: r.version,
  }));
}

const getCachedActivePricingRules = unstable_cache(
  async () => fetchActivePricingRules(),
  ["pricing-rules:getActivePricingRules"],
  { tags: ["pricing-rules"], revalidate: 3600 },
);

export async function getActivePricingRules(): Promise<PricingRuleInput[]> {
  if (getCatalogDataSource() !== "prisma") {
    // When running against the separate Rust API (or unconfigured cloud preview),
    // authoritative rule evaluation runs inside `shalom-api` via `/v1/pricing/estimate`.
    return [];
  }

  let rules: PricingRuleInput[];
  try {
    rules = await getCachedActivePricingRules();
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("incrementalCache missing")
    ) {
      rules = await fetchActivePricingRules();
    } else {
      throw error;
    }
  }

  return rules.map((r) => ({
    ...r,
    startDate: toNullableDate(r.startDate),
    endDate: toNullableDate(r.endDate),
  }));
}

export async function getAllPricingRules() {
  return prisma.pricingRule.findMany({
    include: {
      trip: {
        select: { slug: true, titleEn: true, titleHe: true },
      },
    },
    orderBy: [{ priority: "asc" }, { createdAt: "desc" }],
  });
}

export async function createPricingRule(data: {
  name: string;
  description?: string | null;
  ruleType: string;
  calcMethod: string;
  value: number;
  tripId?: string | null;
  code?: string | null;
  minTravelers?: number | null;
  maxTravelers?: number | null;
  startDate?: Date | null;
  endDate?: Date | null;
  priority?: number;
  stackable?: boolean;
  isActive?: boolean;
}) {
  return prisma.pricingRule.create({
    data: {
      name: data.name,
      description: data.description ?? null,
      ruleType: data.ruleType,
      calcMethod: data.calcMethod,
      value: data.value,
      tripId: data.tripId || null,
      code: data.code ? data.code.trim().toUpperCase() : null,
      minTravelers: data.minTravelers ?? null,
      maxTravelers: data.maxTravelers ?? null,
      startDate: data.startDate ?? null,
      endDate: data.endDate ?? null,
      priority: data.priority ?? 100,
      stackable: data.stackable ?? false,
      isActive: data.isActive ?? true,
    },
  });
}

export async function updatePricingRule(
  id: string,
  data: { isActive?: boolean; value?: number; priority?: number },
) {
  return prisma.pricingRule.update({
    where: { id },
    data: {
      ...data,
      version: { increment: 1 },
    },
  });
}

export async function deletePricingRule(id: string) {
  return prisma.pricingRule.delete({
    where: { id },
  });
}
