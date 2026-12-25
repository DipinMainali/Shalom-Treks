import { z } from "zod";

/**
 * PROPOSED (BRD §3.3, §4):
 * Traveler portal lookup validation schema.
 * Normalizes reference (trimmed uppercase) and email (trimmed lowercase).
 */
export const portalLookupSchema = z.object({
  reference: z
    .string()
    .trim()
    .min(3, "Please enter a valid quote or booking reference")
    .max(64, "Reference code is too long")
    .transform((val) => val.toUpperCase())
    .refine(
      (val) => /^[A-Z0-9-]+$/.test(val),
      "Reference code may only contain letters, numbers, and hyphens",
    ),
  email: z
    .string()
    .trim()
    .min(3, "Please enter your email address")
    .max(254, "Email address is too long")
    .email("Please enter a valid email address")
    .transform((val) => val.toLowerCase()),
});

export type PortalLookupInput = z.input<typeof portalLookupSchema>;
export type NormalizedPortalLookupInput = z.output<typeof portalLookupSchema>;
