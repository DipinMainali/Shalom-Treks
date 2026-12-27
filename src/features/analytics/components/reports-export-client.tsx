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
  backendApiEnabled?: boolean;
  activeRange?: "7d" | "30d" | "all";
}

export function ReportsExportClient({
  reportData,
  financialSummary,
  locale,
  backendApiEnabled = false,
  activeRange = "all",
}: ReportsExportClientProps) {
  const copy = getAdminCopy(locale);

  const escapeCsvCell = (value: string | number) => {
    const str = String(value);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const handleExportCSV = () => {
    if (backendApiEnabled) {
      const url = `/api/admin/reports/trips?range=${encodeURIComponent(activeRange)}`;
      const link = document.createElement("a");
      link.href = url;
      link.download = `shalom_treks_trips_${activeRange}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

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
      escapeCsvCell(item.slug),
      escapeCsvCell(item.titleEn),
      escapeCsvCell(item.titleHe),
      item.views,
      item.quotesCount,
      item.bookingsCount,
      (item.revenueCents / 100).toFixed(2),
    ]);

    const summaryRow = [
      "TOTALS",
      "All Routes",
      escapeCsvCell("כל המסלולים"),
      "",
      financialSummary.totalQuotesIssued,
      financialSummary.totalBookingsCount,
      (financialSummary.totalRevenuePaidCents / 100).toFixed(2),
    ];

    const csv = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map((e) => e.join(",")),
      summaryRow.join(","),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `shalom_treks_report_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleExportCSV}
      className="border-border h-9 gap-2 rounded-full bg-white px-4 text-xs font-bold text-[var(--navy)] shadow-xs hover:border-[var(--glacier)] hover:bg-[var(--ice-blue)]"
    >
      <Download className="size-3.5 text-[var(--mountain-blue)]" aria-hidden="true" />
      <span>{copy.reports.exportBtn}</span>
    </Button>
  );
}
