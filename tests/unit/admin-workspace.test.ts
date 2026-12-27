import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_COPY, getAdminCopy } from "@/features/admin/admin-copy";
import { ADMIN_ROLES, hasAdminPermission } from "@/server/auth/rbac";

const mockRedirect = vi.hoisted(() =>
  vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
);
const mockCookies = vi.hoisted(() => vi.fn());
const mockVerifyAdminAccessToken = vi.hoisted(() => vi.fn());

const mockPrisma = vi.hoisted(() => ({
  adminSession: {
    findUnique: vi.fn(),
  },
  enquiry: {
    count: vi.fn(),
    findMany: vi.fn(),
  },
  quote: {
    count: vi.fn(),
    findMany: vi.fn(),
    aggregate: vi.fn(),
  },
  booking: {
    count: vi.fn(),
    findMany: vi.fn(),
    aggregate: vi.fn(),
  },
  trip: {
    count: vi.fn(),
  },
  departure: {
    count: vi.fn(),
    findMany: vi.fn(),
  },
  pricingRule: {
    count: vi.fn(),
  },
  analyticsEvent: {
    count: vi.fn(),
  },
  adminAuditLog: {
    findMany: vi.fn(),
  },
}));

vi.mock("next/navigation", () => ({
  redirect: mockRedirect,
}));

vi.mock("next/headers", () => ({
  cookies: mockCookies,
}));

vi.mock("@/server/auth/admin-tokens", () => ({
  ADMIN_ACCESS_COOKIE: "st_admin_access",
  verifyAdminAccessToken: mockVerifyAdminAccessToken,
}));

vi.mock("@/server/db/client", () => ({
  prisma: mockPrisma,
}));

import { getAdminOverviewData } from "@/server/db/repositories/admin-overview-repository";
import { requireAdminRole } from "@/server/auth/admin-session";

function collectLeafPaths(obj: unknown, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === "object" && !Array.isArray(v)) {
        Object.assign(out, collectLeafPaths(v, next));
      } else {
        out[next] = String(v);
      }
    }
  }
  return out;
}

