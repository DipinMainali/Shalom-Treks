import "server-only";
import { prisma } from "@/server/db/client";

const LOGIN_ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_ATTEMPT_RETENTION_MS = 24 * 60 * 60 * 1000;

export async function cleanupOldAdminLoginAttempts(now = new Date()) {
  const cutoff = new Date(now.getTime() - LOGIN_ATTEMPT_RETENTION_MS);
  await prisma.adminLoginAttempt.deleteMany({
    where: { attemptedAt: { lt: cutoff } },
  });
}

export async function countRecentFailedAdminLogins(
  email: string,
  now = new Date(),
) {
  const cutoff = new Date(now.getTime() - LOGIN_ATTEMPT_WINDOW_MS);
  return prisma.adminLoginAttempt.count({
    where: {
      email,
      successful: false,
      attemptedAt: { gte: cutoff },
    },
  });
}

export async function recordAdminLoginAttempt(
  email: string,
  successful: boolean,
) {
  await prisma.adminLoginAttempt.create({
    data: { email, successful },
  });
}

export async function clearFailedAdminLogins(email: string) {
  await prisma.adminLoginAttempt.deleteMany({
    where: { email, successful: false },
  });
}

export async function getAdminUserByEmail(email: string) {
  return prisma.adminUser.findUnique({ where: { email } });
}

export async function createAdminSession({
  id,
  userId,
  refreshTokenHash,
  expiresAt,
}: {
  id: string;
  userId: string;
  refreshTokenHash: string;
  expiresAt: Date;
}) {
  return prisma.adminSession.create({
    data: { id, userId, refreshTokenHash, expiresAt },
  });
}

export async function getAdminSessionByRefreshHash(refreshTokenHash: string) {
  return prisma.adminSession.findUnique({
    where: { refreshTokenHash },
    include: { user: true },
  });
}

export async function rotateAdminSession({
  currentSessionId,
  currentRefreshTokenHash,
  nextSessionId,
  nextRefreshTokenHash,
  nextExpiresAt,
  now,
}: {
  currentSessionId: string;
  currentRefreshTokenHash: string;
  nextSessionId: string;
  nextRefreshTokenHash: string;
  nextExpiresAt: Date;
  now: Date;
}) {
  return prisma.$transaction(async (transaction) => {
    const update = await transaction.adminSession.updateMany({
      where: {
        id: currentSessionId,
        refreshTokenHash: currentRefreshTokenHash,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: {
        revokedAt: now,
        lastUsedAt: now,
        replacedBySessionId: nextSessionId,
      },
    });

    if (update.count !== 1) {
      return false;
    }

    await transaction.adminSession.create({
      data: {
        id: nextSessionId,
        userId: (
          await transaction.adminSession.findUniqueOrThrow({
            where: { id: currentSessionId },
            select: { userId: true },
          })
        ).userId,
        refreshTokenHash: nextRefreshTokenHash,
        expiresAt: nextExpiresAt,
      },
    });

    return true;
  });
}

export async function revokeAdminSession(sessionId: string) {
  await prisma.adminSession.updateMany({
    where: { id: sessionId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}
