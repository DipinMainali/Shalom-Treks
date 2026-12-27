"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import {
  createEnquiry,
  getEnquiryByReference,
  updateEnquiryStatus,
} from "@/server/db/repositories/enquiry-repository";
import { getTripBySlug } from "@/server/db/repositories/trip-repository";
import { getActivePricingRules } from "@/server/db/repositories/pricing-rule-repository";
import { createQuoteSnapshot } from "@/server/db/repositories/quote-repository";
import { recordAnalyticsEvent } from "@/server/db/repositories/analytics-repository";
import { recordAdminAudit } from "@/server/db/repositories/audit-repository";
import { calculateTripPrice } from "@/features/pricing/pricing-engine";
import { notificationService } from "@/server/integrations/notifications/notification-service";
import { whatsappService } from "@/server/integrations/whatsapp/whatsapp-service";
import { checkRateLimit } from "@/server/security/rate-limit";
import { requireAdminRole } from "@/server/auth/admin-session";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { submitEnquiryToRust } from "@/server/data/rust-public-adapter";
import {
  convertAdminEnquiryToQuoteInRust,
  patchAdminEnquiryInRust,
} from "@/server/data/rust-admin-adapter";

export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export const customEnquirySchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Valid email address is required"),
  customerPhone: z.string().min(7, "Phone number is required"),
  tripTitle: z.string().min(1, "Trip title or region is required"),
  tripSlug: z.string().optional(),
  travelersCount: z.coerce
    .number()
    .int()
    .min(1, "At least 1 traveler required")
    .max(50),
  preferredStartDate: z.string().optional(),
  flexibleDates: z.boolean().default(true),
  customDurationDays: z.coerce.number().int().min(1).max(60).optional(),
  message: z.string().max(2000).optional(),
});

export type CustomEnquiryInput = z.infer<typeof customEnquirySchema>;

export async function submitCustomEnquiryAction(
  rawInput: CustomEnquiryInput,
  locale: "en" | "he" = "en",
): Promise<
  ActionResponse<{ reference: string; customerName: string; tripTitle: string }>
