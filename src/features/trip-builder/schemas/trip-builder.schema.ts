import { z } from "zod";
import { PriceCalculationResult } from "@/features/pricing/pricing-engine";

export const tripCustomizationSchema = z.object({
  tripSlug: z.string().min(1, "Trip slug is required"),
  travelersCount: z.coerce
    .number()
    .int()
    .min(1, "At least 1 traveler required")
    .max(50, "Maximum group size is 50"),
  extraDays: z.coerce.number().int().min(-5).max(10).default(0),
  selectedAddonSlugs: z.array(z.string()).default([]),
  currency: z.enum(["USD", "ILS", "NPR"]).default("USD"),
  departureId: z.string().optional(),
  preferredStartDate: z.string().optional(),
  promoCode: z.string().max(40).optional(),
  isLocalTraveler: z.boolean().optional().default(false),
});

export type TripCustomizationInput = z.infer<typeof tripCustomizationSchema>;

export const quoteRequestSchema = tripCustomizationSchema.extend({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Valid email address is required"),
  customerPhone: z.string().min(7, "Phone number is required"),
  notes: z.string().max(1000).optional(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

export interface StoredQuoteSummary {
  quoteReference: string;
  tripSlug: string;
  tripTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  preferredStartDate?: string;
  notes?: string;
  calculation: PriceCalculationResult;
  createdAt: string;
  validUntil: string;
}

export type QuoteSnapshot = StoredQuoteSummary;
