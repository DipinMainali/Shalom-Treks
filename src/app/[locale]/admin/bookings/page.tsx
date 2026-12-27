import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { requireAdminRole } from "@/server/auth/admin-session";
import { hasAdminPermission } from "@/server/auth/rbac";
import { getAllBookings } from "@/server/db/repositories/booking-repository";
import { createMoney, formatMoney, CurrencyCode } from "@/lib/money/currency";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminShell } from "@/components/layout/admin-shell";
import { StaffPaymentModal } from "@/features/bookings/components/staff-payment-modal";
import { StaffBookingActions } from "@/features/bookings/components/staff-booking-actions";
import { Badge } from "@/components/ui/badge";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  MessageCircle,
  Users,
} from "lucide-react";

interface AdminBookingsPageProps {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{ status?: string }>;
}

export async function generateMetadata({
  params,
}: AdminBookingsPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).bookings.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminBookingsPage({
  params,
  searchParams,
}: AdminBookingsPageProps) {
  const { locale: rawLocale } = await params;
  const { status: statusFilter } = await searchParams;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/bookings`,
    "bookings:read",
  );
  const copy = getAdminCopy(locale);
  const isHe = locale === "he";

  const canWritePayments = hasAdminPermission(admin.role, "payments:write");
  const canWriteBookings = hasAdminPermission(admin.role, "bookings:write");
  const canWriteRefunds = hasAdminPermission(admin.role, "refunds:write");

  const allBookings = await getAllBookings();
  const activeFilter =
    statusFilter && statusFilter !== "ALL" ? statusFilter : undefined;
  const bookings = activeFilter
    ? allBookings.filter((b) => b.status === activeFilter)
    : allBookings;

  const totalCount = allBookings.length;
  const confirmedCount = allBookings.filter(
    (b) => b.status === "CONFIRMED",
  ).length;
  const pendingCount = allBookings.filter(
    (b) => b.status === "PENDING_PAYMENT",
  ).length;
  const totalRevenueCents = allBookings.reduce(
    (sum, b) => sum + b.paidAmountCents,
    0,
  );

  return (
    <AdminShell
      locale={locale}
      activeTab="bookings"
      role={admin.role}
      userEmail={admin.email}
    >
      <div>
        {/* Metrics Row */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.bookings.totalBookings}
              </span>
              <p className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]">
                {totalCount}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--ice-blue)] p-2.5 text-[var(--navy)]">
              <CalendarCheck className="size-5" aria-hidden="true" />
            </div>
          </div>

          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.bookings.permitsConfirmed}
              </span>
              <p className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]">
                {confirmedCount}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
              <CheckCircle2 className="size-5" aria-hidden="true" />
            </div>
          </div>

          <div className="admin-kpi-card flex items-center justify-between gap-3">
            <div>
              <span className="text-foreground/60 text-xs font-semibold tracking-wider uppercase">
                {copy.bookings.pendingDeposit}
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
                {copy.bookings.paidRevenue}
              </span>
              <p
                dir="ltr"
                className="mt-1 font-mono text-2xl font-black tabular-nums text-[var(--navy)]"
              >
                {formatMoney(createMoney(totalRevenueCents, "USD"), locale)}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--navy)] p-2.5 text-[var(--glacier-highlight)]">
              <DollarSign className="size-5" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Bookings Table Card */}
        <div className="admin-table overflow-hidden rounded-3xl border">
          <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
            <h2 className="editorial-heading text-lg font-semibold text-[var(--navy)]">
              {copy.bookings.tableTitle}{" "}
              <span className="font-mono text-sm font-bold text-[var(--mountain-blue)]">
                ({bookings.length})
              </span>
            </h2>
            <div className="admin-filter-pills">
              {(["ALL", "PENDING_PAYMENT", "CONFIRMED", "CANCELLED"] as const).map(
                (st) => {
                  const active =
                    (st === "ALL" && !activeFilter) || activeFilter === st;
                  return (
                    <Link
                      key={st}
                      href={
                        st === "ALL"
                          ? `/${locale}/admin/bookings`
                          : `/${locale}/admin/bookings?status=${st}`
                      }
                      data-active={active ? "true" : "false"}
                      className="admin-filter-pill"
                    >
                      {copy.bookings.statuses[st]}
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
                    {copy.bookings.headers.bookingRefDate}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-start">
                    {copy.bookings.headers.leadTraveler}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-start">
                    {copy.bookings.headers.trekRoute}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-end">
                    {copy.bookings.headers.paidBalance}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-center">
                    {copy.bookings.headers.status}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-end">
                    {copy.bookings.headers.actions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {bookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => {
                    const currency = b.currency as CurrencyCode;
                    const waText = isHe
                      ? `שלום ${b.customer.name}, שלום טרקס קטמנדו (${b.reference} · ${b.tripTitle}).`
                      : `Shalom ${b.customer.name}, Shalom Treks (${b.reference} · ${b.tripTitle}).`;
                    const waUrl = `https://wa.me/${b.customer.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(waText)}`;
                    const paymentOptionLabel =
                      copy.bookings.paymentOptions[
                        b.paymentOption as keyof typeof copy.bookings.paymentOptions
                      ] || b.paymentOption;
                    const statusLabel =
                      copy.bookings.statuses[
                        b.status as keyof typeof copy.bookings.statuses
                      ] || b.status;

                    return (
                      <tr key={b.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 align-top">
                          <span dir="ltr" className="inline-block font-mono text-xs font-black text-[var(--navy)]">
                            {b.reference}
                          </span>
                          <span className="text-foreground/50 block text-[11px]">
                            {copy.bookings.departsLabel}{" "}
                            {new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }).format(b.departureDate)}
                          </span>
                          <span className="bg-muted text-foreground/65 mt-1 inline-block rounded-md px-1.5 py-0.5 font-mono text-[10px]">
                            {paymentOptionLabel}
                          </span>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <span className="text-foreground font-semibold">
                            {b.customer.name}
                          </span>
                          <div dir="ltr" className="text-foreground/75 font-mono text-xs">
                            {b.customer.email}
                          </div>
                          <div dir="ltr" className="text-foreground/75 font-mono text-xs">
                            {b.customer.phone}
                          </div>
                        </td>

                        <td className="px-6 py-4 align-top">
                          <span className="font-bold text-[var(--navy)]">
                            {b.tripTitle}
                          </span>
                          <div className="text-foreground/70 flex items-center gap-1.5 text-xs">
                            <Users className="size-3 text-[var(--mountain-blue)]" />
                            <span>
                              {b.travelersCount}{" "}
                              {b.travelersCount > 1
                                ? copy.common.trekkers
                                : copy.common.trekker}
                            </span>
                          </div>
                          {b.specialRequests && (
                            <p
                              className="text-foreground/60 mt-1 max-w-xs truncate text-[11px]"
                              title={b.specialRequests}
                            >
                              &ldquo;{b.specialRequests}&rdquo;
                            </p>
                          )}
                        </td>

                        <td className="px-6 py-4 text-end align-top">
                          <div className="font-mono text-xs font-bold tabular-nums text-[var(--navy)]">
                            {copy.bookings.paidLabel}{" "}
                            <span dir="ltr" className="inline-block">
                              {formatMoney(
                                createMoney(b.paidAmountCents, currency),
                                locale,
                              )}
                            </span>
                          </div>
                          <div className="text-foreground/60 font-mono text-[11px] tabular-nums">
                            {copy.bookings.balanceLabel}{" "}
                            <span dir="ltr" className="inline-block">
                              {formatMoney(
                                createMoney(b.balanceDueCents, currency),
                                locale,
                              )}
                            </span>
                          </div>
                          <div className="text-foreground/50 text-[10px] tabular-nums">
                            {copy.bookings.totalLabel}{" "}
                            <span dir="ltr" className="inline-block font-mono">
                              {formatMoney(
                                createMoney(b.totalAmountCents, currency),
                                locale,
                              )}
                            </span>
                          </div>
                          {b.refundedAmountCents > 0 && (
                            <div className="font-mono text-[10px] font-semibold tabular-nums text-rose-600">
                              {copy.bookings.refundedLabel}{" "}
                              <span dir="ltr" className="inline-block">
                                {formatMoney(
                                  createMoney(b.refundedAmountCents, currency),
                                  locale,
                                )}
                              </span>
                            </div>
                          )}
                        </td>

                        <td className="px-6 py-4 text-center align-top">
                          {b.status === "CONFIRMED" ? (
                            <Badge variant="success">{statusLabel}</Badge>
                          ) : b.status === "PENDING_PAYMENT" ? (
                            <Badge
                              variant="outline"
                              className="border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] text-[var(--status-pending-text)]"
                            >
                              {statusLabel}
                            </Badge>
                          ) : (
                            <Badge variant="destructive">{statusLabel}</Badge>
                          )}
                        </td>

                        <td className="px-6 py-4 text-end align-top">
                          <div className="flex flex-wrap items-center justify-end gap-2">
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--cloud-white)] px-2.5 py-1 text-xs font-semibold text-[var(--deep-ocean)] transition-colors hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
                              title={copy.bookings.whatsappTitle}
                            >
                              <MessageCircle className="size-3.5 text-[var(--mountain-blue)]" />
                              <span>{copy.common.whatsapp}</span>
                            </a>

                            <Link
                              href={`/${locale}/booking/${b.reference}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--cloud-white)] px-2.5 py-1 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--ice-blue)]"
                            >
                              <span>{copy.common.view}</span>
                              <ExternalLink className="size-3" />
                            </Link>

                            {canWritePayments && (
                              <StaffPaymentModal
                                booking={{
                                  reference: b.reference,
                                  customerName: b.customer.name,
                                  totalAmountCents: b.totalAmountCents,
                                  balanceDueCents: b.balanceDueCents,
                                  currency: b.currency,
                                }}
                                locale={locale}
                              />
                            )}

                            <StaffBookingActions
                              booking={{
                                reference: b.reference,
                                status: b.status,
                                paidAmountCents: b.paidAmountCents,
                                refundedAmountCents: b.refundedAmountCents,
                              }}
                              locale={locale}
                              canWriteBookings={canWriteBookings}
                              canWriteRefunds={canWriteRefunds}
                            />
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
