import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { updateWhatsAppMessageStatus } from "@/server/integrations/whatsapp/whatsapp-service";

function verifyMetaSignature(rawBody: string, signatureHeader: string): boolean {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  if (!appSecret) {
    // Allow local dev inspection only when WHATSAPP_APP_SECRET is unconfigured and NODE_ENV !== production
    return process.env.NODE_ENV !== "production";
  }

  if (!signatureHeader.startsWith("sha256=")) {
    return false;
  }

  const providedHex = signatureHeader.slice("sha256=".length);
  const expectedHex = createHmac("sha256", appSecret)
    .update(rawBody, "utf8")
    .digest("hex");

  const providedBuf = Buffer.from(providedHex, "utf8");
  const expectedBuf = Buffer.from(expectedHex, "utf8");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(providedBuf, expectedBuf);
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken =
    process.env.WHATSAPP_VERIFY_TOKEN ||
    (process.env.NODE_ENV !== "production"
      ? "shalom_treks_verify_token"
      : undefined);

  if (
    expectedToken &&
    mode === "subscribe" &&
    token === expectedToken &&
    challenge
  ) {
    console.info("[WhatsAppWebhook:Verify] Webhook verified successfully");
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Verification failed" }, { status: 403 });
}

interface MetaWebhookPayload {
  entry?: Array<{
    changes?: Array<{
      value?: {
        statuses?: Array<{
          id?: string;
          status?: string;
        }>;
      };
    }>;
  }>;
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-hub-signature-256") || "";

    if (!verifyMetaSignature(rawBody, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const parsed = JSON.parse(rawBody) as MetaWebhookPayload;

    const statuses =
      parsed.entry?.flatMap((e) =>
        e.changes?.flatMap((c) => c.value?.statuses ?? []) ?? [],
      ) ?? [];

    for (const st of statuses) {
      if (!st.id || !st.status) continue;
      const normalized = st.status.toUpperCase();
      if (
        normalized === "SENT" ||
        normalized === "DELIVERED" ||
        normalized === "READ" ||
        normalized === "FAILED"
      ) {
        await updateWhatsAppMessageStatus(st.id, normalized);
      }
    }

    return NextResponse.json({ received: true, updatedStatuses: statuses.length });
  } catch (error) {
    console.error("[WhatsAppWebhook:Error]", error);
    return NextResponse.json(
      { error: "Invalid webhook payload" },
      { status: 400 },
    );
  }
}
