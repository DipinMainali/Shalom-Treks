"use server";

import { z } from "zod";
import { recordAnalyticsEvent } from "@/server/db/repositories/analytics-repository";

export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

const trackEventSchema = z.object({
  eventName: z.enum([
    "PAGE_VIEW",
    "TRIP_VIEW",
    "BUILDER_STEP",
    "ENQUIRY_SUBMITTED",
    "QUOTE_REQUESTED",
    "QUOTE_ACCEPTED",
    "BOOKING_CONFIRMED",
  ]),
  tripSlug: z.string().optional(),
  locale: z.enum(["en", "he"]).default("en"),
  currency: z.enum(["USD", "ILS", "NPR"]).default("USD"),
  valueCents: z.number().int().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  sessionId: z.string().min(1).default("anon-session"),
});

export type TrackEventInput = z.infer<typeof trackEventSchema>;

export async function trackEventAction(
  rawInput: TrackEventInput,
): Promise<ActionResponse<{ recorded: boolean; eventId: string }>> {
  try {
    const validated = trackEventSchema.parse(rawInput);
    const event = await recordAnalyticsEvent(validated);

    return {
      success: true,
      data: {
        recorded: true,
        eventId: event.id,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to record event",
    };
  }
}
