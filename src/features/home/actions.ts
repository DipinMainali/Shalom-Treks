"use server";

import { z } from "zod";
import { upsertNewsletterSubscription } from "@/server/db/repositories/newsletter-repository";
import { checkRateLimit } from "@/server/security/rate-limit";

const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Invalid email address")),
  locale: z.enum(["en", "he"]).default("en"),
});

export async function subscribeNewsletterAction(
  email: string,
  locale: "en" | "he" = "en",
): Promise<{ success: boolean; error?: string }> {
  try {
    const validated = newsletterSchema.parse({ email, locale });
    const rate = checkRateLimit({
      key: `newsletter:${validated.email}`,
      limit: 5,
      windowMs: 10 * 60 * 1000,
    });

    if (!rate.allowed) {
      return {
        success: false,
        error: `Please wait ${rate.retryAfterSeconds}s before trying again.`,
      };
    }

    await upsertNewsletterSubscription({
      email: validated.email,
      locale: validated.locale,
    });

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to save newsletter subscription",
    };
  }
}
