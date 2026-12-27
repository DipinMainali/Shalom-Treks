import { NextRequest, NextResponse } from "next/server";
import {
  RustApiError,
  isBackendApiEnabled,
} from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import {
  fetchAdminReportCsvFromRust,
  type AdminReportKind,
} from "@/server/data/rust-admin-adapter";
import type { AnalyticsRange } from "@/server/db/repositories/analytics-repository";

const VALID_REPORTS = new Set<AdminReportKind>([
  "funnel",
  "financials",
  "trips",
  "addons",
]);

const VALID_RANGES = new Set<AnalyticsRange>(["7d", "30d", "all"]);

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ report: string }> },
) {
  const { report } = await context.params;
  if (!VALID_REPORTS.has(report as AdminReportKind)) {
    return NextResponse.json(
      { error: "Invalid report type. Use funnel, financials, trips, or addons." },
      { status: 400, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  const rawRange = request.nextUrl.searchParams.get("range") ?? "30d";
  if (!VALID_RANGES.has(rawRange as AnalyticsRange)) {
    return NextResponse.json(
      { error: "Invalid range. Use 7d, 30d, or all." },
      { status: 400, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  if (!isBackendApiEnabled()) {
    return NextResponse.json(
      { error: "Backend CSV report export requires BACKEND_API_URL." },
      { status: 503, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  const adminAccessToken = await getAdminAccessTokenFromCookies();
  if (!adminAccessToken) {
    return NextResponse.json(
      { error: "Admin authentication required." },
      { status: 401, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  const reportKind = report as AdminReportKind;
  const range = rawRange as AnalyticsRange;

  try {
    const upstream = await fetchAdminReportCsvFromRust(
      adminAccessToken,
      reportKind,
      range,
    );
    const csvText = await upstream.text();

    return new NextResponse(csvText, {
      status: 200,
      headers: {
        "Content-Type":
          upstream.headers.get("content-type") || "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="shalom-treks-${reportKind}-${range}.csv"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    if (error instanceof RustApiError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        {
          status: error.status,
          headers: { "Cache-Control": "private, no-store" },
        },
      );
    }
    return NextResponse.json(
      { error: "Failed to export report CSV." },
      { status: 502, headers: { "Cache-Control": "private, no-store" } },
    );
  }
}
