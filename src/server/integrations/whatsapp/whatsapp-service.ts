import "server-only";
import { prisma } from "@/server/db/client";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getAdminAccessTokenFromCookies } from "@/server/auth/admin-cookies";
import { fetchAdminWhatsAppLogsFromRust } from "@/server/data/rust-admin-adapter";

export type WhatsAppTriggerType =
  | "ENQUIRY_ACK"
  | "QUOTE_ISSUED"
  | "BOOKING_DEPOSIT_CONFIRMED"
  | "STAFF_HANDOVER";

export interface WhatsAppMessagePayload {
  to: string; // E.164 phone number, e.g. "+972501234567"
  trigger: WhatsAppTriggerType;
  recipientName: string;
  templateName: string;
  parameters: Record<string, string>;
  idempotencyKey?: string;
}

export interface WhatsAppMessageAuditRecord {
  id: string;
  to: string;
  trigger: WhatsAppTriggerType;
  recipientName: string;
  templateName: string;
  bodyPreview: string;
  provider?: string;
  status: "SENT_MOCK" | "SENT" | "DELIVERED" | "READ" | "FAILED";
  timestamp: string;
}

export interface WhatsAppService {
  sendTemplateNotification(payload: WhatsAppMessagePayload): Promise<{
    success: boolean;
    messageId: string;
    auditRecord: WhatsAppMessageAuditRecord;
  }>;
  getAuditLog(): WhatsAppMessageAuditRecord[];
}

const auditLogStore: WhatsAppMessageAuditRecord[] = [];
const inMemorySentKeys = new Set<string>();

function buildMessagePreview(payload: WhatsAppMessagePayload): string {
  switch (payload.trigger) {
    case "ENQUIRY_ACK":
      return `Shalom ${payload.recipientName}! Your trek inquiry has been received by our Kathmandu office.`;
    case "QUOTE_ISSUED":
      return `Shalom ${payload.recipientName}! Your locked quotation snapshot ${payload.parameters.quoteRef || ""} is ready to view.`;
    case "BOOKING_DEPOSIT_CONFIRMED":
      return `Shalom ${payload.recipientName}! Your mountain permits for ${payload.parameters.tripTitle || "Nepal"} are confirmed under booking ${payload.parameters.bookingRef || ""}.`;
    case "STAFF_HANDOVER":
      return `Staff Alert: Customer ${payload.recipientName} (${payload.to}) requested direct Hebrew assistance regarding ${payload.parameters.query || "trekking"}.`;
  }
}

async function persistLogRecord(
  record: WhatsAppMessageAuditRecord,
  idempotencyKey?: string,
  provider = "AUDIT_MODE",
  errorMessage?: string,
) {
  try {
    await prisma.whatsAppMessageLog.upsert({
      where: idempotencyKey
        ? { idempotencyKey }
        : { messageId: record.id },
      update: {
        status: record.status,
        errorMessage: errorMessage ?? null,
      },
      create: {
        messageId: record.id,
        idempotencyKey: idempotencyKey ?? null,
        to: record.to,
        recipientName: record.recipientName,
        trigger: record.trigger,
        templateName: record.templateName,
        bodyPreview: record.bodyPreview,
        provider,
        status: record.status,
        errorMessage: errorMessage ?? null,
      },
    });
  } catch (err) {
    console.warn("[WhatsAppService:PersistWarning]", err);
  }
}

/**
 * Development & audit WhatsApp adapter.
 * Persists structured records in SQLite (`WhatsAppMessageLog`) and in-memory
 * audit cache without falsely claiming live Meta WhatsApp delivery.
 */
