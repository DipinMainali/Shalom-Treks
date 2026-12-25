import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { portalLookupSchema } from "@/features/portal/schemas/portal.schema";
import { lookupPortalAction } from "@/features/portal/actions";
import {
  lookupPortalRecordByReferenceAndEmail,
  normalizePortalLookupInput,
} from "@/server/db/repositories/portal-repository";
import { createQuoteSnapshot } from "@/server/db/repositories/quote-repository";
import { createBookingFromQuote } from "@/server/db/repositories/booking-repository";
import { calculateTripPrice } from "@/features/pricing/pricing-engine";
import { resetRateLimitsForTesting } from "@/server/security/rate-limit";
import { getGuidesContent } from "@/features/content/guides-content";
import { getHomeCopy } from "@/features/home/home-content";
import { getMessages } from "@/lib/i18n/messages";

const ROOT = process.cwd();

function readProjectFile(relPath: string) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Milestone 2: Portal Zod Validation & Normalization", () => {
  it("normalizes reference to trimmed uppercase and email to trimmed lowercase", () => {
    const parsed = portalLookupSchema.parse({
      reference: "  st-ann-789  ",
      email: "  Traveler.Name@Example.COM ",
    });

    expect(parsed.reference).toBe("ST-ANN-789");
    expect(parsed.email).toBe("traveler.name@example.com");

    expect(
      normalizePortalLookupInput(" bk-2026-001 ", " AVI@Example.org "),
    ).toEqual({
      reference: "BK-2026-001",
      email: "avi@example.org",
    });
  });

  it("rejects malformed references and invalid emails", () => {
    expect(() =>
      portalLookupSchema.parse({
        reference: "ST 123!",
        email: "valid@example.com",
      }),
    ).toThrow();

    expect(() =>
      portalLookupSchema.parse({
        reference: "ST-ANN-789",
        email: "not-an-email",
      }),
    ).toThrow();
  });
});

describe("Milestone 2: Verified Portal Repository & PII Omission", () => {
  beforeEach(() => {
    resetRateLimitsForTesting();
  });

  it("returns sanitized quote and booking summaries only when reference and email match, omitting sensitive PII and staff notes", async () => {
    const uniqueEmail = `portal.test.${Date.now()}@example.com`;
    const calculation = calculateTripPrice({
      tripTitle: "Annapurna Circuit",
      basePriceCents: 115000,
      durationDays: 12,
      travelersCount: 2,
      extraDays: 0,
      selectedAddons: [],
      currency: "USD",
    });

    const quote = await createQuoteSnapshot({
      customerName: "Portal Test Traveler",
      customerEmail: uniqueEmail,
      customerPhone: "+972 50 111 2233",
      tripSlug: "annapurna-circuit",
      tripTitle: "Annapurna Circuit",
      calculation,
      notes: "INTERNAL STAFF NOTE: sensitive VIP pricing note",
    });

    // Wrong email must not leak record
    const mismatchedQuote = await lookupPortalRecordByReferenceAndEmail(
      quote.reference,
      "wrong.person@example.com",
    );
    expect(mismatchedQuote).toBeNull();

    // Case-insensitive email & lowercase reference must match
    const quoteSummary = await lookupPortalRecordByReferenceAndEmail(
      ` ${quote.reference.toLowerCase()} `,
      ` ${uniqueEmail.toUpperCase()} `,
    );
    expect(quoteSummary).not.toBeNull();
    expect(quoteSummary?.kind).toBe("QUOTE");
    expect(quoteSummary?.reference).toBe(quote.reference);
    expect(quoteSummary?.totalAmountCents).toBe(quote.netTotalCents);
    expect(quoteSummary?.targetPath).toBe(`/quotes/${quote.reference}`);
    expect("notes" in (quoteSummary as object)).toBe(false);
    expect("rejectionReason" in (quoteSummary as object)).toBe(false);
    expect("passportDetails" in (quoteSummary as object)).toBe(false);
    expect("emergencyContact" in (quoteSummary as object)).toBe(false);

    // Create booking with sensitive passport & emergency contact
    const booking = await createBookingFromQuote({
      quoteReference: quote.reference,
      departureDate: new Date("2027-04-10T00:00:00.000Z"),
      paymentOption: "DEPOSIT_ONLY",
      specialRequests: "INTERNAL/PRIVATE special request",
      emergencyContact: {
        name: "Secret Contact",
        phone: "+972 52 999 8888",
        relationship: "Spouse",
      },
      passportDetails: {
        passportNumber: "IL-99887766",
        expiryDate: "2031-01-01",
        nationality: "Israel",
      },
    });

    const bookingSummary = await lookupPortalRecordByReferenceAndEmail(
      booking.reference.toLowerCase(),
      uniqueEmail.toUpperCase(),
    );

    expect(bookingSummary).not.toBeNull();
    expect(bookingSummary?.kind).toBe("BOOKING");
    expect(bookingSummary?.reference).toBe(booking.reference);
    expect(bookingSummary?.totalAmountCents).toBe(booking.totalAmountCents);
    expect(bookingSummary?.depositAmountCents).toBe(booking.depositAmountCents);
    expect(bookingSummary?.balanceDueCents).toBe(booking.balanceDueCents);
    expect(bookingSummary?.targetPath).toBe(`/booking/${booking.reference}`);

    const summaryRecord = bookingSummary as unknown as Record<string, unknown>;
    expect("passportDetails" in summaryRecord).toBe(false);
    expect("emergencyContact" in summaryRecord).toBe(false);
    expect("rejectionReason" in summaryRecord).toBe(false);
    expect("notes" in summaryRecord).toBe(false);
    expect("specialRequests" in summaryRecord).toBe(false);
    expect(JSON.stringify(bookingSummary)).not.toContain("IL-99887766");
    expect(JSON.stringify(bookingSummary)).not.toContain("Secret Contact");
  });
});

