import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { requireAdminRole } from "@/server/auth/admin-session";
import { getAllCustomersWithStats } from "@/server/db/repositories/customer-repository";
import { createMoney, formatMoney } from "@/lib/money/currency";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { AdminNav } from "@/components/layout/admin-nav";
import { Search } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  return {
    title: getAdminCopy(locale).customers.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminCustomersPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { q } = await searchParams;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const admin = await requireAdminRole(
    locale,
    `/${locale}/admin/customers`,
    "customers:read",
  );
  const messages = getMessages(locale);
  const copy = getAdminCopy(locale);
  const customers = await getAllCustomersWithStats(q);

  return (
    <div className="admin-page min-h-screen pb-16">
      <AdminNav
        locale={locale}
        activeTab="customers"
        role={admin.role}
        messages={messages}
      />

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card admin-table overflow-hidden">
          <div className="border-border/70 flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4">
            <h2 className="text-base font-bold text-[var(--navy)]">
              {copy.customers.heading} ({customers.length})
            </h2>
            <form method="get" className="flex items-center gap-2">
              <div className="border-border flex items-center gap-2 rounded-xl border bg-[var(--cloud-white)] px-3 py-1.5">
                <Search className="text-foreground/50 size-4" />
                <input
                  type="search"
                  name="q"
                  defaultValue={q || ""}
                  placeholder={copy.customers.searchPlaceholder}
                  className="text-foreground bg-transparent text-xs outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[var(--navy)] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[var(--deep-ocean)]"
              >
                {copy.customers.filterBtn}
              </button>
            </form>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="border-border/70 bg-muted/40 text-foreground/75 border-b text-xs font-semibold uppercase">
                <tr>
                  <th className="px-6 py-3.5">
                    {copy.customers.headers.customer}
                  </th>
                  <th className="px-4 py-3.5 text-center">
                    {copy.customers.headers.enquiries}
                  </th>
                  <th className="px-4 py-3.5 text-center">
                    {copy.customers.headers.quotes}
                  </th>
                  <th className="px-4 py-3.5 text-center">
                    {copy.customers.headers.bookings}
                  </th>
                  <th className="px-6 py-3.5 text-end">
                    {copy.customers.headers.totalPaid}
                  </th>
                  <th className="px-6 py-3.5 text-end">
                    {copy.customers.headers.outstanding}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border/60 divide-y">
                {customers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-foreground/60 px-6 py-10 text-center"
                    >
                      {copy.common.noRecords}
                    </td>
                  </tr>
                ) : (
                  customers.map((c) => (
                    <tr key={c.id} className="hover:bg-muted/20">
                      <td className="px-6 py-4">
                        <span className="font-bold text-[var(--navy)]">
                          {c.name}
                        </span>
                        <div className="text-foreground/70 font-mono text-xs">
                          {c.email}
                        </div>
                        <div className="text-foreground/60 font-mono text-xs">
                          {c.phone}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center font-mono">
                        {c.enquiries.length}
                      </td>
                      <td className="px-4 py-4 text-center font-mono">
                        {c.quotes.length}
                      </td>
                      <td className="px-4 py-4 text-center font-mono">
                        {c.bookings.length}
                      </td>
                      <td className="px-6 py-4 text-end font-mono font-bold text-[var(--navy)]">
                        {formatMoney(createMoney(c.totalPaidCents, "USD"), locale)}
                      </td>
                      <td className="px-6 py-4 text-end font-mono text-[var(--mountain-blue)]">
                        {formatMoney(
                          createMoney(c.totalOutstandingCents, "USD"),
                          locale,
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
