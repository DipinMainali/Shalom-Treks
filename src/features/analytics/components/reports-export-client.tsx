"use client";

import { Locale } from "@/lib/i18n/config";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import type { RoutePerformanceItem } from "@/features/analytics/types";

interface ReportsExportClientProps {
  reportData: RoutePerformanceItem[];
  financialSummary: {
    totalRevenuePaidCents: number;
    totalOutstandingBalanceCents: number;
    totalBookingsCount: number;
    totalQuotesIssued: number;
  };
  locale: Locale;
}

export function ReportsExportClient({
  reportData,
  financialSummary,
  locale,
}: ReportsExportClientProps) {
  const copy = getAdminCopy(locale);

  const handleExportCSV = () => {
    const headers = [
      "Route Slug",
      "Title (EN)",
      "Title (HE)",
      "Views",
      "Quotes",
      "Confirmed Bookings",
      "Paid Revenue (USD)",
    ];
    const rows = reportData.map((item) => [
      item.slug,
      `"${item.titleEn}"`,
      `"${item.titleHe}"`,
      item.views,
      item.quotesCount,
      item.bookingsCount,
      (item.revenueCents / 100).toFixed(2),
    ]);

    const summaryRow = [
      "TOTALS",
      "All Routes",
      "כל המסלולים",
      "",
      financialSummary.totalQuotesIssued,
      financialSummary.totalBookingsCount,
      (financialSummary.totalRevenuePaidCents / 100).toFixed(2),
    ];

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        headers.join(","),
        ...rows.map((e) => e.join(",")),
        summaryRow.join(","),
      ].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `shalom_treks_report_${new Date().toISOString().split("T")[0]}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button
      variant="outline"
      onClick={handleExportCSV}
      className="border-border h-10 gap-2 rounded-xl text-xs font-semibold text-[var(--navy)] hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
    >
      <Download className="size-4 text-[var(--mountain-blue)]" />
      <span>{copy.reports.exportBtn}</span>
    </Button>
  );
}
