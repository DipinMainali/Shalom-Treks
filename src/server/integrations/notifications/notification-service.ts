import "server-only";

export interface EmailPayload {
  to: string;
  subject: string;
  text: string;
  html?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationService {
  sendEmail(
    payload: EmailPayload,
  ): Promise<{ success: boolean; messageId: string; provider?: string }>;
}

/**
 * Development & audit notification adapter.
 * Does not pretend external delivery occurred; logs structured audit events.
 */
export class DevelopmentNotificationAdapter implements NotificationService {
  async sendEmail(
    payload: EmailPayload,
  ): Promise<{ success: boolean; messageId: string; provider?: string }> {
    const messageId = `dev-msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

    console.info("[NotificationService:Audit]", {
      messageId,
      to: payload.to,
      subject: payload.subject,
      metadata: payload.metadata,
      timestamp: new Date().toISOString(),
    });

    return {
      success: true,
      messageId,
      provider: "AUDIT_MODE",
    };
  }
}

/**
 * Live Resend email provider adapter.
 * Activated only when RESEND_API_KEY and EMAIL_FROM are configured.
 */
export class ResendNotificationAdapter implements NotificationService {
  constructor(
    private readonly apiKey: string,
    private readonly from: string,
  ) {}

  async sendEmail(
    payload: EmailPayload,
  ): Promise<{ success: boolean; messageId: string; provider?: string }> {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: this.from,
          to: [payload.to],
          subject: payload.subject,
          text: payload.text,
          ...(payload.html ? { html: payload.html } : {}),
        }),
      });

      const data = (await response.json()) as { id?: string; message?: string };
      if (!response.ok) {
        console.error("[NotificationService:ResendError]", data);
        return {
          success: false,
          messageId: `resend-err-${Date.now().toString(36)}`,
          provider: "RESEND",
        };
      }

      return {
        success: true,
        messageId: data.id || `resend-${Date.now().toString(36)}`,
        provider: "RESEND",
      };
    } catch (error) {
      console.error("[NotificationService:ResendException]", error);
      return {
        success: false,
        messageId: `resend-exc-${Date.now().toString(36)}`,
        provider: "RESEND",
      };
    }
  }
}

function createNotificationService(): NotificationService {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (apiKey && from) {
    return new ResendNotificationAdapter(apiKey, from);
  }
  return new DevelopmentNotificationAdapter();
}

export const notificationService: NotificationService =
  createNotificationService();
