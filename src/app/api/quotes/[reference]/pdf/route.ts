import { NextRequest, NextResponse } from "next/server";
import {
  RustApiError,
  isBackendApiEnabled,
} from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import { getGuestQuoteToken } from "@/server/auth/guest-tokens";
import { fetchQuotePdfFromRust } from "@/server/data/rust-public-adapter";

function safeFilenamePart(value: string): string {
  return value.trim().replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "quote";
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ reference: string }> },
) {
  if (!isBackendApiEnabled()) {
    return NextResponse.json(
      { error: "Official quote PDF export requires BACKEND_API_URL." },
      { status: 503, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  const { reference } = await context.params;
  const locale =
    request.nextUrl.searchParams.get("locale") === "he" ? "he" : "en";
  const queryToken = request.nextUrl.searchParams.get("token")?.trim() || undefined;
  const quoteToken = queryToken ?? (await getGuestQuoteToken(reference));
  const adminAccessToken = await getAdminAccessTokenFromCookies();

  if (!quoteToken && !adminAccessToken) {
    return NextResponse.json(
      { error: "Missing quote verification token." },
      { status: 401, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  try {
    const upstream = await fetchQuotePdfFromRust(reference, locale, {
      quoteToken,
      adminAccessToken,
    });
    const pdfBytes = await upstream.arrayBuffer();
    const safeRef = safeFilenamePart(reference);

    return new NextResponse(pdfBytes, {
      status: 200,
      headers: {
        "Content-Type":
          upstream.headers.get("content-type") || "application/pdf",
        "Content-Disposition": `attachment; filename="shalom-treks-quote-${safeRef}-${locale}.pdf"`,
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
      { error: "Failed to retrieve quotation PDF." },
      { status: 502, headers: { "Cache-Control": "private, no-store" } },
    );
  }
}
