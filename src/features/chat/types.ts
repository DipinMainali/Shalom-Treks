export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  citations?: Array<{ title: string; link: string }>;
  suggestHandover?: boolean;
}
