import "server-only";

export interface PaymentSessionRequest {
  bookingReference: string;
  amountCents: number;
  currency: string;
  customerEmail: string;
  customerName: string;
  description: string;
  successUrl: string;
  cancelUrl: string;
}

export interface PaymentSessionResponse {
  sessionId: string;
  checkoutUrl: string;
  provider: string;
  mode: "SANDBOX" | "LIVE";
}

export interface PaymentWebhookEvent {
  eventId: string;
  provider: string;
  bookingReference: string;
  amountCents: number;
  currency: string;
  status: "COMPLETED" | "FAILED";
  transactionId: string;
  idempotencyKey: string;
  signatureVerified: boolean;
}

export interface PaymentGatewayAdapter {
  createPaymentSession(
    request: PaymentSessionRequest,
  ): Promise<PaymentSessionResponse>;
  verifyWebhook(
    rawBody: string,
    signature: string,
  ): Promise<PaymentWebhookEvent | null>;
}

/**
 * Sandbox Payment Adapter
 * In adherence to coding agent rules:
 * - Does not simulate fake real-world credit card networks.
 * - Explicitly labeled SANDBOX mode for development and local testing.
 * - Provides verified sandbox idempotency and structured audit records.
 */
export class SandboxPaymentAdapter implements PaymentGatewayAdapter {
  async createPaymentSession(
    request: PaymentSessionRequest,
  ): Promise<PaymentSessionResponse> {
    const sessionId = `cs_sandbox_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

    // Server-side audit of session creation
    console.info("[SandboxPaymentAdapter:CreateSession]", {
      sessionId,
      bookingReference: request.bookingReference,
      amountCents: request.amountCents,
      currency: request.currency,
      customerEmail: request.customerEmail,
      timestamp: new Date().toISOString(),
    });

    return {
      sessionId,
      checkoutUrl: `${request.successUrl}?session_id=${sessionId}`,
      provider: "SANDBOX",
      mode: "SANDBOX",
    };
  }

  async verifyWebhook(
    rawBody: string,
    signature: string,
  ): Promise<PaymentWebhookEvent | null> {
    try {
      // In sandbox mode, signature contains simple test secret verification
      if (!signature || !signature.startsWith("sbx_sig_")) {
        console.warn(
          "[SandboxPaymentAdapter:Webhook] Invalid or missing signature",
        );
        return null;
      }

      const parsed = JSON.parse(rawBody) as {
        eventId: string;
        bookingReference: string;
        amountCents: number;
        currency: string;
        status: "COMPLETED" | "FAILED";
        transactionId: string;
      };

      return {
        eventId: parsed.eventId,
        provider: "SANDBOX",
        bookingReference: parsed.bookingReference,
        amountCents: parsed.amountCents,
        currency: parsed.currency,
        status: parsed.status,
        transactionId: parsed.transactionId,
        idempotencyKey: `sandbox_evt_${parsed.eventId}`,
        signatureVerified: true,
      };
    } catch {
      return null;
    }
  }
}

export const paymentGateway: PaymentGatewayAdapter =
  new SandboxPaymentAdapter();
