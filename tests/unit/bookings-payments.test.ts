import { describe, expect, it } from "vitest";
import {
  createBookingSchema,
  sandboxPaymentSchema,
} from "@/features/bookings/schemas/booking.schema";
import {
  createBookingFromQuote,
  getBookingByReference,
  recordPayment,
} from "@/server/db/repositories/booking-repository";
import { createQuoteSnapshot } from "@/server/db/repositories/quote-repository";
import { calculateTripPrice } from "@/features/pricing/pricing-engine";
import { paymentGateway } from "@/server/integrations/payments/payment-gateway";

describe("Booking Schemas Validation", () => {
  it("validates valid booking inputs", () => {
    const valid = {
      quoteReference: "ST-TEST-999",
      departureDate: "2026-10-15",
      paymentOption: "DEPOSIT_ONLY",
      emergencyContactName: "Tamar Cohen",
      emergencyContactPhone: "+972501234567",
      passportNumber: "IL87654321",
      passportNationality: "Israel",
    };

    const parsed = createBookingSchema.parse(valid);
    expect(parsed.quoteReference).toBe("ST-TEST-999");
    expect(parsed.paymentOption).toBe("DEPOSIT_ONLY");
  });

  it("rejects booking input without passport number or emergency contact", () => {
    expect(() =>
      createBookingSchema.parse({
        quoteReference: "ST-TEST-999",
        departureDate: "2026-10-15",
        emergencyContactName: "Tamar",
        emergencyContactPhone: "0501234567",
        passportNumber: "1", // too short
      }),
    ).toThrow();
  });

  it("validates sandbox payment schema", () => {
    const valid = {
      bookingReference: "BK-TEST-123",
      paymentOption: "DEPOSIT_ONLY",
      simulatedCard: "Visa Test (•••• 4242)",
    };
    const parsed = sandboxPaymentSchema.parse(valid);
    expect(parsed.bookingReference).toBe("BK-TEST-123");
  });
});

describe("Payment Gateway Adapter (Sandbox)", () => {
  it("creates a payment session with structured audit information", async () => {
    const session = await paymentGateway.createPaymentSession({
      bookingReference: "BK-ANN-001",
      amountCents: 90000,
      currency: "USD",
      customerEmail: "trekker@israel.co.il",
      customerName: "Omer Levi",
      description: "Annapurna Circuit 20% Deposit",
      successUrl: "http://localhost:3000/en/booking/confirmation",
      cancelUrl: "http://localhost:3000/en/booking/BK-ANN-001",
    });

    expect(session.sessionId).toMatch(/^cs_sandbox_/);
    expect(session.mode).toBe("SANDBOX");
    expect(session.provider).toBe("SANDBOX");
  });

  it("verifies valid test webhook payload and rejects invalid signatures", async () => {
    const payload = JSON.stringify({
      eventId: "evt_12345",
      bookingReference: "BK-ANN-001",
      amountCents: 90000,
      currency: "USD",
      status: "COMPLETED",
      transactionId: "txn_test_99",
    });

    // Valid sandbox signature
    const verified = await paymentGateway.verifyWebhook(
      payload,
      "sbx_sig_secret_token_123",
    );
    expect(verified).not.toBeNull();
    expect(verified?.signatureVerified).toBe(true);
    expect(verified?.amountCents).toBe(90000);

    // Invalid signature
    const rejected = await paymentGateway.verifyWebhook(payload, "invalid_sig");
    expect(rejected).toBeNull();
  });
});

describe("Booking Lifecycle & Payment Transitions (Integration)", () => {
  it("creates booking from quote with 20% deposit calculation, verifies transition to CONFIRMED on deposit payment", async () => {
    // 1. Setup a Quote Snapshot
    const calculation = calculateTripPrice({
      tripTitle: "Langtang Valley Trek",
      basePriceCents: 89000, // $890.00
      durationDays: 8,
      travelersCount: 2, // 5% group discount
      extraDays: 0,
      selectedAddons: [],
      currency: "USD",
    });

    const quote = await createQuoteSnapshot({
      customerName: "Erez Miller",
      customerEmail: "erez.miller@example.com",
      customerPhone: "+972 52 112 2334",
      tripTitle: "Langtang Valley Trek",
      calculation,
      validDays: 14,
    });

    // 2. Create Booking from Quote
    const departureDate = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000);
    const booking = await createBookingFromQuote({
      quoteReference: quote.reference,
      departureDate,
      paymentOption: "DEPOSIT_ONLY",
      emergencyContact: {
        name: "Michal Miller",
        phone: "+972 52 998 8776",
        relationship: "Sister",
      },
      passportDetails: {
        passportNumber: "IL55443322",
        expiryDate: "2030-01-01",
        nationality: "Israel",
      },
    });

    expect(booking.reference).toMatch(/^BK-/);
    expect(booking.status).toBe("PENDING_PAYMENT");
    expect(booking.totalAmountCents).toBe(quote.netTotalCents);

    // Minor-unit 20% deposit precision
    const expectedDeposit = Math.round(quote.netTotalCents * 0.2);
    expect(booking.depositAmountCents).toBe(expectedDeposit);
    expect(booking.paidAmountCents).toBe(0);
    expect(booking.balanceDueCents).toBe(quote.netTotalCents);

    // 3. Record Deposit Payment
    const idempotencyKey = `idem_test_${booking.reference}_dep`;
    const { booking: paidBooking, payment } = await recordPayment({
      bookingId: booking.id,
      amountCents: booking.depositAmountCents,
      currency: "USD",
      provider: "SANDBOX",
      providerTransactionId: "txn_test_dep_01",
      idempotencyKey,
      paymentMethod: "CREDIT_CARD",
      notes: "Test 20% permit deposit",
    });

    // Status transitions to CONFIRMED because paidAmount >= depositAmount
    expect(paidBooking.status).toBe("CONFIRMED");
    expect(paidBooking.confirmedAt).not.toBeNull();
    expect(paidBooking.paidAmountCents).toBe(expectedDeposit);
    expect(paidBooking.balanceDueCents).toBe(
      quote.netTotalCents - expectedDeposit,
    );
    expect(payment.reference).toMatch(/^PAY-/);

    // 4. Test Idempotency: Duplicate payment with same key returns existing record
    const duplicate = await recordPayment({
      bookingId: booking.id,
      amountCents: booking.depositAmountCents,
      idempotencyKey,
    });

    expect(duplicate.payment.id).toBe(payment.id);
    expect(duplicate.booking.paidAmountCents).toBe(expectedDeposit);

    // 5. Query back via getBookingByReference
    const fetched = await getBookingByReference(booking.reference);
    expect(fetched).not.toBeNull();
    expect(fetched?.payments.length).toBe(1);
    expect(fetched?.customer.email).toBe("erez.miller@example.com");
  });
});
