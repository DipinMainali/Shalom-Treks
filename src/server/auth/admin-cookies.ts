import "server-only";
import { cookies } from "next/headers";
import {
  ADMIN_ACCESS_COOKIE,
  ADMIN_ACCESS_TTL_SECONDS,
  ADMIN_REFRESH_COOKIE,
  ADMIN_REFRESH_TTL_SECONDS,
} from "./admin-tokens";

export const ADMIN_SESSION_HINT_COOKIE = "st_admin_session_hint";

interface CookieWriter {
  set(
    name: string,
    value: string,
    options: {
      httpOnly: boolean;
      maxAge: number;
      path: string;
      sameSite: "lax";
      secure: boolean;
    },
  ): void;
}

function cookieOptions(maxAge: number, path: string, httpOnly = true) {
  return {
    httpOnly,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path,
    maxAge,
  };
}

export function setAdminAuthCookies(
  cookies: CookieWriter,
  accessToken: string,
  refreshToken: string,
) {
  cookies.set(
    ADMIN_ACCESS_COOKIE,
    accessToken,
    cookieOptions(ADMIN_ACCESS_TTL_SECONDS, "/"),
  );
  cookies.set(
    ADMIN_REFRESH_COOKIE,
    refreshToken,
    cookieOptions(ADMIN_REFRESH_TTL_SECONDS, "/api/admin/auth"),
  );
  cookies.set(
    ADMIN_SESSION_HINT_COOKIE,
    "1",
    cookieOptions(ADMIN_REFRESH_TTL_SECONDS, "/", false),
  );
}

export function clearAdminAuthCookies(cookies: CookieWriter) {
  cookies.set(ADMIN_ACCESS_COOKIE, "", cookieOptions(0, "/"));
  cookies.set(ADMIN_REFRESH_COOKIE, "", cookieOptions(0, "/api/admin/auth"));
  cookies.set(ADMIN_SESSION_HINT_COOKIE, "", cookieOptions(0, "/", false));
}

export async function getAdminAccessTokenFromCookies(): Promise<string | undefined> {
  try {
    const store = await cookies();
    return store.get(ADMIN_ACCESS_COOKIE)?.value;
  } catch {
    return undefined;
  }
}

export async function getAdminRefreshTokenFromCookies(): Promise<string | undefined> {
  try {
    const store = await cookies();
    return store.get(ADMIN_REFRESH_COOKIE)?.value;
  } catch {
    return undefined;
  }
}
