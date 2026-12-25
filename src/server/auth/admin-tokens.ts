import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { AdminRole, isAdminRole } from "./rbac";

export const ADMIN_ACCESS_COOKIE = "st_admin_access";
export const ADMIN_REFRESH_COOKIE = "st_admin_refresh";
export const ADMIN_ACCESS_TTL_SECONDS = 10 * 60;
export const ADMIN_REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60;
const ADMIN_TOKEN_ISSUER = "shalom-treks-admin";
const ADMIN_TOKEN_AUDIENCE = "shalom-treks-admin";

export interface AdminAccessClaims {
  userId: string;
  sessionId: string;
  role: AdminRole;
}

function getAccessTokenKey() {
  const secret = process.env.ADMIN_ACCESS_TOKEN_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error(
      "ADMIN_ACCESS_TOKEN_SECRET must be set to at least 32 bytes.",
    );
  }

  return new TextEncoder().encode(secret);
}

export async function createAdminAccessToken({
  userId,
  sessionId,
  role,
}: AdminAccessClaims) {
  return new SignJWT({ role, sid: sessionId })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuer(ADMIN_TOKEN_ISSUER)
    .setAudience(ADMIN_TOKEN_AUDIENCE)
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_ACCESS_TTL_SECONDS}s`)
    .sign(getAccessTokenKey());
}

export async function verifyAdminAccessToken(
  token: string,
): Promise<AdminAccessClaims | null> {
  const key = getAccessTokenKey();

  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: ADMIN_TOKEN_ISSUER,
      audience: ADMIN_TOKEN_AUDIENCE,
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.sid !== "string" ||
      typeof payload.role !== "string" ||
      !isAdminRole(payload.role)
    ) {
      return null;
    }

    return {
      userId: payload.sub,
      sessionId: payload.sid,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

export function createAdminRefreshToken() {
  return randomBytes(32).toString("base64url");
}

export function hashAdminRefreshToken(token: string) {
  return createHash("sha256").update(token, "utf8").digest("hex");
}
