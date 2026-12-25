"use server";

import { revalidatePath } from "next/cache";
import {
  tripCustomizationSchema,
  TripCustomizationInput,
  quoteRequestSchema,
  QuoteRequestInput,
  StoredQuoteSummary,
  QuoteSnapshot,
} from "./schemas/trip-builder.schema";
import {
  getTripBySlug,
  getAllAddons,
} from "@/server/db/repositories/trip-repository";
import { getDepartureById } from "@/server/db/repositories/departure-repository";
import { getActivePricingRules } from "@/server/db/repositories/pricing-rule-repository";
import { createEnquiry } from "@/server/db/repositories/enquiry-repository";
import { createQuoteSnapshot } from "@/server/db/repositories/quote-repository";
import { recordAnalyticsEvent } from "@/server/db/repositories/analytics-repository";
import {
  calculateTripPrice,
  PriceCalculationResult,
  PricingAddonInput,
} from "@/features/pricing/pricing-engine";
import { AUTHORITATIVE_CURRENCY } from "@/lib/money/currency";
import { notificationService } from "@/server/integrations/notifications/notification-service";
import { whatsappService } from "@/server/integrations/whatsapp/whatsapp-service";
import { checkRateLimit } from "@/server/security/rate-limit";

export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * Server action to calculate authoritative trip price.
 * Validates with Zod and queries authoritative database prices & active rules.
 */
export async function calculateAuthoritativePriceAction(
  rawInput: TripCustomizationInput,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<PriceCalculationResult>> {
  try {
    const validated = tripCustomizationSchema.parse(rawInput);
    const [trip, allAddons, configuredRules, departure] = await Promise.all([
      getTripBySlug(validated.tripSlug),
      getAllAddons(),
      getActivePricingRules(),
      validated.departureId
        ? getDepartureById(validated.departureId)
        : Promise.resolve(null),
    ]);

    if (!trip) {
      return { success: false, error: "Trip not found" };
    }

    if (departure && departure.tripId !== trip.id) {
      return {
        success: false,
        error: "Selected departure does not belong to this trip",
      };
    }

    const basePriceCents =
      departure?.priceOverrideCents ?? trip.basePriceCents;
    const departureStartDate =
      departure?.startDate ?? (validated.preferredStartDate || undefined);

    const selectedAddons: PricingAddonInput[] = allAddons
      .filter((addon) => validated.selectedAddonSlugs.includes(addon.slug))
      .map((addon) => ({
        slug: addon.slug,
        name: locale === "he" ? addon.nameHe : addon.nameEn,
        priceCents: addon.priceCents,
        pricingType: addon.pricingType as
          | "PER_PERSON"
          | "PER_GROUP"
          | "PER_DAY",
        category: addon.category,
        incompatibleWithSlug: addon.incompatibleWithSlug,
      }));

    const result = calculateTripPrice({
      tripId: trip.id,
      tripTitle: locale === "he" ? trip.titleHe : trip.titleEn,
      basePriceCents,
      durationDays: trip.durationDays,
      travelersCount: validated.travelersCount,
      extraDays: validated.extraDays,
      selectedAddons,
      currency: AUTHORITATIVE_CURRENCY,
      departureStartDate,
      isLocalTraveler: validated.isLocalTraveler,
      promoCode: validated.promoCode,
      configuredRules,
    });

    return { success: true, data: result };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to calculate authoritative price",
    };
  }
}

export type { StoredQuoteSummary, QuoteSnapshot };

/**
 * Server action to submit an official quote request.
 * Recalculates authoritatively from DB prices/rules, links an Enquiry,
 * persists a locked USD Quote snapshot, records analytics, and dispatches alerts.
 */
