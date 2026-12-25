import { NextRequest } from "next/server";
import { afterAll, describe, expect, it } from "vitest";
import { prisma } from "@/server/db/client";
import { calculateTripPrice } from "@/features/pricing/pricing-engine";
import { createQuoteSnapshot } from "@/server/db/repositories/quote-repository";
import {
  cancelBooking,
  createBookingFromQuote,
  recordPayment,
  recordRefund,
} from "@/server/db/repositories/booking-repository";
import { POST as paymentsWebhookPost } from "@/app/api/webhooks/payments/route";

describe("Departures Capacity, Refunds & Payment Webhook Integration", () => {
  const createdQuoteRefs: string[] = [];
  const createdBookingRefs: string[] = [];
  let tempDepartureId: string | null = null;
  let tempCustomerEmail: string | null = null;

  afterAll(async () => {
    for (const ref of createdBookingRefs) {
      const bk = await prisma.booking.findUnique({ where: { reference: ref } });
      if (bk) {
        await prisma.refund.deleteMany({ where: { bookingId: bk.id } });
        await prisma.paymentRecord.deleteMany({ where: { bookingId: bk.id } });
        await prisma.booking.delete({ where: { id: bk.id } });
      }
    }
    for (const ref of createdQuoteRefs) {
      await prisma.quote.deleteMany({ where: { reference: ref } });
    }
    if (tempDepartureId) {
      await prisma.departure.deleteMany({ where: { id: tempDepartureId } });
    }
    if (tempCustomerEmail) {
      await prisma.customer.deleteMany({ where: { email: tempCustomerEmail } });
    }
  });

  it("decrements departure capacity on booking, prevents overbooking, and releases seats on cancellation", async () => {
    const trip = await prisma.trip.findFirst({ where: { isPublished: true } });
    expect(trip).toBeDefined();

    const departure = await prisma.departure.create({
      data: {
        tripId: trip!.id,
        startDate: new Date("2028-03-15T00:00:00.000Z"),
        endDate: new Date("2028-03-25T00:00:00.000Z"),
        maxCapacity: 3,
        bookedSeats: 0,
        status: "OPEN",
      },
    });
    tempDepartureId = departure.id;

    tempCustomerEmail = `dep-test-${Date.now()}@example.com`;

    const calc2 = calculateTripPrice({
      tripId: trip!.id,
      tripTitle: trip!.titleEn,
      basePriceCents: 100_000,
      durationDays: trip!.durationDays,
      travelersCount: 2,
    });

    const quote1 = await createQuoteSnapshot({
      customerName: "Test Trekker 1",
      customerEmail: tempCustomerEmail,
      customerPhone: "+972500001111",
      tripSlug: trip!.slug,
      departureId: departure.id,
      tripTitle: trip!.titleEn,
      calculation: calc2,
    });
    createdQuoteRefs.push(quote1.reference);

    const booking1 = await createBookingFromQuote({
      quoteReference: quote1.reference,
      departureDate: departure.startDate,
      departureId: departure.id,
    });
    createdBookingRefs.push(booking1.reference);

    // Idempotent second call returns exact same booking without double-decrementing seats
    const booking1Again = await createBookingFromQuote({
      quoteReference: quote1.reference,
      departureDate: departure.startDate,
      departureId: departure.id,
    });
    expect(booking1Again.id).toBe(booking1.id);

    const afterBookDep = await prisma.departure.findUniqueOrThrow({
      where: { id: departure.id },
    });
    expect(afterBookDep.bookedSeats).toBe(2);
    expect(afterBookDep.status).toBe("LIMITED");

    // Overbooking check: trying to book 2 more seats when only 1 remains
    const quote2 = await createQuoteSnapshot({
      customerName: "Test Trekker 2",
      customerEmail: tempCustomerEmail,
      customerPhone: "+972500001111",
      tripSlug: trip!.slug,
      departureId: departure.id,
      tripTitle: trip!.titleEn,
      calculation: calc2,
    });
    createdQuoteRefs.push(quote2.reference);

    await expect(
      createBookingFromQuote({
        quoteReference: quote2.reference,
        departureDate: departure.startDate,
        departureId: departure.id,
      }),
    ).rejects.toThrow(/seats remain/);

    // Cancel booking1 and verify seats released
    await cancelBooking(booking1.reference, "Plan changed");
    const afterCancelDep = await prisma.departure.findUniqueOrThrow({
      where: { id: departure.id },
    });
    expect(afterCancelDep.bookedSeats).toBe(0);
    expect(afterCancelDep.status).toBe("LIMITED"); // maxCapacity 3 -> remaining 3 -> LIMITED threshold <= 3
  });

  it("handles payment webhook authentication, booking confirmation, idempotency & refunds", async () => {
    const trip = await prisma.trip.findFirst({ where: { isPublished: true } });
    expect(trip).toBeDefined();

    const email = tempCustomerEmail || `wh-test-${Date.now()}@example.com`;
    tempCustomerEmail = email;

    const calc1 = calculateTripPrice({
      tripId: trip!.id,
      tripTitle: trip!.titleEn,
      basePriceCents: 150_000,
      durationDays: trip!.durationDays,
      travelersCount: 1,
    });

    const quote = await createQuoteSnapshot({
      customerName: "Webhook Customer",
      customerEmail: email,
      customerPhone: "+972500002222",
      tripSlug: trip!.slug,
      tripTitle: trip!.titleEn,
      calculation: calc1,
    });
    createdQuoteRefs.push(quote.reference);

    const booking = await createBookingFromQuote({
      quoteReference: quote.reference,
      departureDate: new Date("2028-04-10T00:00:00.000Z"),
    });
    createdBookingRefs.push(booking.reference);

    // 1. Invalid signature -> 401
    const badReq = new NextRequest("http://localhost:3000/api/webhooks/payments", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-shalom-signature": "invalid_sig",
      },
      body: JSON.stringify({
        eventId: `evt_bad_${Date.now()}`,
        bookingReference: booking.reference,
        amountCents: booking.depositAmountCents,
        currency: "USD",
        status: "COMPLETED",
        transactionId: `tx_bad_${Date.now()}`,
      }),
    });
    const badRes = await paymentsWebhookPost(badReq);
    expect(badRes.status).toBe(401);

    // 2. Valid signed COMPLETED webhook -> confirms booking
    const eventId = `evt_ok_${Date.now()}`;
    const payload = JSON.stringify({
      eventId,
      bookingReference: booking.reference,
      amountCents: booking.depositAmountCents,
      currency: "USD",
      status: "COMPLETED",
      transactionId: `tx_ok_${Date.now()}`,
    });
    const validReq = new NextRequest(
      "http://localhost:3000/api/webhooks/payments",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-shalom-signature": "sbx_sig_test_verified",
        },
        body: payload,
      },
    );
    const validRes = await paymentsWebhookPost(validReq);
    expect(validRes.status).toBe(200);
    const validJson = (await validRes.json()) as {
      bookingStatus: string;
      paymentStatus: string;
    };
    expect(validJson.bookingStatus).toBe("CONFIRMED");
    expect(validJson.paymentStatus).toBe("COMPLETED");

    // 3. Replay with identical eventId -> idempotent (paidAmountCents does NOT double)
    const replayReq = new NextRequest(
      "http://localhost:3000/api/webhooks/payments",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-shalom-signature": "sbx_sig_test_verified",
        },
        body: payload,
      },
    );
    const replayRes = await paymentsWebhookPost(replayReq);
    expect(replayRes.status).toBe(200);

    const dbBooking = await prisma.booking.findUniqueOrThrow({
      where: { id: booking.id },
    });
    expect(dbBooking.paidAmountCents).toBe(booking.depositAmountCents);

    // 4. Failed payment record does not increase paidAmountCents
    await recordPayment({
      bookingId: booking.id,
      amountCents: 10_000,
      status: "FAILED",
      provider: "SANDBOX",
      idempotencyKey: `fail_${Date.now()}`,
    });
    const afterFail = await prisma.booking.findUniqueOrThrow({
      where: { id: booking.id },
    });
    expect(afterFail.paidAmountCents).toBe(booking.depositAmountCents);

    // 5. Partial refund succeeds, over-refund rejects
    const refundRes = await recordRefund({
      bookingReference: booking.reference,
      amountCents: 5_000,
      reason: "Partial goodwill refund",
      processedByEmail: "finance@shalomtreks.com",
    });
    expect(refundRes.booking.refundedAmountCents).toBe(5_000);

    await expect(
      recordRefund({
        bookingReference: booking.reference,
        amountCents: booking.depositAmountCents, // exceeds remaining refundable balance
        reason: "Too much",
      }),
    ).rejects.toThrow(/between 1 and/);
  });
});
