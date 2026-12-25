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
): Promise<
  ActionResponse<{ reference: string; status: string; acceptedAt: string }>
> {
  try {
    const validated = acceptQuoteSchema.parse({ reference });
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
): Promise<ActionResponse<{ reference: string; status: string }>> {
  try {
    const validated = rejectQuoteSchema.parse({ reference, reason });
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
): Promise<ActionResponse<{ reference: string; status: string }>> {
  try {
    const validated = requestChangesSchema.parse({ reference, note });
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
