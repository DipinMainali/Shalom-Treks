import { NextResponse } from "next/server";
import {
  getCatalogDataSource,
  isBackendApiEnabled,
} from "@/lib/api/rust-backend-client";
import {
  fetchHealthzFromRust,
  fetchReadyzFromRust,
} from "@/server/data/rust-public-adapter";

export async function GET() {
  const mode = getCatalogDataSource();

  if (!isBackendApiEnabled()) {
    return NextResponse.json(
      { mode, status: "ok" },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const [healthResult, readyResult] = await Promise.allSettled([
    fetchHealthzFromRust(),
    fetchReadyzFromRust(),
  ]);

  const healthy =
    healthResult.status === "fulfilled" && readyResult.status === "fulfilled";

  return NextResponse.json(
    {
      mode,
      status: healthy ? "ok" : "degraded",
      healthz:
        healthResult.status === "fulfilled"
          ? healthResult.value
          : {
              error:
                healthResult.reason instanceof Error
                  ? healthResult.reason.message
                  : "Health check failed",
            },
      readyz:
        readyResult.status === "fulfilled"
          ? readyResult.value
          : {
              error:
                readyResult.reason instanceof Error
                  ? readyResult.reason.message
                  : "Readiness check failed",
            },
    },
    {
      status: healthy ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
