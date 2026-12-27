"use server";

import {
  acceptQuote,
  rejectQuote,
  requestQuoteChanges,
  createRevisedQuoteVersion,
} from "@/server/db/repositories/quote-repository";
import { recordAnalyticsEvent } from "@/server/db/repositories/analytics-repository";
import { recordAdminAudit } from "@/server/db/repositories/audit-repository";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { requireAdminRole } from "@/server/auth/admin-session";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getGuestQuoteToken } from "@/server/auth/guest-tokens";
import {
  acceptQuoteInRust,
  rejectQuoteInRust,
  requestQuoteChangesInRust,
} from "@/server/data/rust-public-adapter";
import { reviseAdminQuoteInRust } from "@/server/data/rust-admin-adapter";

export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

const acceptQuoteSchema = z.object({
  reference: z.string().min(1, "Quote reference is required"),
});

export async function acceptQuoteAction(
  reference: string,
  locale: "en" | "he" = "en",
  tokenOverride?: string,
): Promise<
  ActionResponse<{ reference: string; status: string; acceptedAt: string }>
> {
  try {
    const validated = acceptQuoteSchema.parse({ reference });
    if (isBackendApiEnabled()) {
      const token = tokenOverride ?? (await getGuestQuoteToken(validated.reference));
      if (!token) {
        return {
          success: false,
          error:
            locale === "he"
              ? "נדרש קישור מאומת להצעת המחיר כדי לאשר אותה."
              : "Missing quote verification token. Open the quote link from your portal or confirmation email.",
        };
      }
      const res = await acceptQuoteInRust(validated.reference, token);
      revalidatePath(`/${locale}/quotes/${validated.reference}`);
      revalidatePath(`/${locale}/admin/quotes`);
      return {
        success: true,
        data: {
          reference: validated.reference,
          status: res.status,
          acceptedAt: res.accepted_at ?? new Date().toISOString(),
        },
      };
    }

    const quote = await acceptQuote(validated.reference);

    await recordAnalyticsEvent({
      eventName: "QUOTE_ACCEPTED",
      locale,
      currency: quote.currency,
      valueCents: quote.netTotalCents,
      sessionId: `quote-${quote.reference}`,
    });

    revalidatePath(`/${locale}/quotes/${validated.reference}`);
    revalidatePath(`/${locale}/admin/quotes`);
    revalidatePath(`/${locale}/admin/reports`);

    return {
      success: true,
      data: {
        reference: quote.reference,
        status: quote.status,
        acceptedAt: quote.acceptedAt?.toISOString() || new Date().toISOString(),
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to accept quotation",
    };
  }
}

const rejectQuoteSchema = z.object({
  reference: z.string().min(1),
  reason: z.string().max(500).optional(),
});

export async function rejectQuoteAction(
  reference: string,
  reason: string | undefined,
  locale: "en" | "he" = "en",
  tokenOverride?: string,
): Promise<ActionResponse<{ reference: string; status: string }>> {
  try {
    const validated = rejectQuoteSchema.parse({ reference, reason });
    if (isBackendApiEnabled()) {
      const token = tokenOverride ?? (await getGuestQuoteToken(validated.reference));
      if (!token) {
        return {
          success: false,
          error:
            locale === "he"
              ? "נדרש קישור מאומת להצעת המחיר כדי לדחות אותה."
              : "Missing quote verification token.",
        };
      }
      const res = await rejectQuoteInRust(
        validated.reference,
        token,
        validated.reason,
      );
      revalidatePath(`/${locale}/quotes/${validated.reference}`);
      revalidatePath(`/${locale}/admin/quotes`);
      return {
        success: true,
        data: { reference: validated.reference, status: res.status },
      };
    }

    const quote = await rejectQuote(validated.reference, validated.reason);

    revalidatePath(`/${locale}/quotes/${validated.reference}`);
    revalidatePath(`/${locale}/admin/quotes`);

    return {
      success: true,
      data: { reference: quote.reference, status: quote.status },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to decline quotation",
    };
  }
}

const requestChangesSchema = z.object({
  reference: z.string().min(1),
  note: z.string().trim().min(3, "Please specify requested changes").max(1000),
});

export async function requestQuoteChangesAction(
  reference: string,
  note: string,
  locale: "en" | "he" = "en",
  tokenOverride?: string,
): Promise<ActionResponse<{ reference: string; status: string }>> {
  try {
    const validated = requestChangesSchema.parse({ reference, note });
    if (isBackendApiEnabled()) {
      const token = tokenOverride ?? (await getGuestQuoteToken(validated.reference));
      if (!token) {
        return {
          success: false,
          error:
            locale === "he"
              ? "נדרש קישור מאומת להצעת המחיר כדי לשלוח בקשת שינויים."
              : "Missing quote verification token.",
        };
      }
      const res = await requestQuoteChangesInRust(
        validated.reference,
        token,
        validated.note,
      );
      revalidatePath(`/${locale}/quotes/${validated.reference}`);
      revalidatePath(`/${locale}/admin/quotes`);
      return {
        success: true,
        data: { reference: validated.reference, status: res.status },
      };
    }

    const quote = await requestQuoteChanges(
      validated.reference,
      validated.note,
    );

    revalidatePath(`/${locale}/quotes/${validated.reference}`);
    revalidatePath(`/${locale}/admin/quotes`);

    return {
      success: true,
      data: { reference: quote.reference, status: quote.status },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to submit change request",
    };
  }
}

const staffReviseSchema = z.object({
  existingQuoteReference: z.string().min(1),
  customAdjustmentCents: z.coerce.number().int().default(0),
  notes: z.string().optional(),
  terms: z.string().optional(),
});

export async function staffReviseQuoteAction(
  rawInput: z.infer<typeof staffReviseSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ newReference: string; version: number }>> {
  const parsedLocale = z.enum(["en", "he"]).safeParse(locale);
  if (!parsedLocale.success) {
    return { success: false, error: "Invalid locale" };
  }

  const admin = await requireAdminRole(
    parsedLocale.data,
    `/${parsedLocale.data}/admin/quotes`,
    "quotes:write",
  );

  try {
    const validated = staffReviseSchema.parse(rawInput);
    if (isBackendApiEnabled()) {
      if (!admin.accessToken) {
        return { success: false, error: "Admin session token missing" };
      }
      const revised = await reviseAdminQuoteInRust(
        admin.accessToken,
        validated.existingQuoteReference,
        {
          custom_adjustment_cents: validated.customAdjustmentCents,
          notes: validated.notes,
          validity_days: 14,
        },
      );
      revalidatePath(`/${parsedLocale.data}/quotes/${revised.reference}`);
      revalidatePath(
        `/${parsedLocale.data}/quotes/${validated.existingQuoteReference}`,
      );
      revalidatePath(`/${parsedLocale.data}/admin/quotes`);
      return {
        success: true,
        data: { newReference: revised.reference, version: revised.version },
      };
    }

    const revisedQuote = await createRevisedQuoteVersion({
      existingQuoteReference: validated.existingQuoteReference,
      customAdjustmentCents: validated.customAdjustmentCents,
      notes: validated.notes,
      terms: validated.terms,
    });

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "QUOTE_REVISED",
      entityType: "Quote",
      entityId: revisedQuote.reference,
      metadata: {
        previousReference: validated.existingQuoteReference,
        version: revisedQuote.version,
        customAdjustmentCents: validated.customAdjustmentCents,
      },
    });

    revalidatePath(`/${parsedLocale.data}/quotes/${revisedQuote.reference}`);
    revalidatePath(`/${parsedLocale.data}/quotes/${validated.existingQuoteReference}`);
    revalidatePath(`/${parsedLocale.data}/admin/quotes`);

    return {
      success: true,
      data: {
        newReference: revisedQuote.reference,
        version: revisedQuote.version,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to revise quotation",
    };
  }
}
