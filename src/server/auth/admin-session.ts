import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { fetchAdminMeFromRust } from "@/server/data/rust-admin-adapter";
import { ADMIN_ACCESS_COOKIE, verifyAdminAccessToken } from "./admin-tokens";
import { getSafeAdminReturnPath } from "./admin-redirect";
import {
  AdminPermission,
  AdminRole,
  hasAdminPermission,
  isAdminRole,
} from "./rbac";

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  role: AdminRole;
  sessionId: string;
  accessToken?: string;
}

export async function requireAdmin(
  locale: Locale,
  returnTo: string,
): Promise<AuthenticatedAdmin> {
  const safeReturnPath = getSafeAdminReturnPath(returnTo, locale);
  const loginUrl = `/${locale}/admin/login?next=${encodeURIComponent(safeReturnPath)}`;
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ADMIN_ACCESS_COOKIE)?.value;

  if (!accessToken) {
    redirect(loginUrl);
  }

  if (isBackendApiEnabled()) {
    try {
      const me = await fetchAdminMeFromRust(accessToken);
      if (!me || !isAdminRole(me.role)) {
        redirect(loginUrl);
      }
      return {
        id: me.id,
        email: me.email,
        role: me.role,
        sessionId: "remote",
        accessToken,
      };
    } catch {
      redirect(loginUrl);
    }
  }

  const claims = await verifyAdminAccessToken(accessToken);
  if (!claims) {
    redirect(loginUrl);
  }

  const session = await prisma.adminSession.findUnique({
    where: { id: claims.sessionId },
    include: { user: true },
  });

  if (
    !session ||
    session.userId !== claims.userId ||
    session.revokedAt ||
    session.expiresAt <= new Date() ||
    !session.user.isActive ||
    !isAdminRole(session.user.role)
  ) {
    redirect(loginUrl);
  }

  return {
    id: session.user.id,
    email: session.user.email,
    role: session.user.role,
    sessionId: session.id,
  };
}

export async function requireAdminRole(
  locale: Locale,
  returnTo: string,
  permission: AdminPermission,
): Promise<AuthenticatedAdmin> {
  const admin = await requireAdmin(locale, returnTo);
  if (!hasAdminPermission(admin.role, permission)) {
    redirect(`/${locale}/admin?denied=1`);
  }
  return admin;
}
