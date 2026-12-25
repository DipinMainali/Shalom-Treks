import "server-only";
import { prisma } from "@/server/db/client";

export async function upsertNewsletterSubscription(input: {
  email: string;
  locale: "en" | "he";
}) {
  return prisma.newsletterSubscription.upsert({
    where: { email: input.email },
    update: { locale: input.locale, status: "SUBSCRIBED" },
    create: {
      email: input.email,
      locale: input.locale,
      status: "SUBSCRIBED",
    },
  });
}
