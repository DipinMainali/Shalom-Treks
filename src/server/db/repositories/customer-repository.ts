import "server-only";
import { prisma } from "@/server/db/client";

export async function getAllCustomersWithStats(
  search?: string,
  limit = 200,
) {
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
  return prisma.customer.findUnique({
    where: { id },
    include: {
      enquiries: { orderBy: { createdAt: "desc" } },
      quotes: { orderBy: { createdAt: "desc" } },
      bookings: { orderBy: { createdAt: "desc" } },
    },
  });
}
