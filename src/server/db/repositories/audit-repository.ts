import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import { fetchAdminAuditLogsFromRust } from "@/server/data/rust-admin-adapter";

export interface RecordAdminAuditInput {
  actorUserId?: string | null;
  actorEmail: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
}

export async function recordAdminAudit(input: RecordAdminAuditInput) {
  if (isBackendApiEnabled()) {
    // Authoritative audit logs are written server-side by the Rust backend.
    return null;
  }
  try {
    return await prisma.adminAuditLog.create({
      data: {
        actorUserId: input.actorUserId ?? null,
        actorEmail: input.actorEmail,
        actorRole: input.actorRole,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId,
        metadataJson: input.metadata ? JSON.stringify(input.metadata) : null,
      },
    });
  } catch (error) {
    console.error("[AdminAuditLog:Error]", error);
    return null;
  }
}

export async function getRecentAuditLogs(limit = 50) {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) throw new Error("Admin authentication required");
    return fetchAdminAuditLogsFromRust(token, limit, 0);
  }
  return prisma.adminAuditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
