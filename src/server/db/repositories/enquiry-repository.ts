import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import {
  fetchAdminEnquiriesFromRust,
  patchAdminEnquiryInRust,
} from "@/server/data/rust-admin-adapter";

export interface CreateEnquiryInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry?: string;
  tripSlug?: string;
  tripTitle: string;
  travelersCount: number;
  preferredStartDate?: Date;
  flexibleDates?: boolean;
  customDurationDays?: number;
  selectedAddonSlugs?: string[];
  message?: string;
  source?: string;
}

export async function createEnquiry(input: CreateEnquiryInput) {
  const reference = `ENQ-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    Math.random() * 1000,
  )
    .toString()
    .padStart(3, "0")}`;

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

  return prisma.$transaction(async (tx) => {
    // Find or create customer by email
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
      // Keep phone updated
      customer = await tx.customer.update({
        where: { id: customer.id },
        data: {
          name: input.customerName.trim(),
          phone: input.customerPhone.trim(),
        },
      });
    }

    return tx.enquiry.create({
      data: {
        reference,
        customerId: customer.id,
        tripId,
        tripTitle: input.tripTitle,
        travelersCount: input.travelersCount,
        preferredStartDate: input.preferredStartDate,
        flexibleDates: input.flexibleDates ?? true,
        customDurationDays: input.customDurationDays,
        selectedAddonSlugs: input.selectedAddonSlugs
          ? JSON.stringify(input.selectedAddonSlugs)
          : null,
        message: input.message,
        source: input.source || "TRIP_BUILDER",
        status: "PENDING",
      },
      include: {
        customer: true,
        trip: true,
      },
    });
  });
}

export async function getAllEnquiries(statusFilter?: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    const list = await fetchAdminEnquiriesFromRust(token);
    return statusFilter ? list.filter((e) => e.status === statusFilter) : list;
  }
  return prisma.enquiry.findMany({
    where: {
      ...(statusFilter ? { status: statusFilter } : {}),
    },
    include: {
      customer: true,
      trip: true,
      quotes: {
        select: {
          id: true,
          reference: true,
          netTotalCents: true,
          status: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getEnquiryByReference(reference: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    const list = await fetchAdminEnquiriesFromRust(token);
    return list.find((e) => e.reference === reference) ?? null;
  }
  return prisma.enquiry.findUnique({
    where: { reference },
    include: {
      customer: true,
      trip: true,
      quotes: {
        include: {
          lineItems: true,
        },
        orderBy: { version: "desc" },
      },
    },
  });
}

export async function updateEnquiryStatus(reference: string, status: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    const updated = await patchAdminEnquiryInRust(token, reference, { status });
    return { reference, status: updated.status };
  }
  return prisma.enquiry.update({
    where: { reference },
    data: { status },
  });
}
