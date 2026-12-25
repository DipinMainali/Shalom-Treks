"use server";

import { z } from "zod";
import {
  generateGroundedResponse,
  ChatMessage,
} from "@/server/integrations/ai/rag-service";
import { checkRateLimit } from "@/server/security/rate-limit";

export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

const chatInputSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(1000, "Message is too long"),
  locale: z.enum(["en", "he"]).default("en"),
});

export async function sendChatMessageAction(
  message: string,
  locale: "en" | "he" = "en",
): Promise<ActionResponse<ChatMessage>> {
  try {
    const validated = chatInputSchema.parse({ message, locale });

    const limitCheck = checkRateLimit({
      key: `chat:${validated.locale}`,
      limit: 30,
      windowMs: 60 * 1000,
    });
    if (!limitCheck.allowed) {
      return {
        success: false,
        error:
          validated.locale === "he"
            ? "יותר מדי פניות לצ'אט. אנא המתינו דקה ונסו שוב."
            : "Too many chat requests. Please wait a minute and try again.",
      };
    }

    const response = await generateGroundedResponse({
      message: validated.message,
      locale: validated.locale,
    });

    return {
      success: true,
      data: response,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to process chat query",
    };
  }
}
