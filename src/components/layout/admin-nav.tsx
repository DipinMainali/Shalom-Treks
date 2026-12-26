import Link from "next/link";
import { Locale } from "@/lib/i18n/config";
import { AdminSessionControls } from "@/features/admin-auth/components/admin-session-controls";
import { getAdminCopy, type AdminCopyRole } from "@/features/admin/admin-copy";
import {
  LayoutDashboard,
  MessageSquareText,
  FileCheck2,
  Shield,
  CalendarCheck,
  Bot,
  BarChart3,
  Globe2,
  Mountain,
  Sparkles,
  Users,
} from "lucide-react";

type AdminNavTab =
  | "overview"
  | "enquiries"
  | "quotes"
  | "bookings"
  | "catalog"
  | "seo"
  | "customers"
  | "messages"
  | "reports";

const ROLE_ALLOWED_TABS: Record<AdminCopyRole, ReadonlySet<AdminNavTab>> = {
  ADMIN: new Set<AdminNavTab>([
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
  CONTENT_MANAGER: new Set<AdminNavTab>([
    "overview",
    "enquiries",
    "catalog",
    "seo",
    "reports",
  ]),
  PRICING_MANAGER: new Set<AdminNavTab>([
    "overview",
    "enquiries",
    "quotes",
    "catalog",
    "seo",
    "reports",
  ]),
  OPERATIONS: new Set<AdminNavTab>([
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
  FINANCE: new Set<AdminNavTab>([
    "overview",
    "quotes",
    "bookings",
    "customers",
    "reports",
  ]),
  VIEWER: new Set<AdminNavTab>([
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

interface AdminNavProps {
  locale: Locale;
  activeTab: AdminNavTab;
  role?: AdminCopyRole;
  messages?: {
    adminPortal?: string;
    adminEnquiriesTab?: string;
    adminQuotesTab?: string;
    adminBookingsTab?: string;
    adminCatalogTab?: string;
    adminCustomersTab?: string;
    adminMessagesTab?: string;
    adminReportsTab?: string;
    adminSignOut?: string;
    adminSignOutFailed?: string;
  };
}

export function AdminNav({ locale, activeTab, role, messages }: AdminNavProps) {
  const copy = getAdminCopy(locale);
  const otherLocale: Locale = locale === "en" ? "he" : "en";
  const tabPathSegment = activeTab === "overview" ? "" : `/${activeTab}`;
  const switchLocaleHref = `/${otherLocale}/admin${tabPathSegment}`;

  const allTabs: Array<{
    key: AdminNavTab;
    href: string;
    label: string;
    icon: typeof Shield;
  }> = [
    {
      key: "overview",
      href: `/${locale}/admin`,
      label: copy.nav.tabs.overview,
      icon: LayoutDashboard,
    },
    {
      key: "enquiries",
      href: `/${locale}/admin/enquiries`,
      label: copy.nav.tabs.enquiries,
      icon: MessageSquareText,
    },
    {
      key: "quotes",
      href: `/${locale}/admin/quotes`,
      label: copy.nav.tabs.quotes,
      icon: FileCheck2,
    },
    {
      key: "bookings",
      href: `/${locale}/admin/bookings`,
      label: copy.nav.tabs.bookings,
      icon: CalendarCheck,
    },
    {
      key: "catalog",
      href: `/${locale}/admin/catalog`,
      label: copy.nav.tabs.catalog,
      icon: Mountain,
    },
    {
      key: "seo",
      href: `/${locale}/admin/seo`,
      label: copy.nav.tabs.seo,
      icon: Sparkles,
    },
    {
      key: "customers",
      href: `/${locale}/admin/customers`,
      label: copy.nav.tabs.customers,
      icon: Users,
    },
    {
      key: "messages",
      href: `/${locale}/admin/messages`,
      label: copy.nav.tabs.messages,
      icon: Bot,
    },
    {
      key: "reports",
      href: `/${locale}/admin/reports`,
      label: copy.nav.tabs.reports,
      icon: BarChart3,
    },
  ];

  const allowedSet = role ? ROLE_ALLOWED_TABS[role] : undefined;
  const visibleTabs = allowedSet
    ? allTabs.filter((tab) => allowedSet.has(tab.key))
    : allTabs;

  const portalTitle =
    copy.nav.portalTitle || messages?.adminPortal || "Operations & Admin";
  const signOutLabel = copy.nav.signOut || messages?.adminSignOut || "Sign out";
  const signOutError =
    copy.nav.signOutFailed ||
    messages?.adminSignOutFailed ||
    "Could not end the session.";

  return (
    <header className="page-hero-bleed page-hero-bleed--compact admin-nav">
      <div className="page-hero-bleed__inner space-y-6 pb-12 sm:pb-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--glacier)]/40 bg-white/10 text-[var(--glacier-highlight)] shadow-lg backdrop-blur-md">
              <Shield className="size-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="page-hero-bleed__eyebrow">{copy.nav.eyebrow}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2.5">
                <h1 className="editorial-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {portalTitle}
                </h1>
                {role && (
                  <span className="inline-flex items-center rounded-full border border-[var(--glacier)]/45 bg-[var(--navy)]/60 px-3 py-0.5 text-[11px] font-bold tracking-wide text-[var(--glacier-highlight)] backdrop-blur-sm">
                    {copy.nav.roleLabels[role]}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={switchLocaleHref}
              lang={otherLocale}
              hrefLang={otherLocale}
              aria-label={copy.nav.switchLanguageAria}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:border-[var(--glacier)]/65 hover:bg-white/18"
            >
              <Globe2 className="size-3.5 text-[var(--glacier-highlight)]" aria-hidden="true" />
              <span>{copy.nav.switchLanguage}</span>
            </Link>

            <AdminSessionControls
              locale={locale}
              signOutLabel={signOutLabel}
              signOutError={signOutError}
            />
          </div>
        </div>

        <div className="admin-nav__actions">
          <nav className="admin-nav__links" aria-label={portalTitle}>
            {visibleTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-[var(--glacier)] text-[var(--navy)] shadow-sm"
                      : "text-white/80 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
