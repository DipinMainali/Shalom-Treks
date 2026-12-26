import { Locale } from "@/lib/i18n/config";
import { getAdminCopy, type AdminCopyRole } from "@/features/admin/admin-copy";
import {
  AdminSidebarClient,
  type AdminShellNavItem,
  type AdminShellTab,
} from "@/components/layout/admin-sidebar-client";

export const ROLE_ALLOWED_ADMIN_TABS: Record<
  AdminCopyRole,
  ReadonlySet<AdminShellTab>
> = {
  ADMIN: new Set<AdminShellTab>([
    "overview",
    "enquiries",
    "quotes",
    "bookings",
    "catalog",
    "seo",
    "customers",
    "messages",
    "reports",
  ]),
  CONTENT_MANAGER: new Set<AdminShellTab>([
    "overview",
    "enquiries",
    "catalog",
    "seo",
    "reports",
  ]),
  PRICING_MANAGER: new Set<AdminShellTab>([
    "overview",
    "enquiries",
    "quotes",
    "catalog",
    "seo",
    "reports",
  ]),
  OPERATIONS: new Set<AdminShellTab>([
    "overview",
    "enquiries",
    "quotes",
    "bookings",
    "catalog",
    "seo",
    "customers",
    "messages",
    "reports",
  ]),
  FINANCE: new Set<AdminShellTab>([
    "overview",
    "quotes",
    "bookings",
    "customers",
    "reports",
  ]),
  VIEWER: new Set<AdminShellTab>([
    "overview",
    "enquiries",
    "quotes",
    "bookings",
    "catalog",
    "seo",
    "customers",
    "messages",
    "reports",
  ]),
};

interface AdminShellProps {
  locale: Locale;
  activeTab: AdminShellTab;
  role?: AdminCopyRole;
  userEmail?: string;
  children: React.ReactNode;
}

export function AdminShell({
  locale,
  activeTab,
  role,
  userEmail,
  children,
}: AdminShellProps) {
  const copy = getAdminCopy(locale);
  const otherLocale: Locale = locale === "en" ? "he" : "en";
  const tabPathSegment = activeTab === "overview" ? "" : `/${activeTab}`;
  const switchLocaleHref = `/${otherLocale}/admin${tabPathSegment}`;

  const allItems: AdminShellNavItem[] = [
    {
      key: "overview",
      href: `/${locale}/admin`,
      label: copy.nav.tabs.overview,
      group: "operations",
    },
    {
      key: "enquiries",
      href: `/${locale}/admin/enquiries`,
      label: copy.nav.tabs.enquiries,
      group: "operations",
    },
    {
      key: "quotes",
      href: `/${locale}/admin/quotes`,
      label: copy.nav.tabs.quotes,
      group: "operations",
    },
    {
      key: "bookings",
      href: `/${locale}/admin/bookings`,
      label: copy.nav.tabs.bookings,
      group: "operations",
    },
    {
      key: "catalog",
      href: `/${locale}/admin/catalog`,
      label: copy.nav.tabs.catalog,
      group: "catalogGrowth",
    },
    {
      key: "seo",
      href: `/${locale}/admin/seo`,
      label: copy.nav.tabs.seo,
      group: "catalogGrowth",
    },
    {
      key: "customers",
      href: `/${locale}/admin/customers`,
      label: copy.nav.tabs.customers,
      group: "crmIntelligence",
    },
    {
      key: "messages",
      href: `/${locale}/admin/messages`,
      label: copy.nav.tabs.messages,
      group: "crmIntelligence",
    },
    {
      key: "reports",
      href: `/${locale}/admin/reports`,
      label: copy.nav.tabs.reports,
      group: "crmIntelligence",
    },
  ];

  const allowedSet = role ? ROLE_ALLOWED_ADMIN_TABS[role] : undefined;
  const visibleItems = allowedSet
    ? allItems.filter((item) => allowedSet.has(item.key))
    : allItems;

  return (
    <AdminSidebarClient
      locale={locale}
      activeTab={activeTab}
      role={role}
      userEmail={userEmail}
      switchLocaleHref={switchLocaleHref}
      copy={copy}
      navItems={visibleItems}
    >
      {children}
    </AdminSidebarClient>
  );
}
