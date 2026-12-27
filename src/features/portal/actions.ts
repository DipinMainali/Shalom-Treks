"use server";

import { z } from "zod";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { checkRateLimit } from "@/server/security/rate-limit";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import {
  setGuestBookingToken,
  setGuestPortalToken,
  setGuestQuoteToken,
} from "@/server/auth/guest-tokens";
import {
  lookupPortalInRust,
  verifyPortalOtpInRust,
} from "@/server/data/rust-public-adapter";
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
  otpRequired?: boolean;
  reference?: string;
  data?: PortalLookupSummary & { localizedTargetPath: string };
  error?: string;
};

const PORTAL_WINDOW_MS = 15 * 60 * 1000;
const PORTAL_RATE_LIMIT = 10;

/**
 * PROPOSED (BRD §3.3, §4):
 * Verified reference + email lookup action with Zod normalization and dual-key rate limiting.
 * Supports both direct summary mode (200) and OTP verification mode (202) on the REST backend.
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
    if (isBackendApiEnabled()) {
      const remote = await lookupPortalInRust(reference, email);
      if (!remote) {
        return {
          success: false,
          error: messages.portalNotFoundError,
        };
      }
      if (remote.mode === "OTP_REQUIRED") {
        return {
          success: true,
          otpRequired: true,
          reference,
        };
      }
      if (remote.token) {
        if (remote.summary.kind === "BOOKING") {
          await setGuestBookingToken(remote.summary.reference, remote.token);
        } else {
          await setGuestQuoteToken(remote.summary.reference, remote.token);
        }
      }
      return {
        success: true,
        data: {
          ...remote.summary,
          localizedTargetPath: `/${locale}${remote.summary.targetPath}`,
        },
      };
    }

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

const portalOtpSchema = z.object({
  reference: z.string().trim().toUpperCase().min(3).max(64),
  otpCode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit verification code"),
});

export async function verifyPortalOtpAction(
  reference: string,
  otpCode: string,
  localeInput: string = "en",
): Promise<PortalLookupActionResult> {
  const locale: Locale = isLocale(localeInput) ? localeInput : "en";
  const messages = getMessages(locale);

  const parsed = portalOtpSchema.safeParse({ reference, otpCode });
  if (!parsed.success) {
    return {
      success: false,
      otpRequired: true,
      reference,
      error: parsed.error.issues[0]?.message || messages.portalNotFoundError,
    };
  }

  if (!isBackendApiEnabled()) {
    return {
      success: false,
      error:
        locale === "he"
          ? "אימות OTP זמין רק מול שרת ה-API."
          : "OTP verification requires the remote backend API.",
    };
  }

  try {
    const res = await verifyPortalOtpInRust(
      parsed.data.reference,
      parsed.data.otpCode,
    );
    if (res.portalToken) {
      await setGuestPortalToken(res.portalToken);
    }
    if (!res.summary) {
      return {
        success: true,
        reference: parsed.data.reference,
      };
    }
    return {
      success: true,
      data: {
        ...res.summary,
        localizedTargetPath: `/${locale}${res.summary.targetPath}`,
      },
    };
  } catch (error) {
    return {
      success: false,
      otpRequired: true,
      reference: parsed.data.reference,
      error:
        error instanceof Error
          ? error.message
          : messages.portalNotFoundError,
    };
  }
}
