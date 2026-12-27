import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import { getGuestBookingToken } from "@/server/auth/guest-tokens";
import { fetchBookingFromRust } from "@/server/data/rust-public-adapter";
import { fetchAdminBookingsFromRust } from "@/server/data/rust-admin-adapter";

export interface CreateBookingFromQuoteInput {
  quoteReference: string;
  departureDate: Date;
  departureId?: string;
  paymentOption?: "DEPOSIT_ONLY" | "FULL_PAYMENT";
  specialRequests?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship?: string;
  };
  passportDetails?: {
    passportNumber: string;
    expiryDate?: string;
    nationality?: string;
  };
}

export interface RecordPaymentInput {
  bookingId: string;
  amountCents: number;
  currency?: string;
  status?: "COMPLETED" | "FAILED";
  provider?: string;
  providerTransactionId?: string;
  idempotencyKey?: string;
  paymentMethod?: string;
  notes?: string;
}

export interface RecordRefundInput {
  bookingReference: string;
  amountCents: number;
  reason: string;
  processedByEmail?: string;
}

export async function createBookingFromQuote(
  input: CreateBookingFromQuoteInput,
) {
  const quote = await prisma.quote.findUnique({
    where: { reference: input.quoteReference },
    include: {
      customer: true,
      trip: true,
      booking: {
        include: {
          customer: true,
          trip: true,
          quote: { include: { lineItems: true } },
          payments: true,
        },
      },
    },
  });

  if (!quote) {
    throw new Error("Quotation snapshot not found");
  }

  // Idempotency: if a booking already exists for this quote, return it safely
  if (quote.booking) {
    return quote.booking;
  }

  if (quote.status === "REJECTED" || quote.status === "SUPERSEDED") {
    throw new Error(
      `This quotation is ${quote.status.toLowerCase()} and cannot be booked.`,
    );
  }

  if (quote.status === "EXPIRED" || new Date() > quote.validUntil) {
    throw new Error(
      "This quotation has expired. Please request a refreshed quote before booking.",
    );
  }

  const reference = `BK-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    Math.random() * 1000,
  )
    .toString()
    .padStart(3, "0")}`;
  const totalAmountCents = quote.netTotalCents;
  const depositPercent = quote.trip?.depositPercent ?? 20;
  const depositAmountCents = Math.round(
    (totalAmountCents * depositPercent) / 100,
  );
  const paymentOption = input.paymentOption || "DEPOSIT_ONLY";
  const resolvedDepartureId = input.departureId || quote.departureId || null;

  return prisma.$transaction(async (tx) => {
    // Re-check inside transaction to avoid race condition
    const existingInsideTx = await tx.booking.findUnique({
      where: { quoteId: quote.id },
      include: {
        customer: true,
        trip: true,
        quote: { include: { lineItems: true } },
        payments: true,
      },
    });
    if (existingInsideTx) {
      return existingInsideTx;
    }

    if (resolvedDepartureId) {
      const departure = await tx.departure.findUnique({
        where: { id: resolvedDepartureId },
      });
      if (!departure || departure.status === "CANCELLED") {
        throw new Error("Selected departure is no longer available");
      }
      const remaining = departure.maxCapacity - departure.bookedSeats;
      if (quote.travelersCount > remaining) {
        throw new Error(
          `Only ${Math.max(0, remaining)} seats remain on this departure`,
        );
      }

      const nextBooked = departure.bookedSeats + quote.travelersCount;
      const nextRemaining = departure.maxCapacity - nextBooked;
      const nextStatus =
        nextRemaining <= 0 ? "FULL" : nextRemaining <= 3 ? "LIMITED" : "OPEN";

      await tx.departure.update({
        where: { id: departure.id },
        data: {
          bookedSeats: nextBooked,
          status: nextStatus,
        },
      });
    }

    // If quote is not yet accepted, mark as accepted
    if (quote.status !== "ACCEPTED") {
      await tx.quote.update({
        where: { id: quote.id },
        data: {
          status: "ACCEPTED",
          acceptedAt: new Date(),
        },
      });
    }

    const booking = await tx.booking.create({
      data: {
        reference,
        customerId: quote.customerId,
        quoteId: quote.id,
        tripId: quote.tripId,
        departureId: resolvedDepartureId,
        tripTitle: quote.tripTitle,
        currency: quote.currency,
        travelersCount: quote.travelersCount,
        departureDate: input.departureDate,
        totalAmountCents,
        depositAmountCents,
        paidAmountCents: 0,
        balanceDueCents: totalAmountCents,
        status: "PENDING_PAYMENT",
        paymentOption,
        specialRequests: input.specialRequests || quote.notes || null,
        emergencyContact: input.emergencyContact
          ? JSON.stringify(input.emergencyContact)
          : null,
        passportDetails: input.passportDetails
          ? JSON.stringify(input.passportDetails)
          : null,
      },
      include: {
        customer: true,
        trip: true,
        quote: {
          include: {
            lineItems: true,
          },
        },
        payments: true,
      },
    });

    return booking;
  });
}

