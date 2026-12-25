import { describe, expect, it } from "vitest";
import {
  tripCustomizationSchema,
  quoteRequestSchema,
} from "@/features/trip-builder/schemas/trip-builder.schema";

describe("Trip Builder Schemas - Validation", () => {
  it("accepts valid customization inputs", () => {
    const input = {
      tripSlug: "annapurna-circuit",
      travelersCount: 3,
      extraDays: 1,
      selectedAddonSlugs: ["private-porter"],
      currency: "USD",
    };

    const parsed = tripCustomizationSchema.parse(input);
    expect(parsed.travelersCount).toBe(3);
    expect(parsed.extraDays).toBe(1);
  });

  it("rejects zero or negative travelers count", () => {
    expect(() =>
      tripCustomizationSchema.parse({
        tripSlug: "annapurna-circuit",
        travelersCount: 0,
      }),
    ).toThrow();
  });

  it("validates quote requests with name, email, and phone", () => {
    const validQuote = {
      tripSlug: "everest-base-camp",
      travelersCount: 2,
      customerName: "Avi Cohen",
      customerEmail: "avi@example.com",
      customerPhone: "+972501234567",
    };

    const parsed = quoteRequestSchema.parse(validQuote);
    expect(parsed.customerName).toBe("Avi Cohen");
    expect(parsed.customerEmail).toBe("avi@example.com");

    // Invalid email
    expect(() =>
      quoteRequestSchema.parse({
        ...validQuote,
        customerEmail: "not-an-email",
      }),
    ).toThrow();
  });
});