> {
  try {
    const validated = customEnquirySchema.parse(rawInput);

    const rate = checkRateLimit({
      key: `enquiry:${validated.customerEmail.toLowerCase()}`,
      limit: 6,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return {
        success: false,
        error: `Too many enquiry submissions. Please retry in ${rate.retryAfterSeconds}s.`,
      };
    }

    const preferredStartDate = validated.preferredStartDate
      ? new Date(validated.preferredStartDate)
      : undefined;

    if (isBackendApiEnabled()) {
      const created = await submitEnquiryToRust({
        customer_name: validated.customerName,
        customer_email: validated.customerEmail,
        customer_phone: validated.customerPhone,
        trip_slug: validated.tripSlug,
        travelers_count: validated.travelersCount,
        travel_mode: "PRIVATE",
        message: validated.message,
        locale,
        whatsapp_consent: true,
        email_consent: true,
      });
      return {
        success: true,
        data: {
          reference: created.enquiry_reference,
          customerName: validated.customerName,
          tripTitle: validated.tripTitle,
        },
      };
    }

    const enquiry = await createEnquiry({
      customerName: validated.customerName,
      customerEmail: validated.customerEmail,
      customerPhone: validated.customerPhone,
      tripSlug: validated.tripSlug,
      tripTitle: validated.tripTitle,
      travelersCount: validated.travelersCount,
      preferredStartDate:
        preferredStartDate && !Number.isNaN(preferredStartDate.getTime())
          ? preferredStartDate
          : undefined,
      flexibleDates: validated.flexibleDates,
      customDurationDays: validated.customDurationDays,
      message: validated.message,
      source: "CUSTOM_FORM",
    });

    await Promise.allSettled([
      notificationService.sendEmail({
        to: validated.customerEmail,
        subject: `Shalom Treks Enquiry Received: ${enquiry.reference}`,
        text: `Shalom ${validated.customerName}, your enquiry for ${validated.tripTitle} has been received.`,
        metadata: { enquiryReference: enquiry.reference },
      }),
      whatsappService.sendTemplateNotification({
        to: validated.customerPhone,
        trigger: "ENQUIRY_ACK",
        recipientName: validated.customerName,
        templateName: "enquiry_received_v1",
        parameters: {
          enquiryRef: enquiry.reference,
          tripTitle: validated.tripTitle,
        },
        idempotencyKey: `wa_enq_${enquiry.reference}`,
      }),
      recordAnalyticsEvent({
        eventName: "ENQUIRY_SUBMITTED",
        tripSlug: validated.tripSlug,
        locale,
        sessionId: `enq-${enquiry.reference}`,
      }),
    ]);

    revalidatePath(`/${locale}/admin/enquiries`);
    revalidatePath(`/${locale}/admin/messages`);
    revalidatePath(`/${locale}/admin/reports`);

    return {
      success: true,
      data: {
        reference: enquiry.reference,
        customerName: validated.customerName,
        tripTitle: validated.tripTitle,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to submit enquiry",
    };
  }
}

const updateEnquiryStatusSchema = z.object({
  reference: z.string().min(1),
  status: z.enum(["PENDING", "REVIEWING", "QUOTED", "CLOSED"]),
});

export async function staffUpdateEnquiryStatusAction(
  rawInput: z.infer<typeof updateEnquiryStatusSchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ reference: string; status: string }>> {
  const parsedLocale = z.enum(["en", "he"]).safeParse(locale);
  if (!parsedLocale.success) {
    return { success: false, error: "Invalid locale" };
  }

  const admin = await requireAdminRole(
    parsedLocale.data,
    `/${parsedLocale.data}/admin/enquiries`,
    "enquiries:write",
  );

  try {
    const validated = updateEnquiryStatusSchema.parse(rawInput);
    if (isBackendApiEnabled()) {
      if (!admin.accessToken) {
        return { success: false, error: "Admin session token missing" };
      }
      const updated = await patchAdminEnquiryInRust(
        admin.accessToken,
        validated.reference,
        { status: validated.status },
      );
      revalidatePath(`/${parsedLocale.data}/admin/enquiries`);
      return {
        success: true,
        data: { reference: validated.reference, status: updated.status },
      };
    }

    const updated = await updateEnquiryStatus(
      validated.reference,
      validated.status,
    );

    await recordAdminAudit({
      actorUserId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "ENQUIRY_STATUS_UPDATED",
      entityType: "Enquiry",
      entityId: updated.reference,
      metadata: { status: updated.status },
    });

    revalidatePath(`/${parsedLocale.data}/admin/enquiries`);
    return {
      success: true,
      data: { reference: updated.reference, status: updated.status },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to update enquiry status",
    };
  }
}

const issueQuoteFromEnquirySchema = z.object({
  enquiryReference: z.string().min(1),
  basePriceCents: z.coerce.number().int().positive("Price must be positive"),
  durationDays: z.coerce.number().int().min(1).max(60),
  customAdjustmentCents: z.coerce.number().int().default(0),
  notes: z.string().max(1000).optional(),
  terms: z.string().max(1500).optional(),
});

export async function staffCreateQuoteFromEnquiryAction(
  rawInput: z.infer<typeof issueQuoteFromEnquirySchema>,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<{ quoteReference: string }>> {
  const parsedLocale = z.enum(["en", "he"]).safeParse(locale);
  if (!parsedLocale.success) {
    return { success: false, error: "Invalid locale" };
  }

  const admin = await requireAdminRole(
    parsedLocale.data,
    `/${parsedLocale.data}/admin/enquiries`,
    "quotes:write",
  );

  try {
    const validated = issueQuoteFromEnquirySchema.parse(rawInput);
    if (isBackendApiEnabled()) {
      if (!admin.accessToken) {
        return { success: false, error: "Admin session token missing" };
      }
      const enquiry = await getEnquiryByReference(validated.enquiryReference);
      if (!enquiry) {
        return { success: false, error: "Enquiry not found" };
      }
      const created = await convertAdminEnquiryToQuoteInRust(
        admin.accessToken,
        validated.enquiryReference,
        {
          trip_slug: enquiry.trip?.slug || undefined,
          travelers_count: enquiry.travelersCount,
          notes: validated.notes || enquiry.message || undefined,
        },
      );
      revalidatePath(`/${parsedLocale.data}/admin/enquiries`);
      revalidatePath(`/${parsedLocale.data}/admin/quotes`);
      return {
        success: true,
        data: { quoteReference: created.quote_reference },
      };
    }

    const enquiry = await getEnquiryByReference(validated.enquiryReference);
    if (!enquiry) {
      return { success: false, error: "Enquiry not found" };
    }

    const [trip, configuredRules] = await Promise.all([
      enquiry.trip?.slug ? getTripBySlug(enquiry.trip.slug, true) : Promise.resolve(null),
      getActivePricingRules(),
    ]);

    const calculation = calculateTripPrice({
      tripId: trip?.id,
      tripTitle: enquiry.tripTitle,
      basePriceCents: validated.basePriceCents,
      durationDays: validated.durationDays,
      travelersCount: enquiry.travelersCount,
      currency: "USD",
      departureStartDate: enquiry.preferredStartDate,
      configuredRules,
    });

    const quote = await createQuoteSnapshot({
      customerName: enquiry.customer.name,
      customerEmail: enquiry.customer.email,
      customerPhone: enquiry.customer.phone,
      customerCountry: enquiry.customer.country ?? "Israel",
      tripSlug: trip?.slug,
      tripTitle: enquiry.tripTitle,
      enquiryId: enquiry.id,
      calculation,
      customAdjustmentCents: validated.customAdjustmentCents,
      notes: validated.notes || enquiry.message || undefined,
      terms: validated.terms,
    });

    await Promise.allSettled([
      notificationService.sendEmail({
        to: enquiry.customer.email,
        subject: `Shalom Treks Formal Quotation: ${quote.reference}`,
        text: `Shalom ${enquiry.customer.name}, our Kathmandu team has prepared quotation ${quote.reference} for ${enquiry.tripTitle}.`,
        metadata: { quoteReference: quote.reference },
      }),
      whatsappService.sendTemplateNotification({
        to: enquiry.customer.phone,
        trigger: "QUOTE_ISSUED",
        recipientName: enquiry.customer.name,
        templateName: "quote_ready_v1",
        parameters: {
          quoteRef: quote.reference,
          tripTitle: enquiry.tripTitle,
        },
        idempotencyKey: `wa_quote_${quote.reference}`,
      }),
      recordAdminAudit({
        actorUserId: admin.id,
        actorEmail: admin.email,
        actorRole: admin.role,
        action: "QUOTE_ISSUED_FROM_ENQUIRY",
        entityType: "Quote",
        entityId: quote.reference,
        metadata: {
          enquiryReference: enquiry.reference,
          netTotalCents: quote.netTotalCents,
        },
      }),
    ]);

    revalidatePath(`/${parsedLocale.data}/admin/enquiries`);
    revalidatePath(`/${parsedLocale.data}/admin/quotes`);
    revalidatePath(`/${parsedLocale.data}/admin/messages`);

    return { success: true, data: { quoteReference: quote.reference } };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to issue quotation from enquiry",
    };
  }
}
