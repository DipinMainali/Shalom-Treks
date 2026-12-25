import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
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
import { AdminNav } from "@/components/layout/admin-nav";
import { ReportsExportClient } from "@/features/analytics/components/reports-export-client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
  const messages = getMessages(locale);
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
    <div className="admin-page min-h-screen pb-16">
      <AdminNav
        locale={locale}
        activeTab="reports"
        role={admin.role}
        messages={messages}
      />

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Dashboard Title & Export Row */}
        <div className="surface-card mb-8 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="editorial-heading text-xl font-semibold tracking-tight text-[var(--navy)] sm:text-2xl">
              {copy.reports.heading}
            </h2>
            <p className="text-foreground/60 text-xs">
              {copy.reports.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="border-border flex items-center gap-1 rounded-full border bg-[var(--cloud-white)] p-1">
              {(["all", "30d", "7d"] as const).map((r) => (
                <Link
                  key={r}
                  href={`/${locale}/admin/reports${r === "all" ? "" : `?range=${r}`}`}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    activeRange === r
                      ? "bg-[var(--navy)] text-white"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {copy.reports.ranges[r]}
                </Link>
              ))}
            </div>

            <ReportsExportClient
              reportData={tripPerformance}
              financialSummary={financials}
              locale={locale}
            />
          </div>
        </div>

        {/* Top KPI Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.reports.kpis.collectedRevenue}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                  {formatMoney(
                    createMoney(financials.totalRevenuePaidCents, "USD"),
                    locale,
                  )}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
                <DollarSign className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.reports.kpis.outstandingBalance}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--mountain-blue)]">
                  {formatMoney(
                    createMoney(financials.totalOutstandingBalanceCents, "USD"),
                    locale,
                  )}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
                <TrendingUp className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.reports.kpis.viewToBookFunnel}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                  {overallConversion}%
                </p>
              </div>
              <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
                <BarChart3 className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.reports.kpis.quotesAndInquiries}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                  {financials.totalQuotesIssued}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
                <FileCheck2 className="size-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Funnel Progression Card */}
        <div className="surface-card mb-8 p-6 sm:p-8">
          <div className="border-border/60 border-b pb-4">
            <h3 className="editorial-heading flex items-center gap-2 text-lg font-semibold text-[var(--navy)]">
              <Layers className="size-5 text-[var(--mountain-blue)]" />
              {copy.reports.funnel.heading}
            </h3>
            <p className="text-foreground/60 mt-0.5 text-xs">
              {copy.reports.funnel.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-5">
            {funnel.map((step, idx) => (
              <div
                key={step.stepName}
                className="border-border/70 relative rounded-2xl border bg-[var(--cloud-white)] p-4"
              >
                <span className="text-foreground/50 block font-mono text-[11px] uppercase">
                  {copy.reports.funnel.stepPrefix} 0{idx + 1}
                </span>
                <span className="mt-1 block text-xs font-bold text-[var(--navy)]">
                  {copy.reports.funnel.stepNames[step.stepName] ||
                    step.stepName}
                </span>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="font-mono text-xl font-extrabold text-[var(--navy)]">
                    {step.count}
                  </span>
                  {idx > 0 && (
                    <Badge variant="outline" className="text-[10px]">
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
            ))}
          </div>
        </div>

        {/* 2-Column Grid: Route Performance & Addon Popularity */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Route Performance Table */}
          <div className="surface-card overflow-hidden lg:col-span-8">
            <div className="border-border/60 border-b px-6 py-4">
              <h3 className="text-base font-bold text-[var(--navy)]">
                {copy.reports.routes.heading}
              </h3>
              <p className="text-foreground/60 text-xs">
                {copy.reports.routes.subtitle}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="admin-table w-full text-start text-sm">
                <thead className="border-border/70 bg-muted/40 text-foreground/75 border-b text-xs font-semibold tracking-wider uppercase">
                  <tr>
                    <th scope="col" className="px-6 py-3.5">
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
                      <td className="text-foreground/75 px-4 py-4 text-center font-mono">
                        {item.views}
                      </td>
                      <td className="text-foreground/75 px-4 py-4 text-center font-mono">
                        {item.quotesCount}
                      </td>
                      <td className="px-4 py-4 text-center font-mono font-bold text-[var(--mountain-blue)]">
                        {item.bookingsCount}
                      </td>
                      <td className="px-6 py-4 text-end font-mono font-bold text-[var(--navy)]">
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
              <h3 className="flex items-center gap-2 text-base font-bold text-[var(--navy)]">
                <Sparkles className="size-4 text-[var(--mountain-blue)]" />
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
                    className="border-border/60 flex items-center justify-between rounded-xl border bg-[var(--cloud-white)] p-3 text-xs"
                  >
                    <div>
                      <span className="block font-semibold text-[var(--navy)]">
                        {addon.label}
                      </span>
                      <span className="text-foreground/50 text-[11px]">
                        {copy.reports.addons.requestedPrefix} {addon.count}{" "}
                        {addon.count === 1
                          ? copy.reports.addons.timeSingular
                          : copy.reports.addons.timePlural}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-[var(--mountain-blue)]">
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
            <div className="surface-card p-6 lg:col-span-12">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {copy.reports.audit.heading}
                </h3>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {auditLogs.length} {copy.reports.audit.entriesSuffix}
                </Badge>
              </div>

              {auditLogs.length === 0 ? (
                <p className="text-foreground/50 py-6 text-center text-xs">
                  {copy.reports.audit.empty}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-start text-xs">
                    <thead>
                      <tr className="border-border text-foreground/60 border-b text-start">
                        <th className="py-2 pe-3 font-semibold">
                          {copy.reports.audit.headers.timestamp}
                        </th>
                        <th className="py-2 pe-3 font-semibold">
                          {copy.reports.audit.headers.actor}
                        </th>
                        <th className="py-2 pe-3 font-semibold">
                          {copy.reports.audit.headers.role}
                        </th>
                        <th className="py-2 pe-3 font-semibold">
                          {copy.reports.audit.headers.action}
                        </th>
                        <th className="py-2 pe-3 font-semibold">
                          {copy.reports.audit.headers.entity}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-border/50 divide-y">
                      {auditLogs.map((entry) => (
                        <tr key={entry.id}>
                          <td className="text-foreground/70 py-2 pe-3 font-mono whitespace-nowrap">
                            {new Intl.DateTimeFormat(
                              isHe ? "he-IL" : "en-US",
                              {
                                dateStyle: "short",
                                timeStyle: "short",
                              },
                            ).format(entry.createdAt)}
                          </td>
                          <td className="py-2 pe-3 font-medium text-[var(--navy)]">
                            {entry.actorEmail}
                          </td>
                          <td className="py-2 pe-3">
                            <Badge variant="outline" className="text-[10px]">
                              {entry.actorRole}
                            </Badge>
                          </td>
                          <td className="py-2 pe-3 font-mono font-semibold text-[var(--mountain-blue)]">
                            {entry.action}
                          </td>
                          <td className="text-foreground/70 py-2 pe-3 font-mono">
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
    </div>
  );
}
