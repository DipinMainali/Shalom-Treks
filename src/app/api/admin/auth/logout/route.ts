import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  ADMIN_ACCESS_COOKIE,
  ADMIN_REFRESH_COOKIE,
  hashAdminRefreshToken,
  verifyAdminAccessToken,
} from "@/server/auth/admin-tokens";
import { clearAdminAuthCookies } from "@/server/auth/admin-cookies";
import { isSameOriginRequest } from "@/server/auth/admin-origin";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { logoutAdminInRust } from "@/server/data/rust-admin-adapter";
import {
  getAdminSessionByRefreshHash,
  revokeAdminSession,
} from "@/server/db/repositories/admin-auth-repository";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get(ADMIN_REFRESH_COOKIE)?.value;
    const accessToken = cookieStore.get(ADMIN_ACCESS_COOKIE)?.value;

    if (isBackendApiEnabled()) {
      if (accessToken) {
        try {
          await logoutAdminInRust(accessToken);
        } catch {
          // Best-effort remote revoke; always clear browser cookies.
        }
      }
      const response = new NextResponse(null, { status: 204 });
      clearAdminAuthCookies(response.cookies);
      response.headers.set("Cache-Control", "no-store");
      return response;
    }

    const sessionByRefresh = refreshToken
      ? await getAdminSessionByRefreshHash(hashAdminRefreshToken(refreshToken))
      : null;
    const accessClaims = accessToken
      ? await verifyAdminAccessToken(accessToken)
      : null;
    const sessionId = sessionByRefresh?.id ?? accessClaims?.sessionId;

    if (sessionId) {
      await revokeAdminSession(sessionId);
    }

    const response = new NextResponse(null, { status: 204 });
    clearAdminAuthCookies(response.cookies);
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Admin sign-out failed.", error);
    return NextResponse.json(
      { error: "Sign-out failed" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