describe("Milestone 2: Portal Action Non-Enumeration & Dual-Key Rate Limiting", () => {
  beforeEach(() => {
    resetRateLimitsForTesting();
  });

  it("returns identical generic errors for missing reference vs mismatched email", async () => {
    const missingRefResult = await lookupPortalAction(
      { reference: "ST-DOES-NOT-EXIST", email: "nobody@example.com" },
      "en",
    );
    const mismatchEmailResult = await lookupPortalAction(
      { reference: "ST-ANN-789", email: "wrong-email@example.com" },
      "en",
    );

    expect(missingRefResult.success).toBe(false);
    expect(mismatchEmailResult.success).toBe(false);
    expect(missingRefResult.error).toBe(getMessages("en").portalNotFoundError);
    expect(mismatchEmailResult.error).toBe(missingRefResult.error);
  });

  it("enforces dual-key rate limiting on both email and reference", async () => {
    const fixedEmail = "rate.limit.email@example.com";
    for (let i = 0; i < 10; i++) {
      const res = await lookupPortalAction(
        { reference: `ST-MISSING-${i}`, email: fixedEmail },
        "en",
      );
      expect(res.success).toBe(false);
      expect(res.error).toBe(getMessages("en").portalNotFoundError);
    }

    const emailBlocked = await lookupPortalAction(
      { reference: "ST-MISSING-99", email: fixedEmail },
      "en",
    );
    expect(emailBlocked.success).toBe(false);
    expect(emailBlocked.error).toBe(getMessages("en").portalRateLimitError);

    // Now test reference key limit across 10 different emails
    const fixedRef = "ST-SHARED-REF-42";
    for (let i = 0; i < 10; i++) {
      const res = await lookupPortalAction(
        { reference: fixedRef, email: `probe.${i}@example.com` },
        "he",
      );
      expect(res.success).toBe(false);
      expect(res.error).toBe(getMessages("he").portalNotFoundError);
    }

    const refBlocked = await lookupPortalAction(
      { reference: fixedRef, email: "probe.final@example.com" },
      "he",
    );
    expect(refBlocked.success).toBe(false);
    expect(refBlocked.error).toBe(getMessages("he").portalRateLimitError);
  });
});

describe("Milestone 2: Guides Content, Home Links & Design System Compliance", () => {
  it("provides complete EN and HE guides content and links home guides cards to /guides anchors", () => {
    for (const locale of ["en", "he"] as const) {
      const guides = getGuidesContent(locale);
      expect(guides.toc.map((t) => t.id)).toEqual([
        "regions",
        "permits",
        "altitude",
        "packing",
        "kosher",
        "faq",
      ]);
      expect(guides.regions.items.length).toBeGreaterThanOrEqual(3);
      expect(guides.permits.items.length).toBeGreaterThanOrEqual(4);
      expect(guides.altitude.pillars.length).toBeGreaterThanOrEqual(4);
      expect(guides.packing.categories.length).toBeGreaterThanOrEqual(3);
      expect(guides.kosher.points.length).toBeGreaterThanOrEqual(4);
      expect(guides.faq.items.length).toBeGreaterThanOrEqual(6);

      const homeCopy = getHomeCopy(locale);
      expect(homeCopy.guides.items.map((item) => item.href)).toEqual([
        "/guides#regions",
        "/guides#permits",
        "/guides#packing",
      ]);
    }
  });

  it("contains zero amber, yellow, emerald, teal, or dark:bg-slate-900 classes in M2 public pages and components", () => {
    const m2Files = [
      "src/app/[locale]/trips/[slug]/page.tsx",
      "src/app/[locale]/quotes/[reference]/page.tsx",
      "src/features/quotes/components/quote-actions.tsx",
      "src/app/[locale]/booking/[reference]/page.tsx",
      "src/features/bookings/components/booking-checkout-client.tsx",
      "src/features/enquiries/components/enquiry-form-client.tsx",
      "src/features/portal/components/portal-lookup-client.tsx",
      "src/app/[locale]/portal/page.tsx",
      "src/app/[locale]/guides/page.tsx",
    ];

    for (const file of m2Files) {
      const content = readProjectFile(file);
      expect(content, `${file} must not use amber/yellow/emerald/teal`).not.toMatch(
        /\b(amber|yellow|emerald|teal)-\d+/i,
      );
      expect(content, `${file} must not use dark:bg-slate-900`).not.toContain(
        "dark:bg-slate-900",
      );
    }
  });
});
