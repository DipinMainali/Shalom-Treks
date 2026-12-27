import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import { getGuestQuoteToken } from "@/server/auth/guest-tokens";
import { fetchQuoteFromRust } from "@/server/data/rust-public-adapter";
import { fetchAdminQuotesFromRust } from "@/server/data/rust-admin-adapter";
import { PriceCalculationResult } from "@/features/pricing/pricing-engine";

export interface CreateQuoteInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry?: string;
  tripSlug?: string;
  tripTitle: string;
  enquiryId?: string;
  departureId?: string;
  calculation: PriceCalculationResult;
  terms?: string;
  notes?: string;
  customAdjustmentCents?: number;
  validDays?: number;
}

export async function createQuoteSnapshot(input: CreateQuoteInput) {
  const reference = `ST-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    Math.random() * 1000,
  )
    .toString()
    .padStart(3, "0")}`;
  const now = new Date();
  const validUntil = new Date(
    now.getTime() + (input.validDays || 14) * 24 * 60 * 60 * 1000,
  );

  let tripId: string | null = null;
  if (input.tripSlug) {
    const trip = await prisma.trip.findUnique({
      where: { slug: input.tripSlug },
      select: { id: true },
    });
    if (trip) {
      tripId = trip.id;
    }
  }

  const customAdjustmentCents = input.customAdjustmentCents || 0;
  const netTotalCents = Math.max(
    0,
    input.calculation.netTotal.amountCents + customAdjustmentCents,
  );
  const perPersonCents = Math.round(
    netTotalCents / input.calculation.travelersCount,
  );

  return prisma.$transaction(async (tx) => {
    // Find or create customer
    let customer = await tx.customer.findFirst({
      where: { email: input.customerEmail.toLowerCase().trim() },
    });

    if (!customer) {
      customer = await tx.customer.create({
        data: {
          name: input.customerName.trim(),
          email: input.customerEmail.toLowerCase().trim(),
          phone: input.customerPhone.trim(),
          country: input.customerCountry || "Israel",
        },
      });
    } else {
      customer = await tx.customer.update({
        where: { id: customer.id },
        data: {
          name: input.customerName.trim(),
          phone: input.customerPhone.trim(),
        },
      });
    }

    const quote = await tx.quote.create({
      data: {
        reference,
        version: 1,
        customerId: customer.id,
        enquiryId: input.enquiryId || null,
        tripId,
        departureId: input.departureId || null,
        tripTitle: input.tripTitle,
        currency: input.calculation.currency,
        travelersCount: input.calculation.travelersCount,
        durationDays: input.calculation.durationDays,
        baseSubtotalCents: input.calculation.baseSubtotal.amountCents,
        addonsSubtotalCents: input.calculation.addonsSubtotal.amountCents,
        grossSubtotalCents: input.calculation.grossSubtotal.amountCents,
        discountPercent: input.calculation.groupDiscountPercent,
        discountAmountCents: input.calculation.totalDiscountAmount.amountCents,
        customAdjustmentCents,
        netTotalCents,
        perPersonCents,
        status: "ISSUED",
        terms:
          input.terms ||
          "Guaranteed locked pricing valid for 14 days. 20% deposit confirms mountain permit issuance and guide allocation.",
        notes: input.notes || null,
        pricingSnapshotJson: JSON.stringify({
          ruleVersion: input.calculation.ruleVersion,
          appliedRuleSummary: input.calculation.appliedRuleSummary,
          appliedRules: input.calculation.appliedRules,
          seasonalSurchargeCents: input.calculation.seasonalSurcharge.amountCents,
          localDiscountCents: input.calculation.localDiscountAmount.amountCents,
          promoDiscountCents: input.calculation.promoDiscountAmount.amountCents,
          groupDiscountCents: input.calculation.groupDiscountAmount.amountCents,
        }),
        validUntil,
      },
    });

    // Create line items
    for (const item of input.calculation.lineItems) {
      await tx.quoteLineItem.create({
        data: {
          quoteId: quote.id,
          label: item.label,
          type: item.type,
          quantity: item.quantity,
          unitPriceCents: item.unitPrice.amountCents,
          totalPriceCents: item.totalPrice.amountCents,
        },
      });
    }

    if (customAdjustmentCents !== 0) {
      await tx.quoteLineItem.create({
        data: {
          quoteId: quote.id,
          label:
            customAdjustmentCents < 0
              ? "Staff Courtesy Discount"
              : "Custom Service Adjustment",
          type: "MANUAL_ADJUSTMENT",
          quantity: 1,
          unitPriceCents: customAdjustmentCents,
          totalPriceCents: customAdjustmentCents,
        },
      });
    }

    // If enquiry exists, update status to QUOTED
    if (input.enquiryId) {
      await tx.enquiry.update({
        where: { id: input.enquiryId },
        data: { status: "QUOTED" },
      });
    }

    return quote;
  });
}

export async function getQuoteByReference(
  reference: string,
  tokenOverride?: string,
) {
  if (isBackendApiEnabled()) {
    const [quoteToken, adminAccessToken] = await Promise.all([
      tokenOverride ? Promise.resolve(tokenOverride) : getGuestQuoteToken(reference),
      getAdminAccessTokenFromCookies(),
    ]);
    return fetchQuoteFromRust(reference, { quoteToken, adminAccessToken });
  }
  return prisma.quote.findUnique({
    where: { reference },
    include: {
      customer: true,
      trip: {
        include: {
          destination: true,
        },
      },
      enquiry: true,
      lineItems: {
        orderBy: { createdAt: "asc" },
      },
    },
  });
}

