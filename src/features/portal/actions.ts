"use server";

import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { checkRateLimit } from "@/server/security/rate-limit";
import {
  lookupPortalRecordByReferenceAndEmail,
  type PortalLookupSummary,
} from "@/server/db/repositories/portal-repository";
import {
  portalLookupSchema,
  type PortalLookupInput,
} from "@/features/portal/schemas/portal.schema";

export type PortalLookupActionResult = {
  success: boolean;
  data?: PortalLookupSummary & { localizedTargetPath: string };
  error?: string;
};

const PORTAL_WINDOW_MS = 15 * 60 * 1000;
const PORTAL_RATE_LIMIT = 10;

/**
 * PROPOSED (BRD §3.3, §4):
 * Verified reference + email lookup action with Zod normalization and dual-key rate limiting.
 * Returns identical non-enumerating errors whether the reference is missing or email mismatches.
 */
export async function lookupPortalAction(
  rawInput: PortalLookupInput,
  localeInput: string = "en",
): Promise<PortalLookupActionResult> {
  const locale: Locale = isLocale(localeInput) ? localeInput : "en";
  const messages = getMessages(locale);

  const parsed = portalLookupSchema.safeParse(rawInput);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    return {
      success: false,
      error: firstIssue || messages.portalNotFoundError,
    };
  }

  const { reference, email } = parsed.data;

  const emailLimit = checkRateLimit({
    key: `portal-lookup:email:${email}`,
    limit: PORTAL_RATE_LIMIT,
    windowMs: PORTAL_WINDOW_MS,
  });

  const refLimit = checkRateLimit({
    key: `portal-lookup:ref:${reference}`,
    limit: PORTAL_RATE_LIMIT,
    windowMs: PORTAL_WINDOW_MS,
  });

  if (!emailLimit.allowed || !refLimit.allowed) {
    return {
      success: false,
      error: messages.portalRateLimitError,
    };
  }

  try {
    const summary = await lookupPortalRecordByReferenceAndEmail(
      reference,
      email,
    );

    if (!summary) {
      return {
        success: false,
        error: messages.portalNotFoundError,
      };
    }

    return {
      success: true,
      data: {
        ...summary,
        localizedTargetPath: `/${locale}${summary.targetPath}`,
      },
    };
  } catch {
    return {
      success: false,
      error: messages.portalNotFoundError,
    };
  }
}
