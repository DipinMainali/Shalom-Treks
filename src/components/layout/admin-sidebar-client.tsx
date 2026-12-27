"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AdminSessionControls } from "@/features/admin-auth/components/admin-session-controls";
import type { Locale } from "@/lib/i18n/config";
import type { AdminCopy, AdminCopyRole } from "@/features/admin/admin-copy";
import {
  BarChart3,
  Bot,
  CalendarCheck,
  ExternalLink,
  FileCheck2,
  Globe2,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Mountain,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";

export type AdminShellTab =
  | "overview"
  | "enquiries"
  | "quotes"
  | "bookings"
  | "catalog"
  | "seo"
  | "customers"
  | "messages"
  | "reports";

export interface AdminShellNavItem {
  key: AdminShellTab;
  href: string;
  label: string;
  group: "operations" | "catalogGrowth" | "crmIntelligence";
}

interface AdminSidebarClientProps {
  locale: Locale;
  activeTab: AdminShellTab;
  role?: AdminCopyRole;
  userEmail?: string;
  switchLocaleHref: string;
  copy: AdminCopy;
  navItems: AdminShellNavItem[];
  children: React.ReactNode;
}

const ICON_BY_TAB: Record<AdminShellTab, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  enquiries: MessageSquareText,
  quotes: FileCheck2,
  bookings: CalendarCheck,
  catalog: Mountain,
  seo: Sparkles,
  customers: Users,
  messages: Bot,
  reports: BarChart3,
};

const GROUP_ORDER: Array<AdminShellNavItem["group"]> = [
  "operations",
  "catalogGrowth",
  "crmIntelligence",
];

