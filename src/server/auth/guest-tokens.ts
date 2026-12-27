import "server-only";
import { cookies } from "next/headers";

/**
 * Edge-safe HttpOnly cookie store for guest quotation (`X-Quote-Token`) and
 * booking (`X-Booking-Token`) capability tokens issued by the REST backend.
 * Zero Prisma, zero native Node addons.
 */

const GUEST_TOKEN_MAX_AGE_SECONDS = 14 * 24 * 60 * 60; // 14 days
const QUOTE_COOKIE_PREFIX = "st_qt_";
const BOOKING_COOKIE_PREFIX = "st_bt_";
const PORTAL_COOKIE_NAME = "st_portal_token";

function safeRef(reference: string): string {
  return reference.trim().toUpperCase().replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 48);
}

function guestCookieOptions(maxAge = GUEST_TOKEN_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export async function setGuestQuoteToken(
  reference: string,
  token: string,
): Promise<void> {
  if (!reference || !token) return;
  try {
    const store = await cookies();
    store.set(`${QUOTE_COOKIE_PREFIX}${safeRef(reference)}`, token, guestCookieOptions());
  } catch {
    // No-op outside a Next.js request context (e.g., unit tests).
  }
}

export async function getGuestQuoteToken(
  reference: string,
): Promise<string | undefined> {
  if (!reference) return undefined;
  try {
    const store = await cookies();
    return store.get(`${QUOTE_COOKIE_PREFIX}${safeRef(reference)}`)?.value;
  } catch {
    return undefined;
  }
}

export async function setGuestBookingToken(
  reference: string,
  token: string,
): Promise<void> {
  if (!reference || !token) return;
  try {
    const store = await cookies();
    store.set(`${BOOKING_COOKIE_PREFIX}${safeRef(reference)}`, token, guestCookieOptions());
  } catch {
    // No-op outside a Next.js request context.
  }
}

export async function getGuestBookingToken(
  reference: string,
): Promise<string | undefined> {
  if (!reference) return undefined;
  try {
    const store = await cookies();
    return store.get(`${BOOKING_COOKIE_PREFIX}${safeRef(reference)}`)?.value;
  } catch {
    return undefined;
  }
}

export async function setGuestPortalToken(token: string): Promise<void> {
  if (!token) return;
  try {
    const store = await cookies();
    store.set(PORTAL_COOKIE_NAME, token, guestCookieOptions(30 * 60));
  } catch {
    // No-op outside a Next.js request context.
  }
}

export async function getGuestPortalToken(): Promise<string | undefined> {
  try {
    const store = await cookies();
    return store.get(PORTAL_COOKIE_NAME)?.value;
  } catch {
    return undefined;
  }
}
