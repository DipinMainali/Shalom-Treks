import { describe, expect, it } from "vitest";
import {
  searchGroundedKnowledge,
  generateGroundedResponse,
} from "@/server/integrations/ai/rag-service";
import { whatsappService } from "@/server/integrations/whatsapp/whatsapp-service";
import { sendChatMessageAction } from "@/features/chat/actions";

describe("Grounded RAG Knowledge Base & AI Chat", () => {
  it("retrieves verified Annapurna Circuit info and link for Thorong La query", () => {
    const results = searchGroundedKnowledge(
      "Thorong La pass high altitude",
      "en",
    );
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].doc.id).toBe("annapurna-circuit");
    expect(results[0].doc.link).toBe("/trips/annapurna-circuit");
  });

  it("retrieves verified Everest Base Camp info for Hebrew queries", () => {
    const results = searchGroundedKnowledge("אוורסט בייס קאמפ קאלה פטאר", "he");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].doc.id).toBe("everest-base-camp");
    expect(results[0].doc.contentHe).toContain("5,364");
  });

  it("retrieves official 20% deposit policy without hallucination", async () => {
    const response = await generateGroundedResponse({
      message: "How much deposit is required to confirm permits?",
      locale: "en",
    });

    expect(response.content).toContain("20% deposit");
    expect(response.citations?.length).toBeGreaterThan(0);
  });

  it("answers Israeli kosher and vegetarian food questions correctly", async () => {
    const response = await generateGroundedResponse({
      message: "האם יש אוכל צמחוני או כשר בבתי הארחה?",
      locale: "he",
    });

    expect(response.content).toContain("צמחוני");
    expect(response.content).toContain("חב״ד");
  });

  it("safely suggests staff handover for unknown or out-of-scope queries", async () => {
    const response = await generateGroundedResponse({
      message: "Can I rent a submarine in Pokhara lake?",
      locale: "en",
    });

    expect(response.suggestHandover).toBe(true);
    expect(response.citations?.[0].link).toContain("/trip-builder");
  });

  it("executes sendChatMessageAction server action safely with Zod validation", async () => {
    const res = await sendChatMessageAction(
      "Poon hill sunrise trek for family",
      "en",
    );
    expect(res.success).toBe(true);
    expect(res.data?.content).toContain("Poon Hill");

    // Empty message rejected
    const invalid = await sendChatMessageAction("   ", "en");
    expect(invalid.success).toBe(false);
  });
});

describe("WhatsApp Automation Service & Audit Adapter", () => {
  it("dispatches automated template notifications and records idempotent audit logs", async () => {
    const idempotencyKey = `wa_test_${Date.now()}`;

    const result = await whatsappService.sendTemplateNotification({
      to: "+972549876543",
      trigger: "ENQUIRY_ACK",
      recipientName: "Maya Levi",
      templateName: "enquiry_received_v1",
      parameters: { enquiryRef: "ENQ-999" },
      idempotencyKey,
    });

    expect(result.success).toBe(true);
    expect(result.auditRecord.recipientName).toBe("Maya Levi");
    expect(result.auditRecord.status).toBe("SENT_MOCK");

    // Idempotency: duplicate request returns identical record
    const duplicate = await whatsappService.sendTemplateNotification({
      to: "+972549876543",
      trigger: "ENQUIRY_ACK",
      recipientName: "Maya Levi",
      templateName: "enquiry_received_v1",
      parameters: { enquiryRef: "ENQ-999" },
      idempotencyKey,
    });

    expect(duplicate.messageId).toBe(result.messageId);

    // Audit log check
    const logs = whatsappService.getAuditLog();
    expect(logs.some((l) => l.id === result.messageId)).toBe(true);
  });
});
