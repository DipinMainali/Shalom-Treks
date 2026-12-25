import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { requireAdminRole } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import { getAllQuotes } from "@/server/db/repositories/quote-repository";
import { createMoney, formatMoney, CurrencyCode } from "@/lib/money/currency";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminNav } from "@/components/layout/admin-nav";
import { StaffReviseModal } from "@/features/quotes/components/staff-revise-modal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Users,
} from "lucide-react";

interface AdminQuotesPageProps {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{ status?: string }>;
}

export async function generateMetadata({
  params,
}: AdminQuotesPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).quotes.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminQuotesPage({
  params,
  searchParams,
}: AdminQuotesPageProps) {
  const { locale: rawLocale } = await params;
  const { status: statusFilter } = await searchParams;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/quotes`,
    "quotes:read",
  );
  const messages = getMessages(locale);
  const copy = getAdminCopy(locale);
  const isHe = locale === "he";

  const canWriteQuotes = hasAdminPermission(admin.role, "quotes:write");

  const allQuotes = await getAllQuotes();
  const activeFilter =
    statusFilter && statusFilter !== "ALL" ? statusFilter : undefined;
  const quotes = activeFilter
    ? allQuotes.filter((q) => q.status === activeFilter)
    : allQuotes;

  const now = new Date();
  const totalCount = allQuotes.length;
  const acceptedCount = allQuotes.filter((q) => q.status === "ACCEPTED").length;
  const activeCount = allQuotes.filter(
    (q) => q.status === "ISSUED" && now <= q.validUntil,
  ).length;
  const expiredCount = allQuotes.filter(
    (q) =>
      q.status === "EXPIRED" || (q.status === "ISSUED" && now > q.validUntil),
  ).length;

  return (
    <div className="admin-page min-h-screen pb-16">
      <AdminNav
        locale={locale}
        activeTab="quotes"
        role={admin.role}
        messages={messages}
      />

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Metrics Row */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.quotes.totalQuotes}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                  {totalCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
                <FileCheck2 className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.quotes.activeLocked}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--mountain-blue)]">
                  {activeCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--glacier)]/18 p-2.5 text-[var(--mountain-blue)]">
                <ShieldCheck className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.quotes.accepted}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-[var(--navy)]">
                  {acceptedCount}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
                <CheckCircle2 className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card className="surface-card border-0">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                  {copy.quotes.expired}
                </span>
                <p className="mt-1 font-mono text-2xl font-black text-rose-600">
                  {expiredCount}
                </p>
              </div>
              <div className="rounded-xl bg-rose-500/10 p-2.5 text-rose-600">
                <AlertTriangle className="size-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quotes Table Card */}
        <div className="admin-table overflow-hidden rounded-3xl border">
          <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
            <h2 className="text-base font-bold text-[var(--navy)]">
              {copy.quotes.tableTitle} ({quotes.length})
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {(
                [
                  "ALL",
                  "ISSUED",
                  "ACCEPTED",
                  "CHANGES_REQUESTED",
                  "REJECTED",
                  "SUPERSEDED",
                ] as const
              ).map((st) => {
                const active =
                  (st === "ALL" && !activeFilter) || activeFilter === st;
                return (
                  <Link
                    key={st}
                    href={
                      st === "ALL"
                        ? `/${locale}/admin/quotes`
                        : `/${locale}/admin/quotes?status=${st}`
                    }
                    className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                      active
                        ? "bg-[var(--navy)] text-white"
                        : "bg-[var(--cloud-white)] text-[var(--deep-ocean)] hover:bg-[var(--ice-blue)]"
                    }`}
                  >
                    {copy.quotes.statuses[st]}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="border-border/70 bg-muted/40 text-foreground/75 border-b text-xs font-semibold tracking-wider uppercase">
                <tr>
                  <th scope="col" className="px-6 py-3.5">
                    {copy.quotes.headers.quoteRefVer}
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    {copy.quotes.headers.customer}
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    {copy.quotes.headers.trekRoute}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-end">
                    {copy.quotes.headers.lockedTotal}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-center">
                    {copy.quotes.headers.status}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-end">
                    {copy.quotes.headers.actions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {quotes.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  quotes.map((q) => {
                    const isExpired =
                      q.status === "EXPIRED" ||
                      (q.status === "ISSUED" && now > q.validUntil);
                    const currency = q.currency as CurrencyCode;

                    return (
                      <tr key={q.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 align-top">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-xs font-extrabold text-[var(--navy)]">
                              {q.reference}
                            </span>
                            <Badge
                              variant="outline"
                              className="px-1.5 py-0 text-[10px]"
                            >
                              v{q.version}
                            </Badge>
                          </div>
                          <span className="text-foreground/50 block text-[11px]">
                            {copy.quotes.validUntilLabel}{" "}
                            {new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }).format(q.validUntil)}
                          </span>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <span className="text-foreground font-semibold">
                            {q.customer.name}
                          </span>
                          <div className="text-foreground/75 font-mono text-xs">
                            {q.customer.email}
                          </div>
                          <div className="text-foreground/75 font-mono text-xs">
                            {q.customer.phone}
                          </div>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <span className="font-bold text-[var(--navy)]">
                            {q.tripTitle}
                          </span>
                          <div className="text-foreground/70 flex items-center gap-1.5 text-xs">
                            <Users className="size-3 text-[var(--mountain-blue)]" />
                            <span>
                              {q.travelersCount}{" "}
                              {q.travelersCount > 1
                                ? copy.common.trekkers
                                : copy.common.trekker}{" "}
                              • {q.durationDays} {copy.common.days}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-end align-top">
                          <span className="font-mono text-base font-black text-[var(--navy)]">
                            {formatMoney(
                              createMoney(q.netTotalCents, currency),
                              locale,
                            )}
                          </span>
                          <span className="text-foreground/60 block text-[11px]">
                            {formatMoney(
                              createMoney(q.perPersonCents, currency),
                              locale,
                            )}{" "}
                            {copy.quotes.perPaxLabel}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-center align-top">
                          {q.status === "ACCEPTED" ? (
                            <Badge variant="success">
                              {copy.quotes.statuses.ACCEPTED}
                            </Badge>
                          ) : q.status === "REJECTED" ? (
                            <Badge variant="destructive">
                              {copy.quotes.statuses.REJECTED}
                            </Badge>
                          ) : q.status === "SUPERSEDED" ? (
                            <Badge variant="secondary">
                              {copy.quotes.statuses.SUPERSEDED}
                            </Badge>
                          ) : q.status === "CHANGES_REQUESTED" ? (
                            <Badge
                              variant="outline"
                              className="border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] text-[var(--status-warning-text)]"
                            >
                              {copy.quotes.statuses.CHANGES_REQUESTED}
                            </Badge>
                          ) : isExpired ? (
                            <Badge variant="destructive">
                              {copy.quotes.statuses.EXPIRED}
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="border-[var(--status-confirmed-border)] bg-[var(--status-confirmed-bg)] text-[var(--status-confirmed-text)]"
                            >
                              {copy.quotes.statuses.ISSUED}
                            </Badge>
                          )}
                        </td>

                        <td className="px-6 py-4 text-end align-top">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/${locale}/quotes/${q.reference}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--cloud-white)] px-2.5 py-1 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--ice-blue)]"
                            >
                              <span>{copy.common.view}</span>
                              <ExternalLink className="size-3" />
                            </Link>

                            {canWriteQuotes && (
                              <StaffReviseModal
                                quote={{
                                  reference: q.reference,
                                  version: q.version,
                                  tripTitle: q.tripTitle,
                                  customerName: q.customer.name,
                                  netTotalCents: q.netTotalCents,
                                  currency: q.currency,
                                }}
                                locale={locale}
                                messages={{
                                  adminReviseQuote: copy.quotes.reviseModal.modalTitle,
                                  adminAdjustmentLabel:
                                    copy.quotes.reviseModal.adjustmentLabel,
                                  adminReviseNotes: copy.quotes.reviseModal.notesLabel,
                                  adminReviseTerms: copy.quotes.reviseModal.termsLabel,
                                  adminCreateRevisionBtn:
                                    copy.quotes.reviseModal.submitBtn,
                                  closeBtn: copy.common.close,
                                }}
                              />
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
    </div>
  );
}
