import type { Locale } from "@/lib/i18n/config";

export function getSafeAdminReturnPath(
  requestedPath: string | undefined,
  locale: Locale,
) {
  const adminRoot = `/${locale}/admin`;
  const fallback = adminRoot;
  if (
    !requestedPath ||
    !requestedPath.startsWith("/") ||
    requestedPath.startsWith("//") ||
    requestedPath.includes("\\")
  ) {
    return fallback;
  }

  const base = "https://shalom-treks.invalid";
  const parsed = new URL(requestedPath, base);
  const adminPrefix = `${adminRoot}/`;
  const loginPath = `${adminRoot}/login`;
  const isAllowedAdminPath =
    parsed.pathname === adminRoot || parsed.pathname.startsWith(adminPrefix);
  const isLoginPath =
    parsed.pathname === loginPath || parsed.pathname.startsWith(`${loginPath}/`);

  if (parsed.origin !== base || !isAllowedAdminPath || isLoginPath) {
    return fallback;
  }

  return `${parsed.pathname}${parsed.search}`;
}
