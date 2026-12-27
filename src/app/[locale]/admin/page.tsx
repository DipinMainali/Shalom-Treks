import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { requireAdmin } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import { getAdminOverviewData } from "@/server/db/repositories/admin-overview-repository";
import { getSeoHealthSummary } from "@/server/db/repositories/seo-repository";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { createMoney, formatMoney, CurrencyCode } from "@/lib/money/currency";
import { AdminShell } from "@/components/layout/admin-shell";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarCheck,
  Clock,
  DollarSign,
  FileCheck2,
  MessageSquareText,
  Mountain,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

interface AdminOverviewPageProps {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{
    denied?: string;
  }>;
}

export async function generateMetadata({
  params,
}: AdminOverviewPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).overview.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminOverviewPage({
  params,
  searchParams,
}: AdminOverviewPageProps) {
  const { locale: rawLocale } = await params;
  const { denied } = await searchParams;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdmin(locale, `/${locale}/admin`);
  const copy = getAdminCopy(locale);
  const isHe = locale === "he";
  const isAccessDenied = denied === "1";

  const canReadEnquiries = hasAdminPermission(admin.role, "enquiries:read");
  const canReadQuotes = hasAdminPermission(admin.role, "quotes:read");
  const canReadBookings = hasAdminPermission(admin.role, "bookings:read");
  const canReadCatalog = hasAdminPermission(admin.role, "catalog:read");
  const canReadSeo = hasAdminPermission(admin.role, "seo:read");
  const canReadCustomers = hasAdminPermission(admin.role, "customers:read");
  const canReadMessages = hasAdminPermission(admin.role, "messages:read");
  const canReadReports = hasAdminPermission(admin.role, "reports:read");
  const canReadAudit = hasAdminPermission(admin.role, "audit:read");

  const [overview, seoSummary] = await Promise.all([
    getAdminOverviewData({
      canReadEnquiries,
      canReadQuotes,
      canReadBookings,
      canReadCatalog,
      canReadReports,
      canReadAudit,
    }),
    canReadSeo ? getSeoHealthSummary() : Promise.resolve(null),
  ]);

  const dateFmt = new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const quickActions = [
    canReadEnquiries
      ? {
          href: `/${locale}/admin/enquiries`,
          label: copy.nav.tabs.enquiries,
          icon: MessageSquareText,
        }
      : null,
    canReadCatalog
      ? {
          href: `/${locale}/admin/catalog`,
          label: copy.nav.tabs.catalog,
          icon: Mountain,
        }
      : null,
    canReadSeo
      ? {
          href: `/${locale}/admin/seo`,
          label: copy.nav.tabs.seo,
          icon: Sparkles,
        }
      : null,
    canReadReports
      ? {
          href: `/${locale}/admin/reports`,
          label: copy.nav.tabs.reports,
          icon: BarChart3,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  const hasAnySection =
    Boolean(overview.enquiries) ||
    Boolean(overview.quotes) ||
    Boolean(overview.bookings) ||
    Boolean(overview.catalog) ||
    Boolean(seoSummary) ||
    Boolean(overview.reports) ||
    Boolean(overview.audit) ||
    canReadCustomers ||
    canReadMessages;

  const enquiryPendingPct = overview.enquiries
    ? Math.min(
        100,
        Math.round(
          (overview.enquiries.pendingCount /
            Math.max(1, overview.enquiries.totalCount)) *
            100,
        ),
      )
    : 0;

  const quoteAcceptedPct = overview.quotes
    ? Math.min(
        100,
        Math.round(
          (overview.quotes.acceptedCount /
            Math.max(
              1,
              overview.quotes.activeCount + overview.quotes.acceptedCount,
            )) *
            100,
        ),
      )
    : 0;

  const collectionPct = overview.reports
    ? Math.min(
        100,
        Math.round(
          (overview.reports.totalRevenuePaidCents /
            Math.max(
              1,
              overview.reports.totalRevenuePaidCents +
                overview.reports.totalOutstandingBalanceCents,
            )) *
            100,
        ),
      )
    : 0;

  return (
    <AdminShell
      locale={locale}
      activeTab="overview"
      role={admin.role}
      userEmail={admin.email}
    >
      {isAccessDenied && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-[var(--status-warning-border)] bg-[var(--white-surface)] p-4 text-xs shadow-sm"
        >
          <div className="rounded-xl bg-[var(--status-warning-bg)] p-2 text-[var(--status-warning-text)]">
            <ShieldAlert className="size-4 shrink-0" />
          </div>
          <div>
            <p className="font-bold text-[var(--navy)]">
              {copy.overview.deniedBannerTitle}
            </p>
            <p className="text-foreground/75 mt-0.5">
              {copy.overview.deniedBannerDesc}
            </p>
          </div>
        </div>
      )}

      {/* Executive Command Center Hero with 3D Telemetry Globe */}
      <section className="admin-ops-hero p-6 sm:p-8">
        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glacier-highlight)]/35 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[var(--glacier-highlight)] backdrop-blur-sm">
                <Sparkles className="size-3" aria-hidden="true" />
                {copy.nav.commandCenterTag}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-[var(--navy)]/50 px-3 py-1 text-[11px] font-semibold text-white/85">
                {copy.overview.roleBadgePrefix}: {copy.nav.roleLabels[admin.role]}
              </span>
            </div>

            <div>
              <h2 className="editorial-heading text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                {copy.overview.heading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
                {copy.overview.subheading}
              </p>
              <p className="mt-3 text-xs text-white/60">
                {copy.overview.signedInAs}:{" "}
                <span dir="ltr" className="font-mono font-semibold text-white">
                  {admin.email}
                </span>
              </p>
            </div>

            {quickActions.length > 0 && (
              <div className="pt-1">
                <p className="mb-2 text-[10px] font-bold tracking-widest uppercase text-white/50">
                  {copy.overview.sections.quickActionsTitle}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {quickActions.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                          idx === 0
                            ? "bg-[var(--glacier)] text-[var(--navy)] shadow-lg hover:bg-[var(--glacier-highlight)]"
                            : "border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:border-[var(--glacier)]/60 hover:bg-white/18"
                        }`}
                      >
                        <Icon className="size-3.5" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="hidden justify-end lg:col-span-4 lg:flex">
            <div className="relative w-60">
              <Image
                src="/images/3d/ops-command-globe.png"
                alt={
                  isHe
                    ? "גלובוס שליטה תלת־ממדי"
                    : "3D Operations Command Telemetry Globe"
                }
                width={300}
                height={300}
                priority
                className="art-3d-float art-3d-cutout aspect-square w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Role-Gated KPI Telemetry Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overview.enquiries && (
          <div className="admin-kpi-card space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.overview.kpis.pendingEnquiries}
                </span>
                <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--navy)]">
                  {overview.enquiries.pendingCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
                <MessageSquareText className="size-5" aria-hidden="true" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="admin-kpi-meter">
                <span
                  className="admin-kpi-meter__bar"
                  style={{ width: `${enquiryPendingPct}%` }}
                />
              </div>
              <p className="text-foreground/60 flex justify-between text-[11px] tabular-nums">
                <span>
                  {copy.overview.kpis.totalEnquiries}:{" "}
                  {overview.enquiries.totalCount}
                </span>
                <span className="font-mono font-bold text-[var(--mountain-blue)]">
                  {enquiryPendingPct}%
                </span>
              </p>
            </div>
          </div>
        )}

        {overview.quotes && (
          <div className="admin-kpi-card space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.overview.kpis.activeQuotes}
                </span>
                <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--mountain-blue)]">
                  {overview.quotes.activeCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
                <FileCheck2 className="size-5" aria-hidden="true" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="admin-kpi-meter">
                <span
                  className="admin-kpi-meter__bar"
                  style={{ width: `${quoteAcceptedPct}%` }}
                />
              </div>
              <p className="text-foreground/60 flex justify-between text-[11px] tabular-nums">
                <span>
                  {copy.overview.kpis.acceptedQuotes}:{" "}
                  {overview.quotes.acceptedCount}
                </span>
                <span className="font-mono font-bold text-[var(--mountain-blue)]">
                  {quoteAcceptedPct}%
                </span>
              </p>
            </div>
          </div>
        )}

        {overview.bookings && (
          <div className="admin-kpi-card space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.overview.kpis.confirmedBookings}
                </span>
                <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--navy)]">
                  {overview.bookings.confirmedCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
                <CalendarCheck className="size-5" aria-hidden="true" />
              </div>
            </div>
            <p className="text-foreground/60 border-t border-[var(--border)] pt-2 text-[11px] tabular-nums">
              {copy.overview.kpis.pendingBookings}:{" "}
              <strong className="font-mono text-[var(--navy)]">
                {overview.bookings.pendingCount}
              </strong>
            </p>
          </div>
        )}

        {overview.catalog && (
          <div className="admin-kpi-card space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.overview.kpis.publishedTrips}
                </span>
                <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--deep-ocean)]">
                  {overview.catalog.publishedTripsCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--deep-ocean)]">
                <Mountain className="size-5" aria-hidden="true" />
              </div>
            </div>
            <p className="text-foreground/60 border-t border-[var(--border)] pt-2 text-[11px] tabular-nums">
              {copy.overview.kpis.openDepartures}:{" "}
              <strong className="font-mono text-[var(--navy)]">
                {overview.catalog.openDeparturesCount}
              </strong>
            </p>
          </div>
        )}

        {seoSummary && (
          <div className="admin-kpi-card space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.overview.sections.seoScoreLabel}
                </span>
                <p className="mt-1 font-mono text-3xl font-black tabular-nums text-[var(--mountain-blue)]">
                  {seoSummary.averageScore}%
                </p>
              </div>
              <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
                <Sparkles className="size-5" aria-hidden="true" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="admin-kpi-meter">
                <span
                  className="admin-kpi-meter__bar"
                  style={{ width: `${seoSummary.averageScore}%` }}
                />
              </div>
              <p className="text-foreground/60 flex justify-between text-[11px] tabular-nums">
                <span>
                  {copy.overview.sections.seoIndexedLabel}:{" "}
                  {seoSummary.indexedCount}/{seoSummary.totalRecords}
                </span>
                <Link
                  href={`/${locale}/admin/seo`}
                  className="font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
                >
                  {copy.nav.tabs.seo}
                </Link>
              </p>
            </div>
          </div>
        )}

        {overview.reports && (
          <>
            <div className="admin-kpi-card space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                    {copy.overview.kpis.collectedRevenue}
                  </span>
                  <p
                    dir="ltr"
                    className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]"
                  >
                    {formatMoney(
                      createMoney(
                        overview.reports.totalRevenuePaidCents,
                        "USD",
                      ),
                      locale,
                    )}
                  </p>
                </div>
                <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
                  <DollarSign className="size-5" aria-hidden="true" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="admin-kpi-meter">
                  <span
                    className="admin-kpi-meter__bar"
                    style={{ width: `${collectionPct}%` }}
                  />
                </div>
                <p className="text-foreground/60 flex justify-between text-[11px] tabular-nums">
                  <span>{copy.overview.kpis.outstandingBalance}</span>
                  <span className="font-mono font-bold text-[var(--mountain-blue)]">
                    {collectionPct}%
                  </span>
                </p>
              </div>
            </div>

            <div className="admin-kpi-card space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                    {copy.overview.kpis.outstandingBalance}
                  </span>
                  <p
                    dir="ltr"
                    className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--mountain-blue)]"
                  >
                    {formatMoney(
                      createMoney(
                        overview.reports.totalOutstandingBalanceCents,
                        "USD",
                      ),
                      locale,
                    )}
                  </p>
                </div>
                <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
                  <TrendingUp className="size-5" aria-hidden="true" />
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {!hasAnySection && (
        <div className="surface-card p-8 text-center">
          <ShieldCheck className="mx-auto size-10 text-[var(--mountain-blue)]" />
          <h3 className="mt-3 text-lg font-bold text-[var(--navy)]">
            {copy.overview.noSectionsTitle}
          </h3>
          <p className="text-foreground/70 mt-1 text-sm">
            {copy.overview.noSectionsDesc}
          </p>
        </div>
      )}

      {/* Role-Gated Operational Queue Panels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {overview.enquiries && (
          <section className="surface-card overflow-hidden lg:col-span-6">
            <div className="border-border/70 flex items-center justify-between gap-3 border-b px-6 py-4">
              <div>
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {copy.overview.sections.enquiriesTitle}
                </h3>
                <p className="text-foreground/60 text-xs">
                  {copy.overview.sections.enquiriesDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/admin/enquiries`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
              >
                <span>{copy.overview.sections.openWorkspace}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="divide-border/60 divide-y px-6">
              {overview.enquiries.recent.length === 0 ? (
                <p className="text-foreground/60 py-8 text-center text-xs">
                  {copy.overview.sections.emptyEnquiries}
                </p>
              ) : (
                overview.enquiries.recent.map((enq) => (
                  <div
                    key={enq.id}
                    className="flex items-center justify-between gap-4 py-3.5 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          dir="ltr"
                          className="font-mono font-bold text-[var(--navy)]"
                        >
                          {enq.reference}
                        </span>
                        <span className="text-foreground/50">•</span>
                        <span className="truncate font-semibold">
                          {enq.customerName}
                        </span>
                      </div>
                      <p className="text-foreground/70 mt-0.5 truncate">
                        {enq.tripTitle} • {enq.travelersCount}{" "}
                        {enq.travelersCount === 1
                          ? copy.common.trekker
                          : copy.common.trekkers}
                      </p>
                    </div>
                    <Badge
                      variant={enq.status === "QUOTED" ? "success" : "outline"}
                      className={
                        enq.status === "QUOTED"
                          ? ""
                          : "border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] text-[var(--status-pending-text)]"
                      }
                    >
                      {copy.enquiries.statuses[
                        enq.status as keyof typeof copy.enquiries.statuses
                      ] || enq.status}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {overview.quotes && (
          <section className="surface-card overflow-hidden lg:col-span-6">
            <div className="border-border/70 flex items-center justify-between gap-3 border-b px-6 py-4">
              <div>
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {copy.overview.sections.quotesTitle}
                </h3>
                <p className="text-foreground/60 text-xs">
                  {copy.overview.sections.quotesDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/admin/quotes`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
              >
                <span>{copy.overview.sections.openWorkspace}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="divide-border/60 divide-y px-6">
              {overview.quotes.recent.length === 0 ? (
                <p className="text-foreground/60 py-8 text-center text-xs">
                  {copy.overview.sections.emptyQuotes}
                </p>
              ) : (
                overview.quotes.recent.map((q) => (
                  <div
                    key={q.id}
                    className="flex items-center justify-between gap-4 py-3.5 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Link
                          dir="ltr"
                          href={`/${locale}/quotes/${q.reference}`}
                          className="font-mono font-bold text-[var(--navy)] hover:underline"
                        >
                          {q.reference}
                        </Link>
                        <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
                          v{q.version}
                        </Badge>
                        <span className="truncate font-semibold">
                          {q.customerName}
                        </span>
                      </div>
                      <p className="text-foreground/70 mt-0.5 truncate">
                        {q.tripTitle}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        dir="ltr"
                        className="font-mono font-bold tabular-nums text-[var(--navy)]"
                      >
                        {formatMoney(
                          createMoney(
                            q.netTotalCents,
                            q.currency as CurrencyCode,
                          ),
                          locale,
                        )}
                      </span>
                      <Badge
                        variant={
                          q.status === "ACCEPTED"
                            ? "success"
                            : q.status === "REJECTED" || q.status === "EXPIRED"
                              ? "destructive"
                              : "secondary"
                        }
                      >
                        {copy.quotes.statuses[
                          q.status as keyof typeof copy.quotes.statuses
                        ] || q.status}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {overview.bookings && (
          <section className="surface-card overflow-hidden lg:col-span-6">
            <div className="border-border/70 flex items-center justify-between gap-3 border-b px-6 py-4">
              <div>
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {copy.overview.sections.bookingsTitle}
                </h3>
                <p className="text-foreground/60 text-xs">
                  {copy.overview.sections.bookingsDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/admin/bookings`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
              >
                <span>{copy.overview.sections.openWorkspace}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="divide-border/60 divide-y px-6">
              {overview.bookings.recent.length === 0 ? (
                <p className="text-foreground/60 py-8 text-center text-xs">
                  {copy.overview.sections.emptyBookings}
                </p>
              ) : (
                overview.bookings.recent.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between gap-4 py-3.5 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Link
                          dir="ltr"
                          href={`/${locale}/booking/${b.reference}`}
                          className="font-mono font-bold text-[var(--navy)] hover:underline"
                        >
                          {b.reference}
                        </Link>
                        <span className="truncate font-semibold">
                          {b.customerName}
                        </span>
                      </div>
                      <p className="text-foreground/70 mt-0.5 truncate">
                        {b.tripTitle} • {dateFmt.format(b.departureDate)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        dir="ltr"
                        className="font-mono font-bold tabular-nums text-[var(--deep-ocean)]"
                      >
                        {formatMoney(
                          createMoney(
                            b.paidAmountCents,
                            b.currency as CurrencyCode,
                          ),
                          locale,
                        )}
                      </span>
                      <Badge
                        variant={
                          b.status === "CONFIRMED"
                            ? "success"
                            : b.status === "CANCELLED"
                              ? "destructive"
                              : "outline"
                        }
                        className={
                          b.status === "PENDING_PAYMENT"
                            ? "border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] text-[var(--status-pending-text)]"
                            : ""
                        }
                      >
                        {copy.bookings.statuses[
                          b.status as keyof typeof copy.bookings.statuses
                        ] || b.status}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {overview.catalog && (
          <section className="surface-card overflow-hidden lg:col-span-6">
            <div className="border-border/70 flex items-center justify-between gap-3 border-b px-6 py-4">
              <div>
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {copy.overview.sections.catalogTitle}
                </h3>
                <p className="text-foreground/60 text-xs">
                  {copy.overview.sections.catalogDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/admin/catalog`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
              >
                <span>{copy.overview.sections.openWorkspace}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 border-b border-[var(--border)] bg-[var(--cloud-white)] px-6 py-3 text-xs">
              <div>
                <span className="text-foreground/60 block">
                  {copy.overview.sections.totalTripsLabel}
                </span>
                <span className="font-mono text-sm font-bold text-[var(--navy)]">
                  {overview.catalog.totalTripsCount}
                </span>
              </div>
              <div>
                <span className="text-foreground/60 block">
                  {copy.overview.sections.activeRulesLabel}
                </span>
                <span className="font-mono text-sm font-bold text-[var(--mountain-blue)]">
                  {overview.catalog.activeRulesCount}
                </span>
              </div>
            </div>
            <div className="divide-border/60 divide-y px-6">
              {overview.catalog.upcomingDepartures.length === 0 ? (
                <p className="text-foreground/60 py-8 text-center text-xs">
                  {copy.overview.sections.emptyDepartures}
                </p>
              ) : (
                overview.catalog.upcomingDepartures.map((dep) => {
                  const fillPercent = Math.min(
                    100,
                    Math.round(
                      (dep.bookedSeats / Math.max(1, dep.maxCapacity)) * 100,
                    ),
                  );
                  const tone =
                    dep.status === "FULL" || fillPercent >= 100
                      ? "full"
                      : dep.status === "LIMITED" || fillPercent >= 75
                        ? "limited"
                        : "open";
                  return (
                    <div
                      key={dep.id}
                      className="flex items-center justify-between gap-4 py-3 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold text-[var(--navy)]">
                          {isHe ? dep.tripTitleHe : dep.tripTitleEn}
                        </p>
                        <p
                          dir="ltr"
                          className="text-foreground/65 mt-0.5 inline-block font-mono text-[11px]"
                        >
                          {dateFmt.format(dep.startDate)} →{" "}
                          {dateFmt.format(dep.endDate)}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <div className="capacity-meter w-32">
                          <div className="flex items-center justify-between gap-1.5 font-mono text-[10px] tabular-nums text-foreground/75">
                            <span>
                              {dep.bookedSeats}/{dep.maxCapacity}
                            </span>
                            <span className="truncate font-sans text-[10px] text-foreground/55">
                              {copy.overview.sections.seatsLabel}
                            </span>
                          </div>
                          <div className="capacity-meter__track">
                            <span
                              className="capacity-meter__fill"
                              data-tone={tone}
                              style={{ width: `${fillPercent}%` }}
                            />
                          </div>
                        </div>
                        <Badge variant="outline">
                          {copy.catalog.departureStatuses[
                            dep.status as keyof typeof copy.catalog.departureStatuses
                          ] || dep.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}

        {seoSummary && (
          <section className="art-3d-card flex flex-col justify-between gap-4 p-6 text-white lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-[var(--glacier-highlight)]">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {copy.overview.sections.seoTitle}
                </span>
                <h3 className="editorial-heading text-xl font-semibold text-white">
                  {seoSummary.averageScore}% —{" "}
                  {seoSummary.needsAttentionCount === 0
                    ? copy.seo.statuses.OPTIMAL
                    : copy.seo.statuses.NEEDS_ATTENTION}
                </h3>
                <p className="text-xs leading-relaxed text-white/75">
                  {copy.overview.sections.seoDesc}
                </p>
              </div>
              <Image
                src="/images/3d/seo-radar-beacon.png"
                alt=""
                width={120}
                height={120}
                className="art-3d-float art-3d-cutout size-24 shrink-0 sm:size-28"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-4 text-xs text-white/80">
                <span>
                  <strong className="font-mono text-white">
                    {seoSummary.indexedCount}
                  </strong>{" "}
                  {copy.seo.kpis.indexedPages}
                </span>
                <span>
                  <strong className="font-mono text-[var(--glacier-highlight)]">
                    {seoSummary.needsAttentionCount}
                  </strong>{" "}
                  {copy.seo.kpis.needsAttention}
                </span>
              </div>
              <Link
                href={`/${locale}/admin/seo`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--glacier)] px-4 py-1.5 text-xs font-bold text-[var(--navy)] transition hover:bg-[var(--glacier-highlight)]"
              >
                <span>{copy.overview.sections.openWorkspace}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </section>
        )}

        {overview.reports && (
          <section className="surface-card overflow-hidden lg:col-span-6">
            <div className="border-border/70 flex items-center justify-between gap-3 border-b px-6 py-4">
              <div>
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {copy.overview.sections.reportsTitle}
                </h3>
                <p className="text-foreground/60 text-xs">
                  {copy.overview.sections.reportsDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/admin/reports`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
              >
                <span>{copy.overview.sections.openWorkspace}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 p-6 text-xs sm:grid-cols-4">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--cloud-white)] p-3.5">
                <span className="text-foreground/60 block">
                  {copy.overview.sections.quotedTotalLabel}
                </span>
                <span className="mt-1 block font-mono text-base font-black text-[var(--navy)]">
                  {formatMoney(
                    createMoney(overview.reports.totalQuotedCents, "USD"),
                    locale,
                  )}
                </span>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--cloud-white)] p-3.5">
                <span className="text-foreground/60 block">
                  {copy.overview.sections.funnelViewsLabel}
                </span>
                <span className="mt-1 block font-mono text-base font-black text-[var(--deep-ocean)]">
                  {overview.reports.tripViewsCount}
                </span>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--cloud-white)] p-3.5">
                <span className="text-foreground/60 block">
                  {copy.overview.sections.funnelBuilderLabel}
                </span>
                <span className="mt-1 block font-mono text-base font-black text-[var(--mountain-blue)]">
                  {overview.reports.builderStepsCount}
                </span>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--cloud-white)] p-3.5">
                <span className="text-foreground/60 block">
                  {copy.overview.sections.funnelConfirmedLabel}
                </span>
                <span className="mt-1 block font-mono text-base font-black text-[var(--navy)]">
                  {overview.reports.confirmedBookingsCount}
                </span>
              </div>
            </div>
          </section>
        )}

        {(canReadCustomers || canReadMessages) && (
          <section className="surface-card overflow-hidden lg:col-span-6">
            <div className="border-border/70 border-b px-6 py-4">
              <h3 className="text-base font-bold text-[var(--navy)]">
                {copy.overview.sections.directoryTitle}
              </h3>
              <p className="text-foreground/60 text-xs">
                {copy.overview.sections.directoryDesc}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
              {canReadCustomers && (
                <Link
                  href={`/${locale}/admin/customers`}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--cloud-white)] p-4 transition-colors hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]/60"
                >
                  <div className="flex items-center justify-between">
                    <Users className="size-5 text-[var(--mountain-blue)]" />
                    <ArrowRight className="size-4 text-[var(--mountain-blue)] transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-[var(--navy)]">
                    {copy.overview.sections.customersCardTitle}
                  </h4>
                  <p className="text-foreground/65 mt-1 text-xs">
                    {copy.overview.sections.customersCardDesc}
                  </p>
                </Link>
              )}

              {canReadMessages && (
                <Link
                  href={`/${locale}/admin/messages`}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--cloud-white)] p-4 transition-colors hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]/60"
                >
                  <div className="flex items-center justify-between">
                    <Bot className="size-5 text-[var(--mountain-blue)]" />
                    <ArrowRight className="size-4 text-[var(--mountain-blue)] transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-[var(--navy)]">
                    {copy.overview.sections.messagesCardTitle}
                  </h4>
                  <p className="text-foreground/65 mt-1 text-xs">
                    {copy.overview.sections.messagesCardDesc}
                  </p>
                </Link>
              )}
            </div>
          </section>
        )}

        {overview.audit && (
          <section className="surface-card overflow-hidden lg:col-span-12">
            <div className="border-border/70 flex items-center justify-between gap-3 border-b px-6 py-4">
              <div>
                <h3 className="flex items-center gap-2 text-base font-bold text-[var(--navy)]">
                  <Clock className="size-4 text-[var(--mountain-blue)]" />
                  <span>{copy.overview.sections.auditTitle}</span>
                </h3>
                <p className="text-foreground/60 text-xs">
                  {copy.overview.sections.auditDesc}
                </p>
              </div>
              {canReadReports && (
                <Link
                  href={`/${locale}/admin/reports`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mountain-blue)] hover:text-[var(--navy)]"
                >
                  <span>{copy.overview.sections.openWorkspace}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </Link>
              )}
            </div>
            {overview.audit.recent.length === 0 ? (
              <p className="text-foreground/60 px-6 py-8 text-center text-xs">
                {copy.overview.sections.emptyAudit}
              </p>
            ) : (
              <div className="overflow-x-auto px-6 py-3">
                <table className="w-full text-start text-xs">
                  <thead>
                    <tr className="border-border text-foreground/60 border-b text-start">
                      <th scope="col" className="py-2.5 pe-3 font-semibold">
                        {copy.reports.audit.headers.timestamp}
                      </th>
                      <th scope="col" className="py-2.5 pe-3 font-semibold">
                        {copy.reports.audit.headers.actor}
                      </th>
                      <th scope="col" className="py-2.5 pe-3 font-semibold">
                        {copy.reports.audit.headers.role}
                      </th>
                      <th scope="col" className="py-2.5 pe-3 font-semibold">
                        {copy.reports.audit.headers.action}
                      </th>
                      <th scope="col" className="py-2.5 pe-3 font-semibold">
                        {copy.reports.audit.headers.entity}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-border/50 divide-y">
                    {overview.audit.recent.map((entry) => (
                      <tr key={entry.id}>
                        <td className="text-foreground/70 py-2.5 pe-3 font-mono whitespace-nowrap">
                          {new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }).format(entry.createdAt)}
                        </td>
                        <td
                          dir="ltr"
                          className="py-2.5 pe-3 font-medium text-[var(--navy)]"
                        >
                          {entry.actorEmail}
                        </td>
                        <td className="py-2.5 pe-3">
                          <Badge variant="outline" className="text-[10px]">
                            {entry.actorRole}
                          </Badge>
                        </td>
                        <td
                          dir="ltr"
                          className="py-2.5 pe-3 font-mono font-semibold text-[var(--mountain-blue)]"
                        >
                          {entry.action}
                        </td>
                        <td
                          dir="ltr"
                          className="text-foreground/70 py-2.5 pe-3 font-mono"
                        >
                          {entry.entityType}:{entry.entityId}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </AdminShell>
  );
}
