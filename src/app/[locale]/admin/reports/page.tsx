import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { requireAdminRole } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import {
  getFunnelMetrics,
  getOperationalFinancialSummary,
  getTripPerformanceReport,
  getAddonUsageReport,
  type AnalyticsRange,
} from "@/server/db/repositories/analytics-repository";
import { getRecentAuditLogs } from "@/server/db/repositories/audit-repository";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminShell } from "@/components/layout/admin-shell";
import { ReportsExportClient } from "@/features/analytics/components/reports-export-client";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  DollarSign,
  TrendingUp,
  FileCheck2,
  Sparkles,
  Layers,
} from "lucide-react";

interface AdminReportsPageProps {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{
    range?: string;
  }>;
}

export async function generateMetadata({
  params,
}: AdminReportsPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).reports.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminReportsPage({
  params,
  searchParams,
}: AdminReportsPageProps) {
  const { locale: rawLocale } = await params;
  const resolvedSearchParams = await searchParams;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/reports`,
    "reports:read",
  );
  const copy = getAdminCopy(locale);
  const isHe = locale === "he";

  const canReadAudit = hasAdminPermission(admin.role, "audit:read");

  const activeRange: AnalyticsRange =
    resolvedSearchParams.range === "7d" || resolvedSearchParams.range === "30d"
      ? resolvedSearchParams.range
      : "all";

  const [funnel, financials, tripPerformance, addonUsage, auditLogs] =
    await Promise.all([
      getFunnelMetrics(activeRange),
      getOperationalFinancialSummary(activeRange),
      getTripPerformanceReport(activeRange),
      getAddonUsageReport(activeRange),
      canReadAudit ? getRecentAuditLogs(25) : Promise.resolve([]),
    ]);

  const topOfFunnelViews = funnel[0]?.count || 1;
  const bottomOfFunnelBookings = funnel[funnel.length - 1]?.count || 0;
  const overallConversion = (
    (bottomOfFunnelBookings / Math.max(1, topOfFunnelViews)) *
    100
  ).toFixed(1);

  return (
    <AdminShell
      locale={locale}
      activeTab="reports"
      role={admin.role}
      userEmail={admin.email}
    >
      <div>
        {/* Dashboard Title & Export Row */}
        <div className="admin-panel mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="editorial-heading text-xl font-semibold tracking-tight text-[var(--navy)] sm:text-2xl">
              {copy.reports.heading}
            </h2>
            <p className="text-foreground/60 text-xs">
              {copy.reports.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="admin-filter-pills">
              {(["all", "30d", "7d"] as const).map((r) => (
                <Link
                  key={r}
                  href={`/${locale}/admin/reports${r === "all" ? "" : `?range=${r}`}`}
                  data-active={activeRange === r ? "true" : "false"}
                  className="admin-filter-pill"
                >
                  {copy.reports.ranges[r]}
                </Link>
              ))}
            </div>

            <ReportsExportClient
              reportData={tripPerformance}
              financialSummary={financials}
              locale={locale}
              backendApiEnabled={isBackendApiEnabled()}
              activeRange={activeRange}
            />
          </div>
        </div>

        {/* Top KPI Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.reports.kpis.collectedRevenue}
              </span>
              <p
                dir="ltr"
                className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]"
              >
                {formatMoney(
                  createMoney(financials.totalRevenuePaidCents, "USD"),
                  locale,
                )}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
              <DollarSign className="size-5" aria-hidden="true" />
            </div>
          </div>

          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.reports.kpis.outstandingBalance}
              </span>
              <p
                dir="ltr"
                className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--mountain-blue)]"
              >
                {formatMoney(
                  createMoney(financials.totalOutstandingBalanceCents, "USD"),
                  locale,
                )}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
              <TrendingUp className="size-5" aria-hidden="true" />
            </div>
          </div>

          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.reports.kpis.viewToBookFunnel}
              </span>
              <p
                dir="ltr"
                className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]"
              >
                {overallConversion}%
              </p>
            </div>
            <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
              <BarChart3 className="size-5" aria-hidden="true" />
            </div>
          </div>

          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.reports.kpis.quotesAndInquiries}
              </span>
              <p className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]">
                {financials.totalQuotesIssued}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
              <FileCheck2 className="size-5" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Funnel Progression Card */}
        <div className="admin-panel mb-8">
          <div className="border-border/60 border-b pb-4">
            <h3 className="editorial-heading flex items-center gap-2 text-lg font-semibold text-[var(--navy)]">
              <Layers className="size-5 text-[var(--mountain-blue)]" aria-hidden="true" />
              {copy.reports.funnel.heading}
            </h3>
            <p className="text-foreground/60 mt-0.5 text-xs">
              {copy.reports.funnel.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {funnel.map((step, idx) => (
              <div
                key={step.stepName}
                className="border-border/70 relative flex flex-col justify-between rounded-2xl border bg-[var(--cloud-white)] p-4"
              >
                <div>
                  <span className="text-foreground/50 block font-mono text-[11px] uppercase">
                    {copy.reports.funnel.stepPrefix} 0{idx + 1}
                  </span>
                  <span className="mt-1 block text-xs font-bold text-[var(--navy)]">
                    {copy.reports.funnel.stepNames[step.stepName] ||
                      step.stepName}
                  </span>
                </div>
                <div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xl font-extrabold tabular-nums text-[var(--navy)]">
                      {step.count}
                    </span>
                    {idx > 0 && (
                      <Badge variant="outline" className="font-mono text-[10px] tabular-nums">
                        {step.conversionFromPrevious}%{" "}
                        {copy.reports.funnel.convSuffix}
                      </Badge>
                    )}
                  </div>
                  {/* Visual Progress Bar */}
                  <div className="bg-muted mt-3 h-1.5 w-full overflow-hidden rounded-full">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--navy)] via-[var(--mountain-blue)] to-[var(--glacier)]"
                      style={{
                        width: `${Math.min(100, Math.max(10, step.conversionFromPrevious))}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2-Column Grid: Route Performance & Addon Popularity */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Route Performance Table */}
          <div className="admin-table overflow-hidden rounded-3xl border lg:col-span-8">
            <div className="border-border/60 border-b px-6 py-4">
              <h3 className="editorial-heading text-lg font-semibold text-[var(--navy)]">
                {copy.reports.routes.heading}
              </h3>
              <p className="text-foreground/60 text-xs">
                {copy.reports.routes.subtitle}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-border/70 border-b text-xs font-semibold tracking-wider uppercase">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 text-start">
                      {copy.reports.routes.headers.trekRoute}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center">
                      {copy.reports.routes.headers.views}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center">
                      {copy.reports.routes.headers.quotes}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center">
                      {copy.reports.routes.headers.bookings}
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-end">
                      {copy.reports.routes.headers.collected}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-border/60 divide-y">
                  {tripPerformance.map((item) => (
                    <tr key={item.slug} className="hover:bg-muted/20">
                      <td className="px-6 py-4 font-semibold text-[var(--navy)]">
                        {isHe ? item.titleHe : item.titleEn}
                      </td>
                      <td className="text-foreground/75 px-4 py-4 text-center font-mono tabular-nums">
                        {item.views}
                      </td>
                      <td className="text-foreground/75 px-4 py-4 text-center font-mono tabular-nums">
                        {item.quotesCount}
                      </td>
                      <td className="px-4 py-4 text-center font-mono font-bold tabular-nums text-[var(--mountain-blue)]">
                        {item.bookingsCount}
                      </td>
                      <td
                        dir="ltr"
                        className="px-6 py-4 text-end font-mono font-bold tabular-nums text-[var(--navy)]"
                      >
                        {formatMoney(
                          createMoney(item.revenueCents, "USD"),
                          locale,
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add-on Popularity */}
          <div className="surface-card overflow-hidden lg:col-span-4">
            <div className="border-border/60 border-b px-6 py-4">
              <h3 className="editorial-heading flex items-center gap-2 text-lg font-semibold text-[var(--navy)]">
                <Sparkles className="size-4 text-[var(--mountain-blue)]" aria-hidden="true" />
                {copy.reports.addons.heading}
              </h3>
              <p className="text-foreground/60 text-xs">
                {copy.reports.addons.subtitle}
              </p>
            </div>

            <div className="space-y-3 p-4">
              {addonUsage.length === 0 ? (
                <p className="text-foreground/60 py-6 text-center text-xs">
                  {copy.reports.addons.empty}
                </p>
              ) : (
                addonUsage.map((addon) => (
                  <div
                    key={addon.label}
                    className="border-border/60 flex items-center justify-between gap-3 rounded-xl border bg-[var(--cloud-white)] p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="block truncate font-semibold text-[var(--navy)]">
                        {addon.label}
                      </span>
                      <span className="text-foreground/50 text-[11px] tabular-nums">
                        {copy.reports.addons.requestedPrefix} {addon.count}{" "}
                        {addon.count === 1
                          ? copy.reports.addons.timeSingular
                          : copy.reports.addons.timePlural}
                      </span>
                    </div>
                    <span
                      dir="ltr"
                      className="shrink-0 font-mono font-bold tabular-nums text-[var(--mountain-blue)]"
                    >
                      {formatMoney(
                        createMoney(addon.totalCents, "USD"),
                        locale,
                      )}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Admin Audit Log (Permission-gated to audit:read & full-width lg:col-span-12) */}
          {canReadAudit && (
            <div className="admin-table overflow-hidden rounded-3xl border lg:col-span-12">
              <div className="border-border/60 flex items-center justify-between gap-2 border-b px-6 py-4">
                <h3 className="editorial-heading text-lg font-semibold text-[var(--navy)]">
                  {copy.reports.audit.heading}
                </h3>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {auditLogs.length} {copy.reports.audit.entriesSuffix}
                </Badge>
              </div>

              {auditLogs.length === 0 ? (
                <p className="text-foreground/50 px-6 py-8 text-center text-xs">
                  {copy.reports.audit.empty}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-start text-xs">
                    <thead className="border-border/70 border-b text-xs font-semibold tracking-wider uppercase">
                      <tr>
                        <th scope="col" className="px-6 py-3.5 text-start">
                          {copy.reports.audit.headers.timestamp}
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-start">
                          {copy.reports.audit.headers.actor}
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-start">
                          {copy.reports.audit.headers.role}
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-start">
                          {copy.reports.audit.headers.action}
                        </th>
                        <th scope="col" className="px-6 py-3.5 text-start">
                          {copy.reports.audit.headers.entity}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-border/50 divide-y">
                      {auditLogs.map((entry) => (
                        <tr key={entry.id}>
                          <td className="text-foreground/70 px-6 py-3 font-mono whitespace-nowrap">
                            {new Intl.DateTimeFormat(
                              isHe ? "he-IL" : "en-US",
                              {
                                dateStyle: "short",
                                timeStyle: "short",
                              },
                            ).format(entry.createdAt)}
                          </td>
                          <td dir="ltr" className="px-4 py-3 font-medium text-[var(--navy)]">
                            {entry.actorEmail}
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className="text-[10px]">
                              {entry.actorRole}
                            </Badge>
                          </td>
                          <td dir="ltr" className="px-4 py-3 font-mono font-semibold text-[var(--mountain-blue)]">
                            {entry.action}
                          </td>
                          <td dir="ltr" className="text-foreground/70 px-6 py-3 font-mono">
                            {entry.entityType}:{entry.entityId}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
