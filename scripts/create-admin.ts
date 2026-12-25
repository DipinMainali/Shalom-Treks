import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { z } from "zod";
import { hashAdminPassword } from "../src/server/auth/admin-password";

const credentialsSchema = z.object({
  databaseUrl: z.string().regex(/^file:/),
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  password: z.string().min(14).max(128),
});

async function main() {
  const parsed = credentialsSchema.safeParse({
    databaseUrl: process.env.DATABASE_URL,
    email: process.env.ADMIN_BOOTSTRAP_EMAIL,
    password: process.env.ADMIN_BOOTSTRAP_PASSWORD,
  });

  if (!parsed.success) {
    console.error(
      "Set DATABASE_URL, ADMIN_BOOTSTRAP_EMAIL, and an ADMIN_BOOTSTRAP_PASSWORD of at least 14 characters.",
    );
    process.exitCode = 1;
    return;
  }

  const adapter = new PrismaBetterSqlite3({ url: parsed.data.databaseUrl });
  const prisma = new PrismaClient({ adapter });

  try {
    const existing = await prisma.adminUser.findUnique({
      where: { email: parsed.data.email },
      select: { id: true },
    });

    if (existing) {
      console.error("An administrator with that email already exists.");
      process.exitCode = 1;
      return;
    }

    await prisma.adminUser.create({
      data: {
        email: parsed.data.email,
        passwordHash: await hashAdminPassword(parsed.data.password),
      },
    });
    console.info("Administrator account created.");
  } finally {
    await prisma.$disconnect();
  }
}

void main().catch((error: unknown) => {
  console.error("Administrator bootstrap failed.", error);
  process.exitCode = 1;
});
