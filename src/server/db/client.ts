import "server-only";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";
import { getServerEnv } from "@/lib/env";

const PRISMA_SCHEMA_VERSION = 3;

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
  prismaSchemaVersion?: number;
};

function createPrismaClient(): PrismaClient {
  const { DATABASE_URL } = getServerEnv();
  const adapter = new PrismaBetterSqlite3({ url: DATABASE_URL });
  return new PrismaClient({ adapter });
}

function hasCurrentSchema(
  client: PrismaClient | undefined,
): client is PrismaClient {
  return Boolean(
    client &&
      globalForPrisma.prismaSchemaVersion === PRISMA_SCHEMA_VERSION &&
      "departure" in client &&
      "pricingRule" in client &&
      "adminAuditLog" in client &&
      "seoMetadata" in client,
  );
}

export function getPrismaClient(): PrismaClient {
  const current = hasCurrentSchema(globalForPrisma.prisma)
    ? globalForPrisma.prisma
    : createPrismaClient();

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = current;
    globalForPrisma.prismaSchemaVersion = PRISMA_SCHEMA_VERSION;
  } else if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = current;
    globalForPrisma.prismaSchemaVersion = PRISMA_SCHEMA_VERSION;
  }

  return current;
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