describe("Admin Workspace: Copy, RBAC Overview Gating & Design Tokens", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPrisma.enquiry.count.mockResolvedValue(3);
    mockPrisma.enquiry.findMany.mockResolvedValue([]);
    mockPrisma.quote.count.mockResolvedValue(4);
    mockPrisma.quote.findMany.mockResolvedValue([]);
    mockPrisma.quote.aggregate.mockResolvedValue({
      _sum: { netTotalCents: 250000 },
    });
    mockPrisma.booking.count.mockResolvedValue(2);
    mockPrisma.booking.findMany.mockResolvedValue([]);
    mockPrisma.booking.aggregate.mockResolvedValue({
      _sum: { paidAmountCents: 120000, balanceDueCents: 80000 },
    });
    mockPrisma.trip.count.mockResolvedValue(6);
    mockPrisma.departure.count.mockResolvedValue(5);
    mockPrisma.departure.findMany.mockResolvedValue([]);
    mockPrisma.pricingRule.count.mockResolvedValue(3);
    mockPrisma.analyticsEvent.count.mockResolvedValue(42);
    mockPrisma.adminAuditLog.findMany.mockResolvedValue([]);
  });

  it("maintains 100% EN/HE dictionary key parity and non-empty strings", () => {
    const enLeaves = collectLeafPaths(ADMIN_COPY.en);
    const heLeaves = collectLeafPaths(ADMIN_COPY.he);

    expect(Object.keys(heLeaves).sort()).toEqual(Object.keys(enLeaves).sort());

    for (const [key, value] of Object.entries(enLeaves)) {
      expect(value.trim().length, `EN key "${key}" must not be empty`).toBeGreaterThan(0);
    }
    for (const [key, value] of Object.entries(heLeaves)) {
      expect(value.trim().length, `HE key "${key}" must not be empty`).toBeGreaterThan(0);
    }

    for (const role of ADMIN_ROLES) {
      expect(getAdminCopy("en").nav.roleLabels[role]).toBeTruthy();
      expect(getAdminCopy("he").nav.roleLabels[role]).toBeTruthy();
    }
  });

  it("never queries unauthorized DB slices in getAdminOverviewData", async () => {
    const contentManagerData = await getAdminOverviewData({
      canReadEnquiries: hasAdminPermission("CONTENT_MANAGER", "enquiries:read"),
      canReadQuotes: hasAdminPermission("CONTENT_MANAGER", "quotes:read"),
      canReadBookings: hasAdminPermission("CONTENT_MANAGER", "bookings:read"),
      canReadCatalog: hasAdminPermission("CONTENT_MANAGER", "catalog:read"),
      canReadReports: hasAdminPermission("CONTENT_MANAGER", "reports:read"),
      canReadAudit: hasAdminPermission("CONTENT_MANAGER", "audit:read"),
    });

    expect(contentManagerData.enquiries).not.toBeNull();
    expect(contentManagerData.catalog).not.toBeNull();
    expect(contentManagerData.reports).not.toBeNull();
    expect(contentManagerData.quotes).toBeNull();
    expect(contentManagerData.bookings).toBeNull();
    expect(contentManagerData.audit).toBeNull();
    expect(mockPrisma.quote.findMany).not.toHaveBeenCalled();
    expect(mockPrisma.booking.findMany).not.toHaveBeenCalled();
    expect(mockPrisma.adminAuditLog.findMany).not.toHaveBeenCalled();

    vi.clearAllMocks();

    const financeData = await getAdminOverviewData({
      canReadEnquiries: hasAdminPermission("FINANCE", "enquiries:read"),
      canReadQuotes: hasAdminPermission("FINANCE", "quotes:read"),
      canReadBookings: hasAdminPermission("FINANCE", "bookings:read"),
      canReadCatalog: hasAdminPermission("FINANCE", "catalog:read"),
      canReadReports: hasAdminPermission("FINANCE", "reports:read"),
      canReadAudit: hasAdminPermission("FINANCE", "audit:read"),
    });

    expect(financeData.enquiries).toBeNull();
    expect(financeData.catalog).toBeNull();
    expect(financeData.quotes).not.toBeNull();
    expect(financeData.bookings).not.toBeNull();
    expect(financeData.reports).not.toBeNull();
    expect(financeData.audit).not.toBeNull();
    expect(mockPrisma.enquiry.count).not.toHaveBeenCalled();
    expect(mockPrisma.enquiry.findMany).not.toHaveBeenCalled();
    expect(mockPrisma.trip.count).not.toHaveBeenCalled();
    expect(mockPrisma.departure.findMany).not.toHaveBeenCalled();

    vi.clearAllMocks();

    const noAccessData = await getAdminOverviewData({
      canReadEnquiries: false,
      canReadQuotes: false,
      canReadBookings: false,
      canReadCatalog: false,
      canReadReports: false,
      canReadAudit: false,
    });

    expect(noAccessData).toEqual({
      enquiries: null,
      quotes: null,
      bookings: null,
      catalog: null,
      reports: null,
      audit: null,
    });
    expect(mockPrisma.analyticsEvent.count).not.toHaveBeenCalled();
    expect(mockPrisma.booking.aggregate).not.toHaveBeenCalled();
    expect(mockPrisma.quote.aggregate).not.toHaveBeenCalled();
  });

  it("gates overview slices accurately across all 6 staff roles", async () => {
    const expectedByRole = {
      ADMIN: {
        enquiries: true,
        quotes: true,
        bookings: true,
        catalog: true,
        reports: true,
        audit: true,
      },
      CONTENT_MANAGER: {
        enquiries: true,
        quotes: false,
        bookings: false,
        catalog: true,
        reports: true,
        audit: false,
      },
      PRICING_MANAGER: {
        enquiries: true,
        quotes: true,
        bookings: false,
        catalog: true,
        reports: true,
        audit: false,
      },
      OPERATIONS: {
        enquiries: true,
        quotes: true,
        bookings: true,
        catalog: true,
        reports: true,
        audit: false,
      },
      FINANCE: {
        enquiries: false,
        quotes: true,
        bookings: true,
        catalog: false,
        reports: true,
        audit: true,
      },
      VIEWER: {
        enquiries: true,
        quotes: true,
        bookings: true,
        catalog: true,
        reports: true,
        audit: false,
      },
    } as const;

    for (const role of ADMIN_ROLES) {
      const data = await getAdminOverviewData({
        canReadEnquiries: hasAdminPermission(role, "enquiries:read"),
        canReadQuotes: hasAdminPermission(role, "quotes:read"),
        canReadBookings: hasAdminPermission(role, "bookings:read"),
        canReadCatalog: hasAdminPermission(role, "catalog:read"),
        canReadReports: hasAdminPermission(role, "reports:read"),
        canReadAudit: hasAdminPermission(role, "audit:read"),
      });
      const expected = expectedByRole[role];
      expect(Boolean(data.enquiries), `${role}.enquiries`).toBe(expected.enquiries);
      expect(Boolean(data.quotes), `${role}.quotes`).toBe(expected.quotes);
      expect(Boolean(data.bookings), `${role}.bookings`).toBe(expected.bookings);
      expect(Boolean(data.catalog), `${role}.catalog`).toBe(expected.catalog);
      expect(Boolean(data.reports), `${role}.reports`).toBe(expected.reports);
      expect(Boolean(data.audit), `${role}.audit`).toBe(expected.audit);
    }
  });

  it("contains zero legacy amber/yellow/emerald/teal or dark:bg-slate-900 classes across admin pages and modals", () => {
    const root = process.cwd();
    const adminFiles = [
      "src/components/layout/admin-nav.tsx",
      "src/components/layout/admin-shell.tsx",
      "src/components/layout/admin-sidebar-client.tsx",
      "src/app/[locale]/admin/page.tsx",
      "src/app/[locale]/admin/enquiries/page.tsx",
      "src/app/[locale]/admin/quotes/page.tsx",
      "src/app/[locale]/admin/bookings/page.tsx",
      "src/app/[locale]/admin/catalog/page.tsx",
      "src/app/[locale]/admin/seo/page.tsx",
      "src/app/[locale]/admin/customers/page.tsx",
      "src/app/[locale]/admin/messages/page.tsx",
      "src/app/[locale]/admin/reports/page.tsx",
      "src/features/admin-seo/components/seo-manager-client.tsx",
      "src/features/enquiries/components/admin-enquiry-actions.tsx",
      "src/features/quotes/components/staff-revise-modal.tsx",
      "src/features/bookings/components/staff-payment-modal.tsx",
      "src/features/bookings/components/staff-booking-actions.tsx",
      "src/features/admin-catalog/components/catalog-manager-client.tsx",
      "src/features/analytics/components/reports-export-client.tsx",
    ];

    const forbiddenColorRegex = /\b(?:amber|yellow|emerald|teal)-\d+/i;

    for (const relPath of adminFiles) {
      const content = fs.readFileSync(path.join(root, relPath), "utf8");
      expect(
        forbiddenColorRegex.test(content),
        `Legacy color token found in ${relPath}`,
      ).toBe(false);
      expect(
        content.includes("dark:bg-slate-900"),
        `Legacy dark:bg-slate-900 found in ${relPath}`,
      ).toBe(false);
    }
  });

  it("deduplicates admin table queries and fixes the reports audit grid span", () => {
    const root = process.cwd();

    const enquiriesSrc = fs.readFileSync(
      path.join(root, "src/app/[locale]/admin/enquiries/page.tsx"),
      "utf8",
    );
    expect(enquiriesSrc.match(/getAllEnquiries\(/g)?.length).toBe(1);

    const quotesSrc = fs.readFileSync(
      path.join(root, "src/app/[locale]/admin/quotes/page.tsx"),
      "utf8",
    );
    expect(quotesSrc.match(/getAllQuotes\(/g)?.length).toBe(1);

    const bookingsSrc = fs.readFileSync(
      path.join(root, "src/app/[locale]/admin/bookings/page.tsx"),
      "utf8",
    );
    expect(bookingsSrc.match(/getAllBookings\(/g)?.length).toBe(1);

    const reportsSrc = fs.readFileSync(
      path.join(root, "src/app/[locale]/admin/reports/page.tsx"),
      "utf8",
    );
    expect(reportsSrc).not.toContain("lg:col-span-2");
    expect(reportsSrc).toContain("lg:col-span-12");
    expect(reportsSrc).toContain("canReadAudit");
  });

  it("redirects denied requireAdminRole checks to the role-gated overview with ?denied=1", async () => {
    mockCookies.mockResolvedValue({
      get: (name: string) =>
        name === "st_admin_access" ? { value: "valid-token" } : undefined,
    });
    mockVerifyAdminAccessToken.mockResolvedValue({
      userId: "user-fin-1",
      sessionId: "sess-fin-1",
      role: "FINANCE",
    });
    mockPrisma.adminSession.findUnique.mockResolvedValue({
      id: "sess-fin-1",
      userId: "user-fin-1",
      revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
      user: {
        id: "user-fin-1",
        email: "finance@shalomtreks.com",
        role: "FINANCE",
        isActive: true,
      },
    });

    await expect(
      requireAdminRole("he", "/he/admin/enquiries", "enquiries:read"),
    ).rejects.toThrow("NEXT_REDIRECT:/he/admin?denied=1");
    expect(mockRedirect).toHaveBeenCalledWith("/he/admin?denied=1");

    mockRedirect.mockClear();
    const allowed = await requireAdminRole(
      "en",
      "/en/admin/bookings",
      "bookings:read",
    );
    expect(allowed.role).toBe("FINANCE");
    expect(mockRedirect).not.toHaveBeenCalled();
  });
});