export async function getAllQuotes(statusFilter?: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    const list = await fetchAdminQuotesFromRust(token);
    return statusFilter ? list.filter((q) => q.status === statusFilter) : list;
  }
  return prisma.quote.findMany({
    where: {
      ...(statusFilter ? { status: statusFilter } : {}),
    },
    include: {
      customer: true,
      trip: true,
      lineItems: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function acceptQuote(reference: string) {
  const quote = await prisma.quote.findUnique({
    where: { reference },
  });

  if (!quote) {
    throw new Error("Quote not found");
  }

  if (quote.status === "EXPIRED" || new Date() > quote.validUntil) {
    throw new Error(
      "This quotation has expired. Please request a refreshed quote.",
    );
  }

  return prisma.quote.update({
    where: { reference },
    data: {
      status: "ACCEPTED",
      acceptedAt: new Date(),
    },
    include: {
      customer: true,
    },
  });
}

export async function rejectQuote(reference: string, reason?: string) {
  const quote = await prisma.quote.findUnique({ where: { reference } });
  if (!quote) {
    throw new Error("Quote not found");
  }
  if (quote.status === "ACCEPTED") {
    throw new Error("An accepted quote cannot be rejected");
  }

  return prisma.quote.update({
    where: { reference },
    data: {
      status: "REJECTED",
      rejectionReason: reason?.trim() || null,
    },
    include: { customer: true },
  });
}

export async function requestQuoteChanges(reference: string, note: string) {
  const quote = await prisma.quote.findUnique({ where: { reference } });
  if (!quote) {
    throw new Error("Quote not found");
  }
  if (quote.status === "ACCEPTED") {
    throw new Error("An accepted quote cannot be changed");
  }

  return prisma.quote.update({
    where: { reference },
    data: {
      status: "CHANGES_REQUESTED",
      changeRequestNote: note.trim(),
    },
    include: { customer: true },
  });
}

export async function createRevisedQuoteVersion(params: {
  existingQuoteReference: string;
  notes?: string;
  terms?: string;
  customAdjustmentCents?: number;
}) {
  const existingQuote = await prisma.quote.findUnique({
    where: { reference: params.existingQuoteReference },
    include: {
      lineItems: true,
    },
  });

  if (!existingQuote) {
    throw new Error("Original quote not found");
  }

  const newReference = `ST-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    Math.random() * 1000,
  )
    .toString()
    .padStart(3, "0")}`;
  const now = new Date();
  const validUntil = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
  const adjustment =
    params.customAdjustmentCents ?? existingQuote.customAdjustmentCents;
  const netTotalCents = Math.max(
    0,
    existingQuote.grossSubtotalCents -
      existingQuote.discountAmountCents +
      adjustment,
  );
  const perPersonCents = Math.round(
    netTotalCents / existingQuote.travelersCount,
  );

  return prisma.$transaction(async (tx) => {
    if (
      existingQuote.status === "ISSUED" ||
      existingQuote.status === "CHANGES_REQUESTED"
    ) {
      await tx.quote.update({
        where: { id: existingQuote.id },
        data: { status: "SUPERSEDED" },
      });
    }

    const revisedQuote = await tx.quote.create({
      data: {
        reference: newReference,
        version: existingQuote.version + 1,
        parentQuoteId: existingQuote.id,
        customerId: existingQuote.customerId,
        enquiryId: existingQuote.enquiryId,
        tripId: existingQuote.tripId,
        departureId: existingQuote.departureId,
        tripTitle: existingQuote.tripTitle,
        currency: existingQuote.currency,
        travelersCount: existingQuote.travelersCount,
        durationDays: existingQuote.durationDays,
        baseSubtotalCents: existingQuote.baseSubtotalCents,
        addonsSubtotalCents: existingQuote.addonsSubtotalCents,
        grossSubtotalCents: existingQuote.grossSubtotalCents,
        discountPercent: existingQuote.discountPercent,
        discountAmountCents: existingQuote.discountAmountCents,
        customAdjustmentCents: adjustment,
        netTotalCents,
        perPersonCents,
        status: "ISSUED",
        terms: params.terms || existingQuote.terms,
        notes: params.notes || existingQuote.notes,
        pricingSnapshotJson: existingQuote.pricingSnapshotJson,
        validUntil,
      },
    });

    for (const item of existingQuote.lineItems) {
      if (item.type !== "MANUAL_ADJUSTMENT") {
        await tx.quoteLineItem.create({
          data: {
            quoteId: revisedQuote.id,
            label: item.label,
            type: item.type,
            quantity: item.quantity,
            unitPriceCents: item.unitPriceCents,
            totalPriceCents: item.totalPriceCents,
          },
        });
      }
    }

    if (adjustment !== 0) {
      await tx.quoteLineItem.create({
        data: {
          quoteId: revisedQuote.id,
          label:
            adjustment < 0
              ? "Staff Courtesy Discount"
              : "Custom Service Adjustment",
          type: "MANUAL_ADJUSTMENT",
          quantity: 1,
          unitPriceCents: adjustment,
          totalPriceCents: adjustment,
        },
      });
    }

    return revisedQuote;
  });
}
