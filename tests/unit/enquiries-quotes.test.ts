import { describe, expect, it } from "vitest";
import { customEnquirySchema } from "@/features/enquiries/actions";
import { notificationService } from "@/server/integrations/notifications/notification-service";
import {
  createQuoteSnapshot,
  getQuoteByReference,
  acceptQuote,
  createRevisedQuoteVersion,
} from "@/server/db/repositories/quote-repository";
import {
  createEnquiry,
  getEnquiryByReference,
} from "@/server/db/repositories/enquiry-repository";
import { calculateTripPrice } from "@/features/pricing/pricing-engine";

describe("Custom Enquiry Schema Validation", () => {
  it("accepts valid enquiry input", () => {
    const valid = {
      customerName: "Noam Sharon",
      customerEmail: "noam@example.com",
      customerPhone: "+972 54 987 6543",
      tripTitle: "Manaslu Circuit Special",
      travelersCount: 4,
      flexibleDates: true,
      customDurationDays: 16,
      message: "Kosher-style vegetarian meals preferred",
    };

    const parsed = customEnquirySchema.parse(valid);
    expect(parsed.customerName).toBe("Noam Sharon");
    expect(parsed.travelersCount).toBe(4);
    expect(parsed.flexibleDates).toBe(true);
  });

  it("rejects invalid email addresses", () => {
    expect(() =>
      customEnquirySchema.parse({
        customerName: "Noam",
        customerEmail: "invalid-email",
        customerPhone: "0541234567",
        tripTitle: "Everest",
        travelersCount: 2,
      }),
    ).toThrow();
  });

  it("rejects traveler counts less than 1 or exceeding 50", () => {
    expect(() =>
      customEnquirySchema.parse({
        customerName: "Noam",
        customerEmail: "noam@test.com",
        customerPhone: "0541234567",
        tripTitle: "Everest",
        travelersCount: 0,
      }),
    ).toThrow();

    expect(() =>
      customEnquirySchema.parse({
        customerName: "Noam",
        customerEmail: "noam@test.com",
        customerPhone: "0541234567",
        tripTitle: "Everest",
        travelersCount: 51,
      }),
    ).toThrow();
  });
});

describe("Notification Service Adapter", () => {
  it("delivers notifications via development adapter without throwing", async () => {
    const emailResult = await notificationService.sendEmail({
      to: "traveler@israel.co.il",
      subject: "Your Shalom Treks Itinerary",
      text: "Shalom! Here is your custom route proposal.",
      metadata: { test: true },
    });
    expect(emailResult.success).toBe(true);
    expect(emailResult.messageId).toMatch(/^dev-msg-/);
  });
});

describe("Database Quote & Enquiry Repositories (Integration)", () => {
  it("creates and retrieves a custom enquiry", async () => {
    const created = await createEnquiry({
      customerName: "Yael Ben-David",
      customerEmail: "yael.bendavid@example.com",
      customerPhone: "+972 52 334 5566",
      tripTitle: "Langtang & Gosainkunda Lakes",
      travelersCount: 3,
      flexibleDates: true,
      message:
        "Looking for Hebrew briefing in Kathmandu before trek departure.",
      source: "TEST_SUITE",
    });

    expect(created.reference).toMatch(/^ENQ-/);
    expect(created.status).toBe("PENDING");
    expect(created.customer.name).toBe("Yael Ben-David");

    const fetched = await getEnquiryByReference(created.reference);
    expect(fetched).not.toBeNull();
    expect(fetched?.customer.email).toBe("yael.bendavid@example.com");
  });

  it("creates a locked quote snapshot, accepts it, and creates a revised version", async () => {
    const calculation = calculateTripPrice({
      tripTitle: "Annapurna Sanctuary Trek",
      basePriceCents: 115000,
      durationDays: 10,
      travelersCount: 4, // 10% group discount
      extraDays: 0,
      selectedAddons: [],
      currency: "USD",
    });

    const quote = await createQuoteSnapshot({
      customerName: "Dan Shapiro",
      customerEmail: "dan.shapiro@example.com",
      customerPhone: "+972 53 445 6677",
      tripTitle: "Annapurna Sanctuary Trek",
      calculation,
      validDays: 14,
    });

    expect(quote.reference).toMatch(/^ST-/);
    expect(quote.version).toBe(1);
    expect(quote.status).toBe("ISSUED");
    expect(quote.netTotalCents).toBe(calculation.netTotal.amountCents);

    // Fetch quote
    const fetched = await getQuoteByReference(quote.reference);
    expect(fetched).not.toBeNull();
    expect(fetched?.customer.name).toBe("Dan Shapiro");
    expect(fetched?.lineItems.length).toBeGreaterThan(0);

    // Accept quote
    const accepted = await acceptQuote(quote.reference);
    expect(accepted.status).toBe("ACCEPTED");
    expect(accepted.acceptedAt).not.toBeNull();

    // Revise quote (creates version 2 with courtesy discount)
    const revised = await createRevisedQuoteVersion({
      existingQuoteReference: quote.reference,
      customAdjustmentCents: -5000, // $50 discount
      notes: "Staff courtesy discount applied for early bird confirmation.",
    });

    expect(revised.reference).toMatch(/^ST-/);
    expect(revised.version).toBe(2);
    expect(revised.customAdjustmentCents).toBe(-5000);
    expect(revised.netTotalCents).toBe(quote.netTotalCents - 5000);
  });
});