export async function submitQuoteRequestAction(
  rawInput: QuoteRequestInput,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<StoredQuoteSummary>> {
  try {
    const validated = quoteRequestSchema.parse(rawInput);

    const rate = checkRateLimit({
      key: `quote:${validated.customerEmail.toLowerCase()}`,
      limit: 8,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return {
        success: false,
        error: `Too many quote requests. Please try again in ${rate.retryAfterSeconds}s.`,
      };
    }

    const [trip, allAddons, configuredRules, departure] = await Promise.all([
      getTripBySlug(validated.tripSlug),
      getAllAddons(),
      getActivePricingRules(),
      validated.departureId
        ? getDepartureById(validated.departureId)
        : Promise.resolve(null),
    ]);

    if (!trip) {
      return { success: false, error: "Trip not found" };
    }

    if (departure) {
      if (departure.tripId !== trip.id || departure.status === "CANCELLED") {
        return {
          success: false,
          error: "Selected departure is no longer available",
        };
      }
      const remaining = departure.maxCapacity - departure.bookedSeats;
      if (validated.travelersCount > remaining) {
        return {
          success: false,
          error: `Selected departure only has ${Math.max(0, remaining)} seats remaining`,
        };
      }
    }

    const basePriceCents =
      departure?.priceOverrideCents ?? trip.basePriceCents;
    const departureStartDate =
      departure?.startDate ?? (validated.preferredStartDate || undefined);
    const localizedTitle = locale === "he" ? trip.titleHe : trip.titleEn;

    const selectedAddons: PricingAddonInput[] = allAddons
      .filter((addon) => validated.selectedAddonSlugs.includes(addon.slug))
      .map((addon) => ({
        slug: addon.slug,
        name: locale === "he" ? addon.nameHe : addon.nameEn,
        priceCents: addon.priceCents,
        pricingType: addon.pricingType as
          | "PER_PERSON"
          | "PER_GROUP"
          | "PER_DAY",
        category: addon.category,
        incompatibleWithSlug: addon.incompatibleWithSlug,
      }));

    const calculation = calculateTripPrice({
      tripId: trip.id,
      tripTitle: localizedTitle,
      basePriceCents,
      durationDays: trip.durationDays,
      travelersCount: validated.travelersCount,
      extraDays: validated.extraDays,
      selectedAddons,
      currency: AUTHORITATIVE_CURRENCY,
      departureStartDate,
      isLocalTraveler: validated.isLocalTraveler,
      promoCode: validated.promoCode,
      configuredRules,
    });

    const parsedStartDate = departure?.startDate
      ? departure.startDate
      : validated.preferredStartDate
        ? new Date(validated.preferredStartDate)
        : undefined;

    // Create linked Enquiry first so staff sees full customization history
    const enquiry = await createEnquiry({
      customerName: validated.customerName,
      customerEmail: validated.customerEmail,
      customerPhone: validated.customerPhone,
      tripSlug: trip.slug,
      tripTitle: localizedTitle,
      travelersCount: validated.travelersCount,
      preferredStartDate:
        parsedStartDate && !Number.isNaN(parsedStartDate.getTime())
          ? parsedStartDate
          : undefined,
      flexibleDates: !departure,
      customDurationDays: calculation.durationDays,
      selectedAddonSlugs: validated.selectedAddonSlugs,
      message: validated.notes,
      source: "TRIP_BUILDER",
    });

    // Persist authoritative Quote snapshot linked to Enquiry
    const savedQuote = await createQuoteSnapshot({
      customerName: validated.customerName,
      customerEmail: validated.customerEmail,
      customerPhone: validated.customerPhone,
      tripSlug: trip.slug,
      tripTitle: localizedTitle,
      enquiryId: enquiry.id,
      departureId: departure?.id,
      calculation,
      notes: validated.notes,
    });

    await Promise.allSettled([
      notificationService.sendEmail({
        to: validated.customerEmail,
        subject: `Shalom Treks Quotation: ${savedQuote.reference} (${trip.titleEn})`,
        text: `Shalom ${validated.customerName}, your quotation snapshot ${savedQuote.reference} has been recorded.`,
        metadata: { quoteReference: savedQuote.reference, tripSlug: trip.slug },
      }),
      whatsappService.sendTemplateNotification({
        to: validated.customerPhone,
        trigger: "QUOTE_ISSUED",
        recipientName: validated.customerName,
        templateName: "quote_ready_v1",
        parameters: {
          quoteRef: savedQuote.reference,
          tripTitle: localizedTitle,
        },
        idempotencyKey: `wa_quote_${savedQuote.reference}`,
      }),
      recordAnalyticsEvent({
        eventName: "QUOTE_REQUESTED",
        tripSlug: trip.slug,
        locale,
        currency: calculation.currency,
        valueCents: calculation.netTotal.amountCents,
        sessionId: `quote-${savedQuote.reference}`,
      }),
    ]);

    revalidatePath(`/${locale}/admin/enquiries`);
    revalidatePath(`/${locale}/admin/quotes`);
    revalidatePath(`/${locale}/admin/messages`);
    revalidatePath(`/${locale}/admin/reports`);

    const summary: StoredQuoteSummary = {
      quoteReference: savedQuote.reference,
      tripSlug: trip.slug,
      tripTitle: savedQuote.tripTitle,
      customerName: validated.customerName,
      customerEmail: validated.customerEmail,
      customerPhone: validated.customerPhone,
      preferredStartDate: validated.preferredStartDate,
      notes: validated.notes,
      calculation,
      createdAt: savedQuote.createdAt.toISOString(),
      validUntil: savedQuote.validUntil.toISOString(),
    };

    return { success: true, data: summary };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to process quote request",
    };
  }
}
