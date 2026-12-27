import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { requireAdminRole } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import { getAllEnquiries } from "@/server/db/repositories/enquiry-repository";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminShell } from "@/components/layout/admin-shell";
import { AdminEnquiryActions } from "@/features/enquiries/components/admin-enquiry-actions";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquareText,
  Clock,
  CheckCircle2,
  Calendar,
  Users,
  MessageCircle,
  ExternalLink,
} from "lucide-react";

interface AdminEnquiriesPageProps {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{ status?: string }>;
}

export async function generateMetadata({
  params,
}: AdminEnquiriesPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).enquiries.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminEnquiriesPage({
  params,
  searchParams,
}: AdminEnquiriesPageProps) {
  const { locale: rawLocale } = await params;
  const { status: statusFilter } = await searchParams;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/enquiries`,
    "enquiries:read",
  );
  const copy = getAdminCopy(locale);
  const isHe = locale === "he";

  const canWriteEnquiries = hasAdminPermission(admin.role, "enquiries:write");
  const canWriteQuotes = hasAdminPermission(admin.role, "quotes:write");

  const allEnquiries = await getAllEnquiries();
  const activeFilter =
    statusFilter && statusFilter !== "ALL" ? statusFilter : undefined;
  const enquiries = activeFilter
    ? allEnquiries.filter((e) => e.status === activeFilter)
    : allEnquiries;

  const totalCount = allEnquiries.length;
  const pendingCount = allEnquiries.filter((e) => e.status === "PENDING").length;
  const quotedCount = allEnquiries.filter((e) => e.status === "QUOTED").length;

  return (
    <AdminShell
      locale={locale}
      activeTab="enquiries"
      role={admin.role}
      userEmail={admin.email}
    >
      <div>
        {/* Metrics Row */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.enquiries.totalEnquiries}
              </span>
              <p className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]">
                {totalCount}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
              <MessageSquareText className="size-5" aria-hidden="true" />
            </div>
          </div>

          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.enquiries.pendingReview}
              </span>
              <p className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--mountain-blue)]">
                {pendingCount}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
              <Clock className="size-5" aria-hidden="true" />
            </div>
          </div>

          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.enquiries.quoted}
              </span>
              <p className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]">
                {quotedCount}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
              <CheckCircle2 className="size-5" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Enquiries Table Card */}
        <div className="admin-table overflow-hidden rounded-3xl border">
          <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
            <h2 className="editorial-heading text-lg font-semibold text-[var(--navy)]">
              {copy.enquiries.tableTitle}{" "}
              <span className="font-mono text-sm font-bold text-[var(--mountain-blue)]">
                ({enquiries.length})
              </span>
            </h2>
            <div className="admin-filter-pills">
              {(["ALL", "PENDING", "REVIEWING", "QUOTED", "CLOSED"] as const).map(
                (st) => {
                  const active =
                    (st === "ALL" && !activeFilter) || activeFilter === st;
                  return (
                    <Link
                      key={st}
                      href={
                        st === "ALL"
                          ? `/${locale}/admin/enquiries`
                          : `/${locale}/admin/enquiries?status=${st}`
                      }
                      data-active={active ? "true" : "false"}
                      className="admin-filter-pill"
                    >
                      {copy.enquiries.statuses[st]}
                    </Link>
                  );
                },
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="border-border/70 border-b text-xs font-semibold tracking-wider uppercase">
                <tr>
                  <th scope="col" className="px-6 py-3.5 text-start">
                    {copy.enquiries.headers.refDate}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-start">
                    {copy.enquiries.headers.leadTraveler}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-start">
                    {copy.enquiries.headers.trekParty}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-start">
                    {copy.enquiries.headers.datesDuration}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-center">
                    {copy.enquiries.headers.status}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-end">
                    {copy.enquiries.headers.actions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {enquiries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enq) => {
                    const waText = `${copy.enquiries.whatsappTemplatePrefix} ${enq.customer.name}, Shalom Treks Kathmandu (${enq.reference} · ${enq.tripTitle}).`;
                    const waUrl = `https://wa.me/${enq.customer.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(waText)}`;
                    const hasQuotes = enq.quotes && enq.quotes.length > 0;
                    const statusLabel =
                      copy.enquiries.statuses[
                        enq.status as keyof typeof copy.enquiries.statuses
                      ] || enq.status;

                    return (
                      <tr key={enq.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 align-top">
                          <span dir="ltr" className="inline-block font-mono text-xs font-bold text-[var(--navy)]">
                            {enq.reference}
                          </span>
                          <span className="text-foreground/50 block text-[11px]">
                            {new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }).format(enq.createdAt)}
                          </span>
                          <span dir="ltr" className="bg-muted text-foreground/60 mt-1 inline-block rounded-md px-1.5 py-0.5 font-mono text-[10px]">
                            {enq.source}
                          </span>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <span className="text-foreground font-semibold">
                            {enq.customer.name}
                          </span>
                          <div dir="ltr" className="text-foreground/75 font-mono text-xs">
                            {enq.customer.email}
                          </div>
                          <div dir="ltr" className="text-foreground/75 font-mono text-xs">
                            {enq.customer.phone}
                          </div>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <span className="font-bold text-[var(--navy)]">
                            {enq.tripTitle}
                          </span>
                          <div className="text-foreground/70 flex items-center gap-1.5 text-xs">
                            <Users className="size-3 text-[var(--mountain-blue)]" />
                            <span>
                              {enq.travelersCount}{" "}
                              {enq.travelersCount > 1
                                ? copy.common.trekkers
                                : copy.common.trekker}
                            </span>
                          </div>
                          {enq.message && (
                            <p
                              className="text-foreground/60 mt-1 max-w-xs truncate text-[11px]"
                              title={enq.message}
                            >
                              &ldquo;{enq.message}&rdquo;
                            </p>
                          )}
                        </td>

                        <td className="text-foreground/80 px-6 py-4 align-top text-xs">
                          <div className="flex items-center gap-1">
                            <Calendar className="size-3 text-[var(--mountain-blue)]" />
                            <span>
                              {enq.preferredStartDate
                                ? new Intl.DateTimeFormat(
                                    isHe ? "he-IL" : "en-US",
                                    {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    },
                                  ).format(enq.preferredStartDate)
                                : copy.common.flexible}
                            </span>
                          </div>
                          {enq.customDurationDays && (
                            <span className="text-foreground/60 block text-[11px]">
                              {enq.customDurationDays}{" "}
                              {copy.enquiries.durationDaysSuffix}
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-4 text-center align-top">
                          {enq.status === "QUOTED" ? (
                            <Badge variant="success">{statusLabel}</Badge>
                          ) : enq.status === "CLOSED" ? (
                            <Badge variant="secondary">{statusLabel}</Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] text-[var(--status-pending-text)]"
                            >
                              {statusLabel}
                            </Badge>
                          )}
                        </td>

                        <td className="px-6 py-4 text-end align-top">
                          <div className="flex flex-wrap items-center justify-end gap-2">
                            <AdminEnquiryActions
                              enquiry={{
                                reference: enq.reference,
                                status: enq.status,
                                tripTitle: enq.tripTitle,
                                customerName: enq.customer.name,
                                travelersCount: enq.travelersCount,
                                customDurationDays: enq.customDurationDays,
                                defaultBasePriceCents:
                                  enq.trip?.basePriceCents ?? 95000,
                              }}
                              locale={locale}
                              canWriteEnquiries={canWriteEnquiries}
                              canWriteQuotes={canWriteQuotes}
                            />

                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--cloud-white)] px-2.5 py-1 text-xs font-semibold text-[var(--deep-ocean)] transition-colors hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
                              title={copy.enquiries.whatsappTitle}
                            >
                              <MessageCircle className="size-3.5 text-[var(--mountain-blue)]" />
                              <span>{copy.common.whatsapp}</span>
                            </a>

                            {hasQuotes && (
                              <Link
                                href={`/${locale}/quotes/${enq.quotes[0].reference}`}
                                className="inline-flex items-center gap-1 rounded-lg bg-[var(--navy)] px-2.5 py-1 text-xs font-bold text-[var(--glacier-highlight)] transition-colors hover:bg-[var(--deep-ocean)]"
                              >
                                <span>{copy.enquiries.viewQuoteBtn}</span>
                                <ExternalLink className="size-3" />
                              </Link>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