export async function getBookingByReference(
  reference: string,
  tokenOverride?: string,
) {
  if (isBackendApiEnabled()) {
    const [bookingToken, adminAccessToken] = await Promise.all([
      tokenOverride ? Promise.resolve(tokenOverride) : getGuestBookingToken(reference),
      getAdminAccessTokenFromCookies(),
    ]);
    return fetchBookingFromRust(reference, { bookingToken, adminAccessToken });
  }
  return prisma.booking.findUnique({
    where: { reference },
    include: {
      customer: true,
      trip: true,
      departure: true,
      quote: {
        include: {
          lineItems: true,
        },
      },
      payments: {
        orderBy: { createdAt: "desc" },
      },
      refunds: {
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function getAllBookings(statusFilter?: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    const list = await fetchAdminBookingsFromRust(token);
    return statusFilter ? list.filter((b) => b.status === statusFilter) : list;
  }
  return prisma.booking.findMany({
    where: {
      ...(statusFilter ? { status: statusFilter } : {}),
    },
    include: {
      customer: true,
      trip: true,
      payments: true,
      refunds: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function recordPayment(input: RecordPaymentInput) {
  const paymentStatus = input.status || "COMPLETED";

  return prisma.$transaction(async (tx) => {
    // Check idempotency
    if (input.idempotencyKey) {
      const existing = await tx.paymentRecord.findUnique({
        where: { idempotencyKey: input.idempotencyKey },
      });
      if (existing) {
        const currentBooking = await tx.booking.findUnique({
          where: { id: input.bookingId },
          include: { customer: true, trip: true, payments: true },
        });
        return { booking: currentBooking!, payment: existing };
      }
    }

    const booking = await tx.booking.findUnique({
      where: { id: input.bookingId },
    });

    if (!booking) {
      throw new Error("Booking not found");
    }

    const paymentReference = `PAY-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      Math.random() * 1000,
    )
      .toString()
      .padStart(3, "0")}`;

    const payment = await tx.paymentRecord.create({
      data: {
        reference: paymentReference,
        bookingId: booking.id,
        amountCents: input.amountCents,
        currency: input.currency || booking.currency,
        status: paymentStatus,
        provider: input.provider || "SANDBOX",
        providerTransactionId: input.providerTransactionId || null,
        idempotencyKey: input.idempotencyKey || null,
        paymentMethod: input.paymentMethod || "CREDIT_CARD",
        notes: input.notes || null,
        completedAt: paymentStatus === "COMPLETED" ? new Date() : null,
      },
    });

    if (paymentStatus !== "COMPLETED") {
      const unchangedBooking = await tx.booking.findUniqueOrThrow({
        where: { id: booking.id },
        include: { customer: true, trip: true, payments: true },
      });
      return { booking: unchangedBooking, payment };
    }

    const newPaidAmountCents = booking.paidAmountCents + input.amountCents;
    const newBalanceDueCents = Math.max(
      0,
      booking.totalAmountCents - newPaidAmountCents,
    );

    const shouldConfirm =
      newPaidAmountCents >= booking.depositAmountCents &&
      booking.status === "PENDING_PAYMENT";

    const updatedBooking = await tx.booking.update({
      where: { id: booking.id },
      data: {
        paidAmountCents: newPaidAmountCents,
        balanceDueCents: newBalanceDueCents,
        ...(shouldConfirm
          ? {
              status: "CONFIRMED",
              confirmedAt: new Date(),
            }
          : {}),
      },
      include: {
        customer: true,
        trip: true,
        payments: true,
      },
    });

    return { booking: updatedBooking, payment };
  });
}

export async function cancelBooking(reference: string, reason?: string) {
  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findUnique({
      where: { reference },
      include: { departure: true },
    });

    if (!booking) {
      throw new Error("Booking not found");
    }
    if (booking.status === "CANCELLED") {
      return booking;
    }

    if (booking.departureId && booking.departure) {
      const nextBooked = Math.max(
        0,
        booking.departure.bookedSeats - booking.travelersCount,
      );
      const nextRemaining = booking.departure.maxCapacity - nextBooked;
      const nextStatus =
        booking.departure.status === "CANCELLED"
          ? "CANCELLED"
          : nextRemaining <= 0
            ? "FULL"
            : nextRemaining <= 3
              ? "LIMITED"
              : "OPEN";

      await tx.departure.update({
        where: { id: booking.departureId },
        data: {
          bookedSeats: nextBooked,
          status: nextStatus,
        },
      });
    }

    return tx.booking.update({
      where: { reference },
      data: {
        status: "CANCELLED",
        cancelledAt: new Date(),
        cancellationReason: reason?.trim() || "Cancelled by staff",
      },
      include: {
        customer: true,
        trip: true,
      },
    });
  });
}

export async function recordRefund(input: RecordRefundInput) {
  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findUnique({
      where: { reference: input.bookingReference },
    });

    if (!booking) {
      throw new Error("Booking not found");
    }

    const maxRefundable = booking.paidAmountCents - booking.refundedAmountCents;
    if (input.amountCents <= 0 || input.amountCents > maxRefundable) {
      throw new Error(
        `Refund amount must be between 1 and ${maxRefundable} minor units`,
      );
    }

    const refundRef = `REF-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      Math.random() * 1000,
    )
      .toString()
      .padStart(3, "0")}`;

    const refund = await tx.refund.create({
      data: {
        reference: refundRef,
        bookingId: booking.id,
        amountCents: input.amountCents,
        currency: booking.currency,
        reason: input.reason.trim(),
        status: "RECORDED",
        processedByEmail: input.processedByEmail ?? null,
      },
    });

    const updatedBooking = await tx.booking.update({
      where: { id: booking.id },
      data: {
        refundedAmountCents: booking.refundedAmountCents + input.amountCents,
      },
      include: { customer: true, refunds: true },
    });

    return { booking: updatedBooking, refund };
  });
}
