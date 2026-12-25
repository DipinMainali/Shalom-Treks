import { afterAll, describe, expect, it } from "vitest";
import { hasAdminPermission } from "@/server/auth/rbac";
import {
  checkRateLimit,
  resetRateLimitsForTesting,
} from "@/server/security/rate-limit";
import { recordAdminAudit } from "@/server/db/repositories/audit-repository";
import { prisma } from "@/server/db/client";

describe("Admin RBAC, Audit Log & Rate Limiter", () => {
  const createdAuditIds: string[] = [];

  afterAll(async () => {
    resetRateLimitsForTesting();
    if (createdAuditIds.length > 0) {
      await prisma.adminAuditLog.deleteMany({
        where: { id: { in: createdAuditIds } },
      });
    }
  });

  it("enforces fine-grained RBAC permissions across staff roles", () => {
    expect(hasAdminPermission("ADMIN", "refunds:write")).toBe(true);
    expect(hasAdminPermission("ADMIN", "catalog:write")).toBe(true);

    expect(hasAdminPermission("FINANCE", "refunds:write")).toBe(true);
    expect(hasAdminPermission("FINANCE", "payments:write")).toBe(true);
    expect(hasAdminPermission("FINANCE", "catalog:write")).toBe(false);
    expect(hasAdminPermission("FINANCE", "enquiries:read")).toBe(false);
    expect(hasAdminPermission("FINANCE", "catalog:read")).toBe(false);

    expect(hasAdminPermission("CONTENT_MANAGER", "catalog:write")).toBe(true);
    expect(hasAdminPermission("CONTENT_MANAGER", "refunds:write")).toBe(false);
    expect(hasAdminPermission("CONTENT_MANAGER", "bookings:read")).toBe(false);

    expect(hasAdminPermission("VIEWER", "reports:read")).toBe(true);
    expect(hasAdminPermission("VIEWER", "audit:read")).toBe(false);
    expect(hasAdminPermission("VIEWER", "bookings:write")).toBe(false);
    expect(hasAdminPermission("UNKNOWN_ROLE", "reports:read")).toBe(false);
  });

  it("enforces sliding-window rate limits cleanly", () => {
    resetRateLimitsForTesting();
    const t0 = 1_700_000_000_000;

    expect(
      checkRateLimit({ key: "test-ip", limit: 2, windowMs: 60_000, now: t0 })
        .allowed,
    ).toBe(true);
    expect(
      checkRateLimit({
        key: "test-ip",
        limit: 2,
        windowMs: 60_000,
        now: t0 + 1000,
      }).allowed,
    ).toBe(true);

    const blocked = checkRateLimit({
      key: "test-ip",
      limit: 2,
      windowMs: 60_000,
      now: t0 + 2000,
    });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    // Resets once window expires
    const afterWindow = checkRateLimit({
      key: "test-ip",
      limit: 2,
      windowMs: 60_000,
      now: t0 + 61_000,
    });
    expect(afterWindow.allowed).toBe(true);
  });

  it("persists structured admin audit log entries in SQLite/Prisma", async () => {
    const entry = await recordAdminAudit({
      actorEmail: "ops@shalomtreks.com",
      actorRole: "OPERATIONS",
      action: "TEST_AUDIT_EVENT",
      entityType: "Quote",
      entityId: "QT-TEST-001",
      metadata: { customAdjustmentCents: -2500 },
    });

    expect(entry).not.toBeNull();
    expect(entry?.actorRole).toBe("OPERATIONS");
    expect(entry?.action).toBe("TEST_AUDIT_EVENT");
    if (entry) {
      createdAuditIds.push(entry.id);
    }
  });
});
