import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import {
  fetchAdminCustomerDetailFromRust,
  fetchAdminCustomersFromRust,
} from "@/server/data/rust-admin-adapter";

export async function getAllCustomersWithStats(
  search?: string,
  limit = 200,
) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminCustomersFromRust(token, search, limit, 0);
  }
  const q = search?.trim();
  const safeTake = Math.min(Math.max(1, Math.trunc(limit)), 500);
  const customers = await prisma.customer.findMany({
    where: q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
            { phone: { contains: q } },
          ],
        }
      : undefined,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      country: true,
      createdAt: true,
      enquiries: {
        select: { id: true, reference: true, status: true, createdAt: true },
        orderBy: { createdAt: "desc" },
      },
      quotes: {
        select: { id: true, reference: true, status: true, netTotalCents: true },
        orderBy: { createdAt: "desc" },
      },
      bookings: {
        select: {
          id: true,
          reference: true,
          status: true,
          paidAmountCents: true,
          balanceDueCents: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { createdAt: "desc" },
    take: safeTake,
  });

  return customers.map((c) => ({
    ...c,
    totalPaidCents: c.bookings.reduce((sum, b) => sum + b.paidAmountCents, 0),
    totalOutstandingCents: c.bookings
      .filter((b) => b.status !== "CANCELLED")
      .reduce((sum, b) => sum + b.balanceDueCents, 0),
  }));
}

export async function getCustomerById(id: string) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminCustomerDetailFromRust(token, id);
  }
  return prisma.customer.findUnique({
    where: { id },
    include: {
      enquiries: { orderBy: { createdAt: "desc" } },
      quotes: { orderBy: { createdAt: "desc" } },
      bookings: { orderBy: { createdAt: "desc" } },
    },
  });
}