export class DevelopmentWhatsAppAdapter implements WhatsAppService {
  async sendTemplateNotification(payload: WhatsAppMessagePayload): Promise<{
    success: boolean;
    messageId: string;
    auditRecord: WhatsAppMessageAuditRecord;
  }> {
    if (payload.idempotencyKey) {
      if (inMemorySentKeys.has(payload.idempotencyKey)) {
        const existing = auditLogStore.find(
          (r) => r.id === payload.idempotencyKey,
        );
        if (existing) {
          return {
            success: true,
            messageId: existing.id,
            auditRecord: existing,
          };
        }
      }

      try {
        const dbExisting = await prisma.whatsAppMessageLog.findUnique({
          where: { idempotencyKey: payload.idempotencyKey },
        });
        if (dbExisting) {
          const mapped: WhatsAppMessageAuditRecord = {
            id: dbExisting.messageId,
            to: dbExisting.to,
            trigger: dbExisting.trigger as WhatsAppTriggerType,
            recipientName: dbExisting.recipientName,
            templateName: dbExisting.templateName,
            bodyPreview: dbExisting.bodyPreview,
            provider: dbExisting.provider,
            status: dbExisting.status as WhatsAppMessageAuditRecord["status"],
            timestamp: dbExisting.createdAt.toISOString(),
          };
          return {
            success: true,
            messageId: mapped.id,
            auditRecord: mapped,
          };
        }
      } catch {
        // Ignore DB lookup errors in isolated unit tests
      }
    }

    const messageId =
      payload.idempotencyKey ||
      `wa-msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const preview = buildMessagePreview(payload);

    const record: WhatsAppMessageAuditRecord = {
      id: messageId,
      to: payload.to,
      trigger: payload.trigger,
      recipientName: payload.recipientName,
      templateName: payload.templateName,
      bodyPreview: preview,
      provider: "AUDIT_MODE",
      status: "SENT_MOCK",
      timestamp: new Date().toISOString(),
    };

    auditLogStore.unshift(record);
    if (payload.idempotencyKey) {
      inMemorySentKeys.add(payload.idempotencyKey);
    }

    await persistLogRecord(record, payload.idempotencyKey, "AUDIT_MODE");
    console.info("[WhatsAppService:AuditLog]", record);

    return {
      success: true,
      messageId,
      auditRecord: record,
    };
  }

  getAuditLog(): WhatsAppMessageAuditRecord[] {
    return [...auditLogStore];
  }
}

/**
 * Live Meta WhatsApp Business Cloud API adapter.
 * Activated only when WHATSAPP_ACCESS_TOKEN and WHATSAPP_PHONE_NUMBER_ID are set.
 */
export class MetaCloudWhatsAppAdapter implements WhatsAppService {
  constructor(
    private readonly accessToken: string,
    private readonly phoneNumberId: string,
  ) {}

  async sendTemplateNotification(payload: WhatsAppMessagePayload): Promise<{
    success: boolean;
    messageId: string;
    auditRecord: WhatsAppMessageAuditRecord;
  }> {
    if (payload.idempotencyKey) {
      const existing = await prisma.whatsAppMessageLog.findUnique({
        where: { idempotencyKey: payload.idempotencyKey },
      });
      if (existing) {
        return {
          success: existing.status !== "FAILED",
          messageId: existing.messageId,
          auditRecord: {
            id: existing.messageId,
            to: existing.to,
            trigger: existing.trigger as WhatsAppTriggerType,
            recipientName: existing.recipientName,
            templateName: existing.templateName,
            bodyPreview: existing.bodyPreview,
            provider: existing.provider,
            status: existing.status as WhatsAppMessageAuditRecord["status"],
            timestamp: existing.createdAt.toISOString(),
          },
        };
      }
    }

    const preview = buildMessagePreview(payload);
    const digitsTo = payload.to.replace(/[^0-9]/g, "");
    const paramValues = Object.values(payload.parameters).map((val) => ({
      type: "text",
      text: val,
    }));

    try {
      const res = await fetch(
        `https://graph.facebook.com/v21.0/${this.phoneNumberId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: digitsTo,
            type: "template",
            template: {
              name: payload.templateName,
              language: { code: "en" },
              components:
                paramValues.length > 0
                  ? [{ type: "body", parameters: paramValues }]
                  : undefined,
            },
          }),
        },
      );

      const json = (await res.json()) as {
        messages?: Array<{ id: string }>;
        error?: { message: string };
      };

      const messageId =
        json.messages?.[0]?.id ||
        payload.idempotencyKey ||
        `wa-meta-${Date.now().toString(36)}`;

      const status = res.ok ? "SENT" : "FAILED";
      const record: WhatsAppMessageAuditRecord = {
        id: messageId,
        to: payload.to,
        trigger: payload.trigger,
        recipientName: payload.recipientName,
        templateName: payload.templateName,
        bodyPreview: preview,
        provider: "META_CLOUD",
        status,
        timestamp: new Date().toISOString(),
      };

      auditLogStore.unshift(record);
      await persistLogRecord(
        record,
        payload.idempotencyKey,
        "META_CLOUD",
        json.error?.message,
      );

      return {
        success: res.ok,
        messageId,
        auditRecord: record,
      };
    } catch (error) {
      const fallbackId =
        payload.idempotencyKey || `wa-err-${Date.now().toString(36)}`;
      const errMsg =
        error instanceof Error ? error.message : "Network error sending WhatsApp";
      const record: WhatsAppMessageAuditRecord = {
        id: fallbackId,
        to: payload.to,
        trigger: payload.trigger,
        recipientName: payload.recipientName,
        templateName: payload.templateName,
        bodyPreview: preview,
        provider: "META_CLOUD",
        status: "FAILED",
        timestamp: new Date().toISOString(),
      };
      await persistLogRecord(record, payload.idempotencyKey, "META_CLOUD", errMsg);
      return { success: false, messageId: fallbackId, auditRecord: record };
    }
  }

  getAuditLog(): WhatsAppMessageAuditRecord[] {
    return [...auditLogStore];
  }
}

export async function getPersistedWhatsAppLogs(
  limit = 100,
): Promise<WhatsAppMessageAuditRecord[]> {
  if (isBackendApiEnabled()) {
    const token = await getAdminAccessTokenFromCookies();
    if (!token) return [];
    return fetchAdminWhatsAppLogsFromRust(token, limit, 0);
  }
  try {
    const rows = await prisma.whatsAppMessageLog.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    if (rows.length > 0) {
      return rows.map((r) => ({
        id: r.messageId,
        to: r.to,
        trigger: r.trigger as WhatsAppTriggerType,
        recipientName: r.recipientName,
        templateName: r.templateName,
        bodyPreview: r.bodyPreview,
        provider: r.provider,
        status: r.status as WhatsAppMessageAuditRecord["status"],
        timestamp: r.createdAt.toISOString(),
      }));
    }
  } catch {
    // Fallback to in-memory store if DB query fails
  }
  return [...auditLogStore];
}

export async function updateWhatsAppMessageStatus(
  messageId: string,
  status: "SENT" | "DELIVERED" | "READ" | "FAILED",
) {
  try {
    await prisma.whatsAppMessageLog.updateMany({
      where: { messageId },
      data: { status },
    });
  } catch (err) {
    console.warn("[WhatsAppService:StatusUpdateWarning]", err);
  }
}

function createWhatsAppService(): WhatsAppService {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (token && phoneId) {
    return new MetaCloudWhatsAppAdapter(token, phoneId);
  }
  return new DevelopmentWhatsAppAdapter();
}

export const whatsappService: WhatsAppService = createWhatsAppService();