export function AdminSidebarClient({
  locale,
  activeTab,
  role,
  userEmail,
  switchLocaleHref,
  copy,
  navItems,
  children,
}: AdminSidebarClientProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jumpQuery, setJumpQuery] = useState("");
  const otherLocale: Locale = locale === "en" ? "he" : "en";

  const activeItem = navItems.find((item) => item.key === activeTab);

  const groupedItems = useMemo(() => {
    return GROUP_ORDER.map((groupKey) => ({
      groupKey,
      label: copy.nav.groups[groupKey],
      items: navItems.filter((item) => item.group === groupKey),
    })).filter((group) => group.items.length > 0);
  }, [copy.nav.groups, navItems]);

  const jumpMatches = useMemo(() => {
    const q = jumpQuery.trim().toLowerCase();
    if (!q) return [];
    return navItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.key.toLowerCase().includes(q),
    );
  }, [jumpQuery, navItems]);

  const renderSidebarContent = (isMobileDrawer: boolean) => {
    const isCompact = !isMobileDrawer && collapsed;

    return (
      <div className="flex h-full flex-col">
        {/* Brand Header */}
        <div
          className={`flex items-center border-b border-white/10 px-4 py-5 ${
            isCompact ? "justify-center" : "justify-between gap-3"
          }`}
        >
          <Link
            href={`/${locale}/admin`}
            onClick={() => setMobileOpen(false)}
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glacier)]/40 bg-[var(--glacier)]/12 p-1.5 shadow-inner">
              <Image
                src="/shalom_treks_logo.svg"
                alt="Shalom Treks"
                width={32}
                height={32}
                className="h-auto w-7 brightness-0 invert"
              />
            </div>
            {!isCompact && (
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight text-white">
                  Shalom Treks
                </p>
                <p className="truncate text-[10px] font-semibold tracking-widest uppercase text-[var(--glacier-highlight)]">
                  {copy.nav.commandCenterTag}
                </p>
              </div>
            )}
          </Link>

          {isMobileDrawer && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={copy.common.close}
              className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" />
            </button>
          )}
        </div>

        {/* Grouped Navigation */}
        <nav
          aria-label={copy.nav.portalTitle}
          className="flex-1 space-y-5 overflow-y-auto px-3 py-4"
        >
          {groupedItems.map((group) => (
            <div key={group.groupKey}>
              {!isCompact && (
                <p className="mb-2 px-3 text-[10px] font-bold tracking-widest uppercase text-white/45">
                  {group.label}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = ICON_BY_TAB[item.key];
                  const isActive = item.key === activeTab;
                  return (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        title={isCompact ? item.label : undefined}
                        className={`group flex items-center rounded-xl transition-all ${
                          isCompact
                            ? "justify-center px-2 py-2.5"
                            : "gap-3 px-3 py-2.5"
                        } ${
                          isActive
                            ? "border border-[var(--glacier)]/40 bg-[var(--glacier)]/16 text-white shadow-[0_0_24px_rgb(79_195_224_/_12%)]"
                            : "border border-transparent text-white/70 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        <Icon
                          className={`size-4 shrink-0 transition-colors ${
                            isActive
                              ? "text-[var(--glacier-highlight)]"
                              : "text-white/55 group-hover:text-[var(--glacier-highlight)]"
                          }`}
                          aria-hidden="true"
                        />
                        {!isCompact && (
                          <span className="truncate text-xs font-semibold">
                            {item.label}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="space-y-2 border-t border-white/10 p-3">
          {!isCompact && (role || userEmail) && (
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
              {role && (
                <span className="inline-flex items-center rounded-full border border-[var(--glacier)]/40 bg-[var(--glacier)]/15 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[var(--glacier-highlight)]">
                  {copy.nav.roleLabels[role]}
                </span>
              )}
              {userEmail && (
                <p
                  dir="ltr"
                  className="mt-1.5 truncate font-mono text-[11px] text-white/65"
                >
                  {userEmail}
                </p>
              )}
            </div>
          )}

          <Link
            href={`/${locale}`}
            title={isCompact ? copy.nav.viewLiveSite : undefined}
            className={`flex items-center rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-white/80 transition hover:border-[var(--glacier)]/45 hover:bg-white/10 hover:text-white ${
              isCompact ? "justify-center p-2.5" : "justify-between gap-2 px-3 py-2"
            }`}
          >
            {!isCompact && <span className="truncate">{copy.nav.viewLiveSite}</span>}
            <ExternalLink className="size-3.5 shrink-0 text-[var(--glacier-highlight)]" aria-hidden="true" />
          </Link>

          {!isMobileDrawer && (
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={
                isCompact ? copy.nav.expandSidebar : copy.nav.collapseSidebar
              }
              className={`flex w-full items-center rounded-xl px-3 py-2 text-xs font-semibold text-white/60 transition hover:bg-white/8 hover:text-white ${
                isCompact ? "justify-center" : "gap-2"
              }`}
            >
              {isCompact ? (
                <PanelLeftOpen className="size-4 rtl:rotate-180" aria-hidden="true" />
              ) : (
                <>
                  <PanelLeftClose className="size-4 rtl:rotate-180" aria-hidden="true" />
                  <span className="truncate">{copy.nav.collapseSidebar}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="admin-shell flex min-h-screen w-full">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`admin-sidebar sticky top-0 hidden h-screen shrink-0 border-e border-white/10 transition-[width] duration-200 lg:block ${
          collapsed ? "w-[4.75rem]" : "w-64"
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[var(--navy)]/65 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="admin-sidebar relative z-10 h-full w-72 max-w-[85vw] border-e border-white/10 shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Command Bar */}
        <header className="admin-topbar sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={copy.nav.openMenu}
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-white text-[var(--navy)] hover:bg-[var(--ice-blue)] lg:hidden"
            >
              <Menu className="size-4" />
            </button>
            <div className="min-w-0">
              <p className="hidden text-[10px] font-bold tracking-widest uppercase text-[var(--secondary-text)] sm:block">
                {copy.nav.eyebrow}
              </p>
              <h1 className="truncate text-base font-bold text-[var(--navy)] sm:text-lg">
                {activeItem?.label || copy.nav.portalTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Quick Jump Search */}
            <div className="relative hidden md:block">
              <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--cloud-white)] px-3 py-1.5 focus-within:border-[var(--glacier)] focus-within:bg-white">
                <Search className="size-3.5 shrink-0 text-[var(--secondary-text)]" aria-hidden="true" />
                <input
                  type="search"
                  value={jumpQuery}
                  onChange={(e) => setJumpQuery(e.target.value)}
                  placeholder={copy.nav.quickJumpPlaceholder}
                  className="w-40 bg-transparent text-xs text-[var(--navy)] outline-none placeholder:text-[var(--secondary-text)] xl:w-52"
                />
              </div>
              {jumpMatches.length > 0 && (
                <div className="absolute end-0 top-full z-40 mt-2 w-60 overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-1.5 shadow-xl">
                  {jumpMatches.map((match) => {
                    const MatchIcon = ICON_BY_TAB[match.key];
                    return (
                      <Link
                        key={match.key}
                        href={match.href}
                        onClick={() => setJumpQuery("")}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--ice-blue)]"
                      >
                        <MatchIcon className="size-3.5 text-[var(--mountain-blue)]" aria-hidden="true" />
                        <span>{match.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {role && (
              <span className="hidden items-center rounded-full border border-[var(--mountain-blue)]/25 bg-[var(--ice-blue)] px-3 py-1 text-[11px] font-bold text-[var(--navy)] sm:inline-flex">
                {copy.nav.roleLabels[role]}
              </span>
            )}

            <Link
              href={switchLocaleHref}
              lang={otherLocale}
              hrefLang={otherLocale}
              aria-label={copy.nav.switchLanguageAria}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3 text-xs font-bold text-[var(--navy)] transition hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
            >
              <Globe2 className="size-3.5 text-[var(--mountain-blue)]" aria-hidden="true" />
              <span className="hidden sm:inline">{copy.nav.switchLanguage}</span>
            </Link>

            <AdminSessionControls
              locale={locale}
              signOutLabel={copy.nav.signOut}
              signOutError={copy.nav.signOutFailed}
            />
          </div>
        </header>

        {/* Scrollable Workspace Canvas */}
        <main className="w-full flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
