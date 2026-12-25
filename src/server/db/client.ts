import "server-only";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";
import { env } from "@/lib/env";

const PRISMA_SCHEMA_VERSION = 2;

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
  prismaSchemaVersion?: number;
};

function createPrismaClient() {
  const adapter = new PrismaBetterSqlite3({ url: env.DATABASE_URL });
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
      "adminAuditLog" in client,
  );
}

export const prisma = hasCurrentSchema(globalForPrisma.prisma)
  ? globalForPrisma.prisma
  : createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.prismaSchemaVersion = PRISMA_SCHEMA_VERSION;
}
