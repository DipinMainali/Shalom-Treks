"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireAdminRole } from "@/server/auth/admin-session";
import { recordAdminAudit } from "@/server/db/repositories/audit-repository";
import {
  createTrip,
  updateTrip,
  deleteTrip,
  createAddon,
  updateAddon,
  deleteAddon,
} from "@/server/db/repositories/trip-repository";
import {
  createDeparture,
  updateDeparture,
  deleteDeparture,
} from "@/server/db/repositories/departure-repository";
import {
  createPricingRule,
  updatePricingRule,
  deletePricingRule,
} from "@/server/db/repositories/pricing-rule-repository";

export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

const createTripSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, hyphens"),
  titleEn: z.string().trim().min(2),
  titleHe: z.string().trim().min(2),
  summaryEn: z.string().trim().min(5),
  summaryHe: z.string().trim().min(5),
  descriptionEn: z.string().trim().min(10),
  descriptionHe: z.string().trim().min(10),
  durationDays: z.coerce.number().int().min(1).max(60),
  difficulty: z.enum(["EASY", "MODERATE", "CHALLENGING", "DEMANDING"]),
  maxAltitudeMeters: z.coerce.number().int().positive().optional(),
  bestSeasons: z.string().trim().min(2),
  basePriceCents: z.coerce.number().int().positive(),
  bookingMode: z.enum(["HYBRID", "INSTANT", "ENQUIRY_ONLY"]).default("HYBRID"),
  depositPercent: z.coerce.number().int().min(5).max(100).default(20),
  featured: z.boolean().default(false),
  destinationId: z.string().min(1),
  categoryId: z.string().min(1),
});

export async function adminCreateTripAction(
  rawInput: z.infer<typeof createTripSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string; slug: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const data = createTripSchema.parse(rawInput);
    const created = await createTrip({ ...data, isPublished: true });
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "TRIP_CREATED",
      entityType: "Trip",
      entityId: created.slug,
      metadata: { basePriceCents: created.basePriceCents },
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}/trips`);
    revalidatePath(`/${locale}`);
    return { success: true, data: { id: created.id, slug: created.slug } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create trip",
    };
  }
}

export async function adminToggleTripPublishAction(
  tripId: string,
  isPublished: boolean,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const updated = await updateTrip(tripId, { isPublished });
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: isPublished ? "TRIP_PUBLISHED" : "TRIP_UNPUBLISHED",
      entityType: "Trip",
      entityId: updated.slug,
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}/trips`);
    revalidatePath(`/${locale}`);
    return { success: true, data: { id: updated.id } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update trip",
    };
  }
}

export async function adminDeleteTripAction(
  tripId: string,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const deleted = await deleteTrip(tripId);
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "TRIP_DELETED",
      entityType: "Trip",
      entityId: deleted.slug,
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}/trips`);
    return { success: true, data: { id: deleted.id } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete trip",
    };
  }
}

const createDepartureSchema = z.object({
  tripId: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  maxCapacity: z.coerce.number().int().min(1).max(60),
  priceOverrideCents: z.coerce.number().int().positive().optional(),
  status: z.enum(["OPEN", "LIMITED", "FULL", "CANCELLED"]).default("OPEN"),
  notes: z.string().max(400).optional(),
});

export async function adminCreateDepartureAction(
  rawInput: z.infer<typeof createDepartureSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const v = createDepartureSchema.parse(rawInput);
    const startDate = new Date(v.startDate);
    const endDate = new Date(v.endDate);
    if (endDate < startDate) {
      return { success: false, error: "End date must be after start date" };
    }

    const dep = await createDeparture({
      tripId: v.tripId,
      startDate,
      endDate,
      maxCapacity: v.maxCapacity,
      priceOverrideCents: v.priceOverrideCents ?? null,
      status: v.status,
      notes: v.notes ?? null,
    });

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "DEPARTURE_CREATED",
      entityType: "Departure",
      entityId: dep.id,
      metadata: { tripId: v.tripId, startDate: v.startDate },
    });

    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/trips`);
    return { success: true, data: { id: dep.id } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to create departure",
    };
  }
}

export async function adminUpdateDepartureStatusAction(
  id: string,
  status: "OPEN" | "LIMITED" | "FULL" | "CANCELLED",
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const updated = await updateDeparture(id, { status });
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "DEPARTURE_STATUS_UPDATED",
      entityType: "Departure",
      entityId: updated.id,
      metadata: { status },
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}`);
    return { success: true, data: { id: updated.id } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to update departure",
    };
  }
}

export async function adminDeleteDepartureAction(
  id: string,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const deleted = await deleteDeparture(id);
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "DEPARTURE_DELETED",
      entityType: "Departure",
      entityId: deleted.id,
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}`);
    return { success: true, data: { id: deleted.id } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete departure",
    };
  }
}

const createAddonSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/),
  nameEn: z.string().trim().min(2),
  nameHe: z.string().trim().min(2),
  priceCents: z.coerce.number().int().positive(),
  pricingType: z.enum(["PER_PERSON", "PER_GROUP", "PER_DAY"]),
  category: z.enum(["TRANSPORT", "GEAR", "LODGING", "SERVICE"]),
  incompatibleWithSlug: z.string().optional(),
});

export async function adminCreateAddonAction(
  rawInput: z.infer<typeof createAddonSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const v = createAddonSchema.parse(rawInput);
    const created = await createAddon({
      ...v,
      incompatibleWithSlug: v.incompatibleWithSlug?.trim() || null,
      isActive: true,
    });
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "ADDON_CREATED",
      entityType: "TripAddon",
      entityId: created.slug,
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}/trip-builder`);
    return { success: true, data: { id: created.id } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create add-on",
    };
  }
}

export async function adminToggleAddonAction(
  id: string,
  isActive: boolean,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const updated = await updateAddon(id, { isActive });
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: isActive ? "ADDON_ENABLED" : "ADDON_DISABLED",
      entityType: "TripAddon",
      entityId: updated.slug,
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}/trip-builder`);
    return { success: true, data: { id: updated.id } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update add-on",
    };
  }
}

export async function adminDeleteAddonAction(
  id: string,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "catalog:write",
  );
  try {
    const deleted = await deleteAddon(id);
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "ADDON_DELETED",
      entityType: "TripAddon",
      entityId: deleted.slug,
    });
    updateTag("catalog");
    revalidatePath(`/${locale}/admin/catalog`);
    return { success: true, data: { id: deleted.id } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete add-on",
    };
  }
}

const createPricingRuleSchema = z.object({
  name: z.string().trim().min(2),
  ruleType: z.enum([
    "GROUP_DISCOUNT",
    "SEASONAL_SURCHARGE",
    "LOCAL_DISCOUNT",
    "PROMO_CODE",
  ]),
  calcMethod: z.enum(["PERCENTAGE", "FIXED_CENTS", "PER_PERSON_CENTS"]),
  value: z.coerce.number().int().positive(),
  code: z.string().optional(),
  minTravelers: z.coerce.number().int().positive().optional(),
  maxTravelers: z.coerce.number().int().positive().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  stackable: z.boolean().default(false),
});

export async function adminCreatePricingRuleAction(
  rawInput: z.infer<typeof createPricingRuleSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "pricing:write",
  );
  try {
    const v = createPricingRuleSchema.parse(rawInput);
    const created = await createPricingRule({
      name: v.name,
      ruleType: v.ruleType,
      calcMethod: v.calcMethod,
      value: v.value,
      code: v.code?.trim() || null,
      minTravelers: v.minTravelers ?? null,
      maxTravelers: v.maxTravelers ?? null,
      startDate: v.startDate ? new Date(v.startDate) : null,
      endDate: v.endDate ? new Date(v.endDate) : null,
      stackable: v.stackable,
      isActive: true,
    });

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "PRICING_RULE_CREATED",
      entityType: "PricingRule",
      entityId: created.id,
      metadata: { name: created.name, ruleType: created.ruleType },
    });

    updateTag("pricing-rules");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}/trip-builder`);
    return { success: true, data: { id: created.id } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to create pricing rule",
    };
  }
}

export async function adminTogglePricingRuleAction(
  id: string,
  isActive: boolean,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "pricing:write",
  );
  try {
    const updated = await updatePricingRule(id, { isActive });
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: isActive ? "PRICING_RULE_ENABLED" : "PRICING_RULE_DISABLED",
      entityType: "PricingRule",
      entityId: updated.id,
    });
    updateTag("pricing-rules");
    revalidatePath(`/${locale}/admin/catalog`);
    revalidatePath(`/${locale}/trip-builder`);
    return { success: true, data: { id: updated.id } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to update pricing rule",
    };
  }
}

export async function adminDeletePricingRuleAction(
  id: string,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ id: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/catalog`,
    "pricing:write",
  );
  try {
    const deleted = await deletePricingRule(id);
    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "PRICING_RULE_DELETED",
      entityType: "PricingRule",
      entityId: deleted.id,
    });
    updateTag("pricing-rules");
    revalidatePath(`/${locale}/admin/catalog`);
    return { success: true, data: { id: deleted.id } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to delete pricing rule",
    };
  }
}
