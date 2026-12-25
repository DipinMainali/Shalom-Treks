"use server";

import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  clearFailedAdminLogins,
  cleanupOldAdminLoginAttempts,
  countRecentFailedAdminLogins,
  createAdminSession,
  getAdminUserByEmail,
  recordAdminLoginAttempt,
} from "@/server/db/repositories/admin-auth-repository";
import {
  createAdminAccessToken,
  createAdminRefreshToken,
  hashAdminRefreshToken,
  ADMIN_REFRESH_TTL_SECONDS,
} from "@/server/auth/admin-tokens";
import {
  getDummyAdminPasswordHash,
  verifyAdminPassword,
} from "@/server/auth/admin-password";
import { setAdminAuthCookies } from "@/server/auth/admin-cookies";
import { getSafeAdminReturnPath } from "@/server/auth/admin-redirect";
import { isAdminRole } from "@/server/auth/rbac";

const signInSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  password: z.string().min(1).max(128),
});
const localeSchema = z.enum(["en", "he"]);
const MAX_FAILED_ATTEMPTS = 5;

export type AdminSignInState = {
  error?: "invalid" | "rate-limited" | "system";
};

export async function signInAdminAction(
  rawLocale: string,
  requestedPath: string,
  _previousState: AdminSignInState,
  formData: FormData,
): Promise<AdminSignInState> {
  const parsedLocale = localeSchema.safeParse(rawLocale);
  const parsedCredentials = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsedLocale.success || !parsedCredentials.success) {
    return { error: "invalid" };
  }

  const { email, password } = parsedCredentials.data;
  const now = new Date();

  try {
    await cleanupOldAdminLoginAttempts(now);
    const failedAttempts = await countRecentFailedAdminLogins(email, now);
    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      return { error: "rate-limited" };
    }

    const user = await getAdminUserByEmail(email);
    const hasValidRole = Boolean(user && isAdminRole(user.role));
    const passwordHash =
      user?.isActive && hasValidRole
        ? user.passwordHash
        : await getDummyAdminPasswordHash();
    const passwordMatches = await verifyAdminPassword(passwordHash, password);

    if (!user || !user.isActive || !hasValidRole || !passwordMatches) {
      await recordAdminLoginAttempt(email, false);
      return { error: "invalid" };
    }

    await clearFailedAdminLogins(email);
    await recordAdminLoginAttempt(email, true);

    const sessionId = randomUUID();
    const refreshToken = createAdminRefreshToken();
    const accessToken = await createAdminAccessToken({
      userId: user.id,
      sessionId,
      role: user.role as Parameters<typeof createAdminAccessToken>[0]["role"],
    });

    await createAdminSession({
      id: sessionId,
      userId: user.id,
      refreshTokenHash: hashAdminRefreshToken(refreshToken),
      expiresAt: new Date(now.getTime() + ADMIN_REFRESH_TTL_SECONDS * 1000),
    });

    const cookieStore = await cookies();
    setAdminAuthCookies(cookieStore, accessToken, refreshToken);
  } catch (error) {
    console.error("Admin sign-in failed.", error);
    return { error: "system" };
  }

  redirect(getSafeAdminReturnPath(requestedPath, parsedLocale.data));
}
