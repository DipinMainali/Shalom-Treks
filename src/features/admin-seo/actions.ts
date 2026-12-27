"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminRole } from "@/server/auth/admin-session";
import { recordAdminAudit } from "@/server/db/repositories/audit-repository";
import {
  deleteSeoRecord,
  upsertSeoRecord,
} from "@/server/db/repositories/seo-repository";
import {
  isValidCanonicalUrl,
  isValidImageOrPath,
  routeKeyToPublicPath,
  validateStructuredDataJson,
} from "@/features/admin-seo/seo-scoring";

export type SeoActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

const optionalUrlField = z
  .string()
  .trim()
  .max(500)
  .optional()
  .nullable()
  .transform((val) => (val && val.length > 0 ? val : null));

const upsertSeoSchema = z
  .object({
    routeKey: z
      .string()
      .trim()
      .min(2)
      .max(120)
      .regex(
        /^[a-z0-9:/_-]+$/,
        "Route key must use lowercase letters, numbers, colons, slashes, underscores, or hyphens.",
      ),
    entityType: z.enum(["STATIC_PAGE", "TRIP", "DESTINATION"]),
    entitySlug: z
      .string()
      .trim()
      .max(120)
      .optional()
      .nullable()
      .transform((val) => (val && val.length > 0 ? val : null)),
    metaTitleEn: z.string().trim().min(2).max(160),
    metaTitleHe: z.string().trim().min(2).max(160),
    metaDescriptionEn: z.string().trim().min(10).max(320),
    metaDescriptionHe: z.string().trim().min(10).max(320),
    ogTitleEn: z
      .string()
      .trim()
      .max(160)
      .optional()
      .nullable()
      .transform((val) => (val && val.length > 0 ? val : null)),
    ogTitleHe: z
      .string()
      .trim()
      .max(160)
      .optional()
      .nullable()
      .transform((val) => (val && val.length > 0 ? val : null)),
    ogDescriptionEn: z
      .string()
      .trim()
      .max(320)
      .optional()
      .nullable()
      .transform((val) => (val && val.length > 0 ? val : null)),
    ogDescriptionHe: z
      .string()
      .trim()
      .max(320)
      .optional()
      .nullable()
      .transform((val) => (val && val.length > 0 ? val : null)),
    ogImageUrl: optionalUrlField,
    canonicalUrl: optionalUrlField,
    keywords: z
      .string()
      .trim()
      .max(400)
      .optional()
      .nullable()
      .transform((val) => (val && val.length > 0 ? val : null)),
    robotsIndex: z.boolean().default(true),
    robotsFollow: z.boolean().default(true),
    structuredDataJson: z
      .string()
      .trim()
      .max(8000)
      .optional()
      .nullable()
      .transform((val) => (val && val.length > 0 ? val : null)),
  })
  .superRefine((data, ctx) => {
    if (data.ogImageUrl && !isValidImageOrPath(data.ogImageUrl)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ogImageUrl"],
        message: "OG image must be a valid https:// URL or relative /path.",
      });
    }
    if (data.canonicalUrl && !isValidCanonicalUrl(data.canonicalUrl)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["canonicalUrl"],
        message: "Canonical URL must be a valid https:// URL or relative /path.",
      });
    }
    if (data.structuredDataJson) {
      const check = validateStructuredDataJson(data.structuredDataJson);
      if (!check.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["structuredDataJson"],
          message: check.error || "Invalid JSON-LD syntax.",
        });
      }
    }
  });

const deleteSeoSchema = z.object({
  routeKey: z.string().trim().min(2).max(120),
});

export type UpsertSeoActionInput = z.input<typeof upsertSeoSchema>;

function revalidateSeoTargets(routeKey: string) {
  revalidatePath("/en");
  revalidatePath("/he");
  revalidatePath("/en/admin/seo");
  revalidatePath("/he/admin/seo");
  revalidatePath("/en/admin");
  revalidatePath("/he/admin");
  revalidatePath("/sitemap.xml");
  revalidatePath(routeKeyToPublicPath(routeKey, "en"));
  revalidatePath(routeKeyToPublicPath(routeKey, "he"));
}

export async function upsertSeoMetadataAction(
  rawInput: UpsertSeoActionInput,
  locale: "en" | "he" = "en",
): Promise<SeoActionResponse<{ id: string; routeKey: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/seo`,
    "seo:write",
  );

  try {
    const data = upsertSeoSchema.parse(rawInput);
    const saved = await upsertSeoRecord({
      ...data,
      updatedById: admin.id,
    });

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "SEO_METADATA_UPSERTED",
      entityType: "SeoMetadata",
      entityId: saved.routeKey,
      metadata: {
        entityType: saved.entityType,
        robotsIndex: saved.robotsIndex,
        robotsFollow: saved.robotsFollow,
      },
    });

    revalidateSeoTargets(saved.routeKey);
    return {
      success: true,
      data: { id: saved.id, routeKey: saved.routeKey },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to save SEO metadata.",
    };
  }
}

export async function deleteSeoMetadataAction(
  rawInput: { routeKey: string },
  locale: "en" | "he" = "en",
): Promise<SeoActionResponse<{ routeKey: string }>> {
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/seo`,
    "seo:write",
  );

  try {
    const { routeKey } = deleteSeoSchema.parse(rawInput);
    const deleted = await deleteSeoRecord(routeKey);

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "SEO_METADATA_DELETED",
      entityType: "SeoMetadata",
      entityId: deleted.routeKey,
    });

    revalidateSeoTargets(deleted.routeKey);
    return { success: true, data: { routeKey: deleted.routeKey } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to delete SEO metadata.",
    };
  }
}
