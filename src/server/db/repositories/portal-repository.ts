import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { lookupPortalInRust } from "@/server/data/rust-public-adapter";
import type { PortalLookupSummary } from "@/features/portal/types";

export type { PortalLookupSummary };

export function normalizePortalLookupInput(
  reference: string,
  email: string,
): { reference: string; email: string } {
  return {
    reference: reference.trim().toUpperCase(),
    email: email.trim().toLowerCase(),
  };
}

async function findMatchingBooking(
  normalizedRef: string,
  normalizedEmail: string,
): Promise<PortalLookupSummary | null> {
  const booking = await prisma.booking.findUnique({
    where: { reference: normalizedRef },
    select: {
      reference: true,
      status: true,
      tripTitle: true,
      currency: true,
      travelersCount: true,
      departureDate: true,
      totalAmountCents: true,
      depositAmountCents: true,
      paidAmountCents: true,
      balanceDueCents: true,
      customer: {
        select: {
          email: true,
        },
      },
      trip: {
        select: {
          titleEn: true,
          titleHe: true,
          durationDays: true,
        },
      },
      quote: {
        select: {
          durationDays: true,
        },
      },
    },
  });

  if (!booking) {
    return null;
  }

  if (booking.customer.email.trim().toLowerCase() !== normalizedEmail) {
    return null;
  }

  return {
    kind: "BOOKING",
    reference: booking.reference,
    status: booking.status,
    tripTitleEn: booking.trip?.titleEn ?? booking.tripTitle,
    tripTitleHe: booking.trip?.titleHe ?? booking.tripTitle,
    travelersCount: booking.travelersCount,
    durationDays: booking.quote?.durationDays ?? booking.trip?.durationDays ?? null,
    departureDate: booking.departureDate.toISOString(),
    currency: booking.currency,
    totalAmountCents: booking.totalAmountCents,
    depositAmountCents: booking.depositAmountCents,
    paidAmountCents: booking.paidAmountCents,
    balanceDueCents: booking.balanceDueCents,
    validUntil: null,
    targetPath: `/booking/${booking.reference}`,
  };
}

async function findMatchingQuote(
  normalizedRef: string,
  normalizedEmail: string,
): Promise<PortalLookupSummary | null> {
  const quote = await prisma.quote.findUnique({
    where: { reference: normalizedRef },
    select: {
      reference: true,
      status: true,
      tripTitle: true,
      currency: true,
      travelersCount: true,
      durationDays: true,
      netTotalCents: true,
      validUntil: true,
      departureId: true,
      customer: {
        select: {
          email: true,
        },
      },
      trip: {
        select: {
          titleEn: true,
          titleHe: true,
          depositPercent: true,
        },
      },
    },
  });

  if (!quote) {
    return null;
  }

  if (quote.customer.email.trim().toLowerCase() !== normalizedEmail) {
    return null;
  }

  let departureDate: string | null = null;
  if (quote.departureId) {
    const departure = await prisma.departure.findUnique({
      where: { id: quote.departureId },
      select: { startDate: true },
    });
    if (departure) {
      departureDate = departure.startDate.toISOString();
    }
  }

  const depositPercent = quote.trip?.depositPercent ?? 20;
  const depositAmountCents = Math.round(
    (quote.netTotalCents * depositPercent) / 100,
  );

  return {
    kind: "QUOTE",
    reference: quote.reference,
    status: quote.status,
    tripTitleEn: quote.trip?.titleEn ?? quote.tripTitle,
    tripTitleHe: quote.trip?.titleHe ?? quote.tripTitle,
    travelersCount: quote.travelersCount,
    durationDays: quote.durationDays,
    departureDate,
    currency: quote.currency,
    totalAmountCents: quote.netTotalCents,
    depositAmountCents,
    paidAmountCents: null,
    balanceDueCents: quote.netTotalCents,
    validUntil: quote.validUntil.toISOString(),
    targetPath: `/quotes/${quote.reference}`,
  };
}

export async function lookupPortalRecordByReferenceAndEmail(
  reference: string,
  email: string,
): Promise<PortalLookupSummary | null> {
  const { reference: normalizedRef, email: normalizedEmail } =
    normalizePortalLookupInput(reference, email);

  if (!normalizedRef || !normalizedEmail) {
    return null;
  }

  if (isBackendApiEnabled()) {
    const res = await lookupPortalInRust(normalizedRef, normalizedEmail);
    return res && res.mode === "DIRECT" ? res.summary : null;
  }

  if (normalizedRef.startsWith("BK-")) {
    return (
      (await findMatchingBooking(normalizedRef, normalizedEmail)) ??
      (await findMatchingQuote(normalizedRef, normalizedEmail))
    );
  }

  return (
    (await findMatchingQuote(normalizedRef, normalizedEmail)) ??
    (await findMatchingBooking(normalizedRef, normalizedEmail))
  );
}
