import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  ADMIN_REFRESH_COOKIE,
  ADMIN_REFRESH_TTL_SECONDS,
  createAdminAccessToken,
  createAdminRefreshToken,
  hashAdminRefreshToken,
} from "@/server/auth/admin-tokens";
import {
  clearAdminAuthCookies,
  setAdminAuthCookies,
} from "@/server/auth/admin-cookies";
import { isSameOriginRequest } from "@/server/auth/admin-origin";
import { isAdminRole } from "@/server/auth/rbac";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { refreshAdminInRust } from "@/server/data/rust-admin-adapter";
import {
  getAdminSessionByRefreshHash,
  rotateAdminSession,
} from "@/server/db/repositories/admin-auth-repository";

function unauthorizedResponse() {
  const response = NextResponse.json(
    { error: "Unauthorized" },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  );
  clearAdminAuthCookies(response.cookies);
  return response;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(ADMIN_REFRESH_COOKIE)?.value;
  if (!refreshToken) {
    return unauthorizedResponse();
  }

  if (isBackendApiEnabled()) {
    try {
      const rotated = await refreshAdminInRust(refreshToken);
      const response = NextResponse.json({ success: true });
      setAdminAuthCookies(
        response.cookies,
        rotated.access_token,
        rotated.refresh_token,
      );
      response.headers.set("Cache-Control", "no-store");
      return response;
    } catch {
      return unauthorizedResponse();
    }
  }

  try {
    const now = new Date();
    const currentRefreshTokenHash = hashAdminRefreshToken(refreshToken);
    const currentSession = await getAdminSessionByRefreshHash(
      currentRefreshTokenHash,
    );

    if (
      !currentSession ||
      currentSession.revokedAt ||
      currentSession.expiresAt <= now ||
      !currentSession.user.isActive ||
      !isAdminRole(currentSession.user.role)
    ) {
      return unauthorizedResponse();
    }

    const nextSessionId = randomUUID();
    const nextRefreshToken = createAdminRefreshToken();
    const nextRefreshTokenHash = hashAdminRefreshToken(nextRefreshToken);
    const accessToken = await createAdminAccessToken({
      userId: currentSession.userId,
      sessionId: nextSessionId,
      role: currentSession.user.role,
    });
    const nextExpiresAt = new Date(
      now.getTime() + ADMIN_REFRESH_TTL_SECONDS * 1000,
    );

    const rotated = await rotateAdminSession({
      currentSessionId: currentSession.id,
      currentRefreshTokenHash,
      nextSessionId,
      nextRefreshTokenHash,
      nextExpiresAt,
      now,
    });

    if (!rotated) {
      return unauthorizedResponse();
    }

    const response = NextResponse.json({ success: true });
    setAdminAuthCookies(response.cookies, accessToken, nextRefreshToken);
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Admin session refresh failed.", error);
    return NextResponse.json(
      { error: "Session refresh failed" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
