import "server-only";

export const ADMIN_ROLES = [
  "ADMIN",
  "CONTENT_MANAGER",
  "PRICING_MANAGER",
  "OPERATIONS",
  "FINANCE",
  "VIEWER",
] as const;

export type AdminRole = (typeof ADMIN_ROLES)[number];

export type AdminPermission =
  | "enquiries:read"
  | "enquiries:write"
  | "quotes:read"
  | "quotes:write"
  | "bookings:read"
  | "bookings:write"
  | "payments:write"
  | "refunds:write"
  | "catalog:read"
  | "catalog:write"
  | "pricing:write"
  | "seo:read"
  | "seo:write"
  | "customers:read"
  | "messages:read"
  | "reports:read"
  | "audit:read";

const ROLE_PERMISSIONS: Record<AdminRole, ReadonlySet<AdminPermission>> = {
  ADMIN: new Set<AdminPermission>([
    "enquiries:read",
    "enquiries:write",
    "quotes:read",
    "quotes:write",
    "bookings:read",
    "bookings:write",
    "payments:write",
    "refunds:write",
    "catalog:read",
    "catalog:write",
    "pricing:write",
    "seo:read",
    "seo:write",
    "customers:read",
    "messages:read",
    "reports:read",
    "audit:read",
  ]),
  CONTENT_MANAGER: new Set<AdminPermission>([
    "catalog:read",
    "catalog:write",
    "seo:read",
    "seo:write",
    "enquiries:read",
    "reports:read",
  ]),
  PRICING_MANAGER: new Set<AdminPermission>([
    "catalog:read",
    "pricing:write",
    "seo:read",
    "quotes:read",
    "quotes:write",
    "enquiries:read",
    "reports:read",
  ]),
  OPERATIONS: new Set<AdminPermission>([
    "enquiries:read",
    "enquiries:write",
    "quotes:read",
    "quotes:write",
    "bookings:read",
    "bookings:write",
    "catalog:read",
    "seo:read",
    "customers:read",
    "messages:read",
    "reports:read",
  ]),
  FINANCE: new Set<AdminPermission>([
    "quotes:read",
    "bookings:read",
    "payments:write",
    "refunds:write",
    "customers:read",
    "reports:read",
    "audit:read",
  ]),
  VIEWER: new Set<AdminPermission>([
    "enquiries:read",
    "quotes:read",
    "bookings:read",
    "catalog:read",
    "seo:read",
    "customers:read",
    "messages:read",
    "reports:read",
  ]),
};

export function isAdminRole(role: string): role is AdminRole {
  return (ADMIN_ROLES as readonly string[]).includes(role);
}

export function hasAdminPermission(
  role: string,
  permission: AdminPermission,
): boolean {
  if (!isAdminRole(role)) {
    return false;
  }
  return ROLE_PERMISSIONS[role].has(permission);
}
