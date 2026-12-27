"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale } from "@/lib/i18n/config";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { sendChatMessageAction } from "@/features/chat/actions";
import type { ChatMessage } from "@/features/chat/types";
import { Button } from "@/components/ui/button";
import {
  X,
  Send,
  Mountain,
  Sparkles,
  ExternalLink,
  MessageCircle,
  Bot,
} from "lucide-react";

interface ChatWidgetProps {
  locale: Locale;
  messages: {
    chatTitle: string;
    chatSubtitle: string;
    chatPlaceholder: string;
    chatQuickPromptsTitle: string;
    chatHandoverBtn: string;
    chatOnlineStatus: string;
  };
}

export function ChatWidget({ locale, messages }: ChatWidgetProps) {
  const isHe = locale === "he";
  const pathname = usePathname();
  const isTripBuilder = pathname?.includes("/trip-builder") ?? false;
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();

  const [conversation, setConversation] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: isHe
        ? "שלום וברוכים הבאים לשלום טרקס! אני כאן לענות על שאלות על מסלולים בהימלאיה, מקדמות ואישורים, תדריכים בעברית ועונות מומלצות. במה אוכל לעזור?"
        : "Namaste & Shalom! Welcome to Shalom Treks. Ask me anything about Himalayan trekking routes, the 20% permit deposit, Hebrew briefings, or packing tips. How can I help you today?",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [conversation, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isPending) return;

    const userMessage: ChatMessage = { role: "user", content: text };
    setConversation((prev) => [...prev, userMessage]);
    setInput("");

    startTransition(async () => {
      const res = await sendChatMessageAction(text, locale);
      if (res.success && res.data) {
        setConversation((prev) => [...prev, res.data!]);
      } else {
        setConversation((prev) => [
          ...prev,
          {
            role: "assistant",
            content: isHe
              ? "מצטערים, חלה שגיאה זמנית בעיבוד השאלה. נסו שוב או פנו ישירות בוואטסאפ."
              : "Sorry, a temporary error occurred. Please try again or reach out on WhatsApp.",
            suggestHandover: true,
          },
        ]);
      }
    });
  };

  const quickPrompts = isHe
    ? [
        "טרק מומלץ לפעם ראשונה בנפאל?",
        "איך עובדת מקדמת ה-20%?",
        "האם יש אוכל צמחוני / כשר בטרקים?",
        "תדריכים בעברית וחיבור לחב״ד",
      ]
    : [
        "Best trek for first-time hikers?",
        "How does the 20% deposit work?",
        "Is vegetarian/kosher food available?",
        "Hebrew briefings & Kathmandu pickup?",
      ];

  const waHandoverUrl = buildWhatsAppUrl(
    isHe
      ? "שלום שלום טרקס! אני באתר ורציתי להתייעץ ישירות עם מדריך בעברית לגבי תכנון מסלול."
      : "Shalom Shalom Treks! I have a question about planning a trek and would like to speak with staff directly.",
  );

  return (
    <div
      data-chat-widget
      data-open={isOpen}
      className={`chat-widget fixed z-50 ltr:right-6 rtl:left-6 print:hidden ${
        isTripBuilder ? "bottom-24 lg:bottom-6" : "bottom-6"
      }`}
    >
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          className="group relative flex size-14 cursor-pointer items-center justify-center rounded-full border border-[var(--glacier)]/40 bg-gradient-to-tr from-[var(--navy)] via-[var(--deep-ocean)] to-[var(--mountain-blue)] text-[var(--glacier-highlight)] shadow-xl shadow-[var(--navy)]/30 transition-all hover:scale-105 active:scale-95"
          aria-label={isHe ? "פתיחת צ׳אט מדריך ההרים" : "Open Mountain AI Chat"}
        >
          <span className="absolute -top-1 ltr:-right-1 rtl:-left-1 flex size-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--glacier)] opacity-75"></span>
            <span className="relative inline-flex size-3.5 rounded-full border-2 border-white bg-[var(--glacier-highlight)]"></span>
          </span>
          <Mountain className="size-7 transition-transform group-hover:rotate-12" />
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="border-border/80 bg-card flex h-[540px] max-h-[calc(100svh-7rem)] w-[350px] flex-col overflow-hidden rounded-3xl border shadow-2xl sm:w-[400px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--glacier)]/20 bg-gradient-to-r from-[var(--navy)] via-[var(--deep-ocean)] to-[var(--mountain-blue)] px-5 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl border border-[var(--glacier)]/30 bg-[var(--glacier)]/15 backdrop-blur-xs">
                <Bot className="size-5 text-[var(--glacier-highlight)]" />
              </div>
              <div>
                <h3 className="text-sm leading-tight font-bold">
                  {messages.chatTitle}
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] text-[var(--glacier-highlight)]">
                  <span className="size-1.5 rounded-full bg-[var(--glacier)]"></span>
                  <span>{messages.chatOnlineStatus}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label={isHe ? "סגירת צ׳אט" : "Close chat"}
              className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Conversation Stream */}
          <div className="flex-1 space-y-3.5 overflow-y-auto p-4 text-xs">
            {conversation.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[var(--navy)] text-white ltr:rounded-br-xs rtl:rounded-bl-xs"
                      : "border-border/70 bg-muted/50 text-foreground border ltr:rounded-bl-xs rtl:rounded-br-xs"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>

                  {/* Citations Links */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="border-border/40 mt-2.5 space-y-1 border-t pt-2 text-[11px]">
                      <span className="text-foreground/60 block font-semibold">
                        {isHe ? "קישורים רלוונטיים:" : "Verified Links:"}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.citations.map((cite, cIdx) => (
                          <Link
                            key={cIdx}
                            href={cite.link}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 rounded-md border border-[var(--glacier)]/40 bg-[var(--glacier)]/12 px-2 py-0.5 text-[11px] font-bold text-[var(--mountain-blue)] hover:bg-[var(--glacier)]/24"
                          >
                            <span>{cite.title}</span>
                            <ExternalLink className="size-2.5" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Handover CTA */}
                  {msg.suggestHandover && (
                    <div className="border-border/40 mt-2.5 border-t pt-2">
                      <a
                        href={waHandoverUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--glacier)]/40 bg-[var(--navy)] px-3 py-1.5 text-[11px] font-bold text-[var(--glacier-highlight)] shadow-xs hover:bg-[var(--deep-ocean)]"
                      >
                        <MessageCircle className="size-3.5" />
                        <span>{messages.chatHandoverBtn}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isPending && (
              <div className="text-foreground/50 flex items-center gap-2 text-xs italic">
                <Sparkles className="size-3.5 animate-spin text-[var(--mountain-blue)]" />
                <span>
                  {isHe
                    ? "בודק במאגר המידע המאומת..."
                    : "Consulting verified mountain guide..."}
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="border-border/60 bg-muted/20 border-t px-3 py-2">
            <span className="text-foreground/50 block text-[10px] font-semibold uppercase">
              {messages.chatQuickPromptsTitle}
            </span>
            <div className="mt-1 flex gap-1.5 overflow-x-auto pb-1">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  disabled={isPending}
                  className="border-border/70 bg-card text-foreground/80 rounded-lg border px-2.5 py-1 text-[11px] whitespace-nowrap hover:border-[var(--glacier)]/60 hover:bg-[var(--glacier)]/12 hover:text-[var(--navy)]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="border-border/60 bg-card flex items-center gap-2 border-t p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={messages.chatPlaceholder}
              disabled={isPending}
              className="border-border bg-muted/40 text-foreground w-full rounded-xl border px-3 py-2 text-xs focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/30 focus:outline-none"
            />
            <Button
              type="submit"
              disabled={isPending || !input.trim()}
              size="sm"
              className="size-9 shrink-0 rounded-xl bg-[var(--navy)] p-0 text-white hover:bg-[var(--mountain-blue)]"
            >
              <Send className="size-4 rtl:rotate-180" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
