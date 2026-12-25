import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { requireAdmin } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import { getAdminOverviewData } from "@/server/db/repositories/admin-overview-repository";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { createMoney, formatMoney, CurrencyCode } from "@/lib/money/currency";
import { AdminNav } from "@/components/layout/admin-nav";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
  const messages = getMessages(locale);
  const copy = getAdminCopy(locale);
  const isHe = locale === "he";
  const isAccessDenied = denied === "1";

  const canReadEnquiries = hasAdminPermission(admin.role, "enquiries:read");
  const canReadQuotes = hasAdminPermission(admin.role, "quotes:read");
  const canReadBookings = hasAdminPermission(admin.role, "bookings:read");
  const canReadCatalog = hasAdminPermission(admin.role, "catalog:read");
  const canReadCustomers = hasAdminPermission(admin.role, "customers:read");
  const canReadMessages = hasAdminPermission(admin.role, "messages:read");
  const canReadReports = hasAdminPermission(admin.role, "reports:read");
  const canReadAudit = hasAdminPermission(admin.role, "audit:read");

  const overview = await getAdminOverviewData({
    canReadEnquiries,
    canReadQuotes,
    canReadBookings,
    canReadCatalog,
    canReadReports,
    canReadAudit,
  });

  const dateFmt = new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const quickLinks = [
    canReadEnquiries
      ? {
          href: `/${locale}/admin/enquiries`,
          label: copy.nav.tabs.enquiries,
          icon: MessageSquareText,
        }
      : null,
    canReadQuotes
      ? {
          href: `/${locale}/admin/quotes`,
          label: copy.nav.tabs.quotes,
          icon: FileCheck2,
        }
      : null,
    canReadBookings
      ? {
          href: `/${locale}/admin/bookings`,
          label: copy.nav.tabs.bookings,
          icon: CalendarCheck,
        }
      : null,
    canReadCatalog
      ? {
          href: `/${locale}/admin/catalog`,
          label: copy.nav.tabs.catalog,
          icon: Mountain,
        }
      : null,
    canReadCustomers
      ? {
          href: `/${locale}/admin/customers`,
          label: copy.nav.tabs.customers,
          icon: Users,
        }
      : null,
    canReadMessages
      ? {
          href: `/${locale}/admin/messages`,
          label: copy.nav.tabs.messages,
          icon: Bot,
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
    Boolean(overview.reports) ||
    Boolean(overview.audit) ||
    canReadCustomers ||
    canReadMessages;

  return (
    <div className="admin-page min-h-screen pb-16">
      <AdminNav
        locale={locale}
        activeTab="overview"
        role={admin.role}
        messages={messages}
      />

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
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

        {/* Role & Workspace Summary Card */}
        <div className="surface-card flex flex-col justify-between gap-4 p-6 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="editorial-heading text-xl font-semibold text-[var(--navy)] sm:text-2xl">
                {copy.overview.heading}
              </h2>
              <Badge variant="success">
                {copy.overview.roleBadgePrefix}: {copy.nav.roleLabels[admin.role]}
              </Badge>
            </div>
            <p className="text-foreground/70 mt-1 text-sm">
              {copy.overview.subheading}
            </p>
            <p className="text-foreground/60 mt-2 font-mono text-xs">
              {copy.overview.signedInAs}: {admin.email}
            </p>
          </div>

          {quickLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {quickLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--cloud-white)] px-3.5 py-1.5 text-xs font-bold text-[var(--navy)] transition-colors hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
                  >
                    <Icon className="size-3.5 text-[var(--mountain-blue)]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Role-Gated KPI Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overview.enquiries && (
            <Card className="surface-card border-0">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                    {copy.overview.kpis.pendingEnquiries}
                  </span>
                  <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                    {overview.enquiries.pendingCount}
                  </p>
                  <span className="text-foreground/55 text-[11px]">
                    {copy.overview.kpis.totalEnquiries}:{" "}
                    {overview.enquiries.totalCount}
                  </span>
                </div>
                <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
                  <MessageSquareText className="size-5" />
                </div>
              </CardContent>
            </Card>
          )}

          {overview.quotes && (
            <Card className="surface-card border-0">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                    {copy.overview.kpis.activeQuotes}
                  </span>
                  <p className="mt-1 font-mono text-2xl font-black text-[var(--mountain-blue)]">
                    {overview.quotes.activeCount}
                  </p>
                  <span className="text-foreground/55 text-[11px]">
                    {copy.overview.kpis.acceptedQuotes}:{" "}
                    {overview.quotes.acceptedCount}
                  </span>
                </div>
                <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
                  <FileCheck2 className="size-5" />
                </div>
              </CardContent>
            </Card>
          )}

          {overview.bookings && (
            <Card className="surface-card border-0">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                    {copy.overview.kpis.confirmedBookings}
                  </span>
                  <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                    {overview.bookings.confirmedCount}
                  </p>
                  <span className="text-foreground/55 text-[11px]">
                    {copy.overview.kpis.pendingBookings}:{" "}
                    {overview.bookings.pendingCount}
                  </span>
                </div>
                <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
                  <CalendarCheck className="size-5" />
                </div>
              </CardContent>
            </Card>
          )}

          {overview.catalog && (
            <Card className="surface-card border-0">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                    {copy.overview.kpis.publishedTrips}
                  </span>
                  <p className="mt-1 font-mono text-2xl font-black text-[var(--deep-ocean)]">
                    {overview.catalog.publishedTripsCount}
                  </p>
                  <span className="text-foreground/55 text-[11px]">
                    {copy.overview.kpis.openDepartures}:{" "}
                    {overview.catalog.openDeparturesCount}
                  </span>
                </div>
                <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--deep-ocean)]">
                  <Mountain className="size-5" />
                </div>
              </CardContent>
            </Card>
          )}

          {overview.reports && (
            <>
              <Card className="surface-card border-0">
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                      {copy.overview.kpis.collectedRevenue}
                    </span>
                    <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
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
                    <DollarSign className="size-5" />
                  </div>
                </CardContent>
              </Card>

              <Card className="surface-card border-0">
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                      {copy.overview.kpis.outstandingBalance}
                    </span>
                    <p className="mt-1 font-mono text-2xl font-black text-[var(--mountain-blue)]">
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
                    <TrendingUp className="size-5" />
                  </div>
                </CardContent>
              </Card>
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
                          <span className="font-mono font-bold text-[var(--navy)]">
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
                        <span className="font-mono font-bold text-[var(--navy)]">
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
                        <span className="font-mono font-bold text-[var(--deep-ocean)]">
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
                  overview.catalog.upcomingDepartures.map((dep) => (
                    <div
                      key={dep.id}
                      className="flex items-center justify-between gap-4 py-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[var(--navy)]">
                          {isHe ? dep.tripTitleHe : dep.tripTitleEn}
                        </p>
                        <p className="text-foreground/65 mt-0.5 font-mono text-[11px]">
                          {dateFmt.format(dep.startDate)} →{" "}
                          {dateFmt.format(dep.endDate)}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="text-foreground/75 font-mono text-[11px]">
                          {dep.bookedSeats}/{dep.maxCapacity}{" "}
                          {copy.overview.sections.seatsLabel}
                        </span>
                        <Badge variant="outline">
                          {copy.catalog.departureStatuses[
                            dep.status as keyof typeof copy.catalog.departureStatuses
                          ] || dep.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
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
                        <th className="py-2.5 pe-3 font-semibold">
                          {copy.reports.audit.headers.timestamp}
                        </th>
                        <th className="py-2.5 pe-3 font-semibold">
                          {copy.reports.audit.headers.actor}
                        </th>
                        <th className="py-2.5 pe-3 font-semibold">
                          {copy.reports.audit.headers.role}
                        </th>
                        <th className="py-2.5 pe-3 font-semibold">
                          {copy.reports.audit.headers.action}
                        </th>
                        <th className="py-2.5 pe-3 font-semibold">
                          {copy.reports.audit.headers.entity}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-border/50 divide-y">
                      {overview.audit.recent.map((entry) => (
                        <tr key={entry.id}>
                          <td className="text-foreground/70 py-2.5 pe-3 font-mono whitespace-nowrap">
                            {new Intl.DateTimeFormat(
                              isHe ? "he-IL" : "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            ).format(entry.createdAt)}
                          </td>
                          <td className="py-2.5 pe-3 font-medium text-[var(--navy)]">
                            {entry.actorEmail}
                          </td>
                          <td className="py-2.5 pe-3">
                            <Badge variant="outline" className="text-[10px]">
                              {entry.actorRole}
                            </Badge>
                          </td>
                          <td className="py-2.5 pe-3 font-mono font-semibold text-[var(--mountain-blue)]">
                            {entry.action}
                          </td>
                          <td className="text-foreground/70 py-2.5 pe-3 font-mono">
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
      </div>
    </div>
  );
}
