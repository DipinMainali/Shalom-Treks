import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { subscribeNewsletterToRust } from "@/server/data/rust-public-adapter";

export async function upsertNewsletterSubscription(input: {
  email: string;
  locale: "en" | "he";
}) {
  if (isBackendApiEnabled()) {
    return subscribeNewsletterToRust({
      email: input.email,
      locale: input.locale,
      source: "web_footer",
    });
  }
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
