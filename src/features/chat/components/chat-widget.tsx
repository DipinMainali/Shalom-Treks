"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale } from "@/lib/i18n/config";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { sendChatMessageAction } from "@/features/chat/actions";
import type { ChatMessage } from "@/features/chat/types";
import {
  ArrowUpRight,
  CheckCheck,
  Compass,
  ExternalLink,
  Languages,
  Maximize2,
  MessageCircle,
  MessagesSquare,
  Minimize2,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Utensils,
  X,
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

interface DisplayedMessage extends ChatMessage {
  id: string;
  timestamp: string;
}

const TEASER_DISMISS_KEY = "st_chat_teaser_dismissed";
const TEASER_EVENT = "st-chat-teaser-change";

function subscribeTeaser(onStoreChange: () => void) {
  const handleChange = () => onStoreChange();
  window.addEventListener("storage", handleChange);
  window.addEventListener(TEASER_EVENT, handleChange);
  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(TEASER_EVENT, handleChange);
  };
}

function getTeaserDismissedSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(TEASER_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function getTeaserDismissedServerSnapshot(): boolean {
  return true;
}

function persistTeaserDismissed() {
  try {
    window.sessionStorage.setItem(TEASER_DISMISS_KEY, "1");
    window.dispatchEvent(new Event(TEASER_EVENT));
  } catch {
    // Ignore storage quota/privacy restrictions
  }
}

function formatMessageTime(locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(locale === "he" ? "he-IL" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  } catch {
    return "";
  }
}

function createInitialGreeting(locale: Locale): DisplayedMessage {
  const isHe = locale === "he";
  return {
    id: "welcome-0",
    role: "assistant",
    timestamp: isHe ? "עכשיו" : "Now",
    content: isHe
      ? "שלום וברוכים הבאים לשלום טרקס! אני כאן לענות על שאלות בנושא מסלולים בהימלאיה, מקדמת 20% ואישורים, תדריכים בעברית ועונות מומלצות. במה אוכל לעזור?"
      : "Namaste & Shalom! Welcome to Shalom Treks. Ask me about Himalayan routes, the 20% permit deposit, Hebrew briefings, dietary options, or packing tips.",
  };
}

export function ChatWidget({ locale, messages }: ChatWidgetProps) {
  const isHe = locale === "he";
  const pathname = usePathname();
  const isTripBuilder = pathname?.includes("/trip-builder") ?? false;

  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const teaserDismissed = useSyncExternalStore(
    subscribeTeaser,
    getTeaserDismissedSnapshot,
    getTeaserDismissedServerSnapshot,
  );

  const [conversation, setConversation] = useState<DisplayedMessage[]>(() => [
    createInitialGreeting(locale),
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgCounterRef = useRef(1);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [conversation, isOpen, isPending]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const openChat = () => {
    setIsOpen(true);
    setHasOpenedOnce(true);
    persistTeaserDismissed();
  };

  const closeChat = () => {
    setIsOpen(false);
    setIsExpanded(false);
  };

  const handleReset = () => {
    if (isPending) return;
    setConversation([createInitialGreeting(locale)]);
    setInput("");
    inputRef.current?.focus();
  };

  const starterTopics = isHe
    ? [
        {
          icon: Compass,
          title: "בחירת מסלול",
          prompt: "טרק מומלץ לפעם ראשונה בנפאל?",
        },
        {
          icon: ShieldCheck,
          title: "מקדמה ואישורים",
          prompt: "איך עובדת מקדמת ה-20%?",
        },
        {
          icon: Utensils,
          title: "אוכל וכשרות",
          prompt: "האם יש אוכל צמחוני / כשר בטרקים?",
        },
        {
          icon: Languages,
          title: "ליווי בעברית",
          prompt: "תדריכים בעברית וחיבור לחב״ד",
        },
      ]
    : [
        {
          icon: Compass,
          title: "Route Advice",
          prompt: "Best trek for first-time hikers?",
        },
        {
          icon: ShieldCheck,
          title: "Deposit & Permits",
          prompt: "How does the 20% deposit work?",
        },
        {
          icon: Utensils,
          title: "Food & Dietary",
          prompt: "Is vegetarian/kosher food available?",
        },
        {
          icon: Languages,
          title: "Hebrew Support",
          prompt: "Hebrew briefings & Kathmandu pickup?",
        },
      ];

  const askedPrompts = new Set(
    conversation.filter((m) => m.role === "user").map((m) => m.content.trim()),
  );
  const remainingTopics = starterTopics.filter(
    (topic) => !askedPrompts.has(topic.prompt),
  );

  const handleSend = (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || isPending) return;

    const userId = `u-${msgCounterRef.current++}`;
    const userMessage: DisplayedMessage = {
      id: userId,
      role: "user",
      content: text,
      timestamp: formatMessageTime(locale),
    };
    const history = conversation
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));
    setConversation((prev) => [...prev, userMessage]);
    setInput("");

    startTransition(async () => {
      const res = await sendChatMessageAction(text, locale, history);
      const replyId = `a-${msgCounterRef.current++}`;
      if (res.success && res.data) {
        setConversation((prev) => [
          ...prev,
          {
            ...res.data!,
            id: replyId,
            timestamp: formatMessageTime(locale),
          },
        ]);
      } else {
        setConversation((prev) => [
          ...prev,
          {
            id: replyId,
            role: "assistant",
            timestamp: formatMessageTime(locale),
            content: isHe
              ? "מצטערים, חלה שגיאה זמנית בעיבוד השאלה. נסו שוב או פנו ישירות בוואטסאפ."
              : "Sorry, a temporary error occurred. Please try again or reach out on WhatsApp.",
            suggestHandover: true,
          },
        ]);
      }
    });
  };

  const waHandoverUrl = buildWhatsAppUrl(
    isHe
      ? "שלום שלום טרקס! אני באתר ורציתי להתייעץ ישירות עם מדריך בעברית לגבי תכנון מסלול."
      : "Shalom Shalom Treks! I have a question about planning a trek and would like to speak with staff directly.",
  );

  const showTeaser = !isOpen && !teaserDismissed && !isTripBuilder;
  const launcherLabel = isHe ? "שיחה עם מדריך" : "Ask a Guide";
  const teaserText = isHe
    ? "מתלבטים איזה טרק מתאים לכם? שאלו את מדריך ההרים שלנו!"
    : "Need help choosing a Nepal trek? Ask our guide!";
  const dateLabel = isHe ? "היום" : "Today";
  const isWelcomeState = conversation.length === 1;

  return (
    <>
      {/* Subtle Focus View Backdrop (when expanded or on mobile when open) */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => (isExpanded ? setIsExpanded(false) : closeChat())}
          className={`fixed inset-0 z-40 bg-[var(--navy)]/25 backdrop-blur-[2px] transition-opacity print:hidden ${
            isExpanded ? "block" : "block sm:hidden"
          }`}
        />
      )}

      <div
        data-chat-widget
        data-open={isOpen}
        data-expanded={isExpanded}
        className={`chat-widget fixed z-50 ltr:right-4 sm:ltr:right-6 rtl:left-4 sm:rtl:left-6 print:hidden ${
          isTripBuilder ? "bottom-24 lg:bottom-6" : "bottom-5 sm:bottom-6"
        }`}
      >
        {/* Closed State: Proactive Greeting Callout + Realistic Floating Chat Pill */}
        {!isOpen && (
          <div className="flex flex-col items-end gap-2.5">
            {showTeaser && (
              <div className="chat-panel-enter hidden max-w-[270px] items-start gap-2.5 rounded-2xl border border-[var(--ice-blue)] bg-white/95 p-3.5 text-start shadow-[0_18px_40px_-14px_rgb(11_22_40/28%)] backdrop-blur-md sm:flex">
                <button
                  type="button"
                  onClick={openChat}
                  className="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-start"
                >
                  <span className="relative mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--navy)] to-[var(--mountain-blue)] text-[var(--glacier-highlight)] shadow-xs">
                    <MessagesSquare className="size-4" aria-hidden="true" />
                    <span className="absolute -end-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-white bg-[var(--glacier)]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold text-[var(--navy)]">
                      {messages.chatTitle}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-[var(--secondary-text)]">
                      {teaserText}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={persistTeaserDismissed}
                  aria-label={isHe ? "סגירת חלון פתיחה" : "Dismiss greeting"}
                  className="shrink-0 cursor-pointer rounded-full p-1 text-slate-400 transition-colors hover:bg-[var(--ice-blue)]/70 hover:text-[var(--navy)]"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={openChat}
              aria-expanded={isOpen}
              aria-label={
                isHe ? "פתיחת צ׳אט מדריך ההרים" : "Open Shalom Treks Guide Chat"
              }
              className="group relative flex h-14 cursor-pointer items-center gap-3 rounded-full border border-[var(--glacier)]/45 bg-gradient-to-r from-[var(--navy)] via-[var(--deep-ocean)] to-[var(--mountain-blue)] ps-2 pe-5 text-white shadow-[0_18px_40px_-10px_rgb(11_22_40/52%)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--glacier-highlight)]/70 hover:shadow-[0_22px_48px_-10px_rgb(11_22_40/62%)] active:translate-y-0 active:scale-[0.98]"
            >
              <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--glacier)] to-[var(--glacier-highlight)] text-[var(--navy)] shadow-inner">
                <MessageCircle
                  className="size-5 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                {!hasOpenedOnce && (
                  <span className="absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full border-2 border-[var(--navy)] bg-white text-[9px] font-black text-[var(--navy)] shadow-xs">
                    1
                  </span>
                )}
              </span>

              <span className="flex flex-col items-start text-start leading-tight">
                <span className="text-[13px] font-extrabold tracking-tight text-white">
                  {launcherLabel}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-medium text-[var(--glacier-highlight)]">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--glacier-highlight)] opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[var(--glacier)]" />
                  </span>
                  <span>{isHe ? "מענה מיידי מאומת" : "Verified Trek Guide"}</span>
                </span>
              </span>
            </button>
          </div>
        )}

        {/* Opened State: Modern Realistic Messenger UI with Focus View Toggle */}
        {isOpen && (
          <section
            role="dialog"
            aria-modal={isExpanded}
            aria-label={messages.chatTitle}
            className={`chat-panel chat-panel-enter flex flex-col overflow-hidden rounded-[1.65rem] border border-[var(--ice-blue)]/80 bg-white/98 shadow-[0_24px_64px_-18px_rgb(11_22_40/38%),0_0_0_1px_rgb(11_22_40/6%)] backdrop-blur-xl transition-[width,height] duration-200 ${
              isExpanded ? "chat-panel--expanded" : ""
            }`}
          >
            {/* Concierge Header */}
            <header className="relative flex items-center justify-between gap-2 border-b border-white/10 bg-gradient-to-r from-[var(--navy)] via-[var(--deep-ocean)] to-[var(--mountain-blue)] px-3.5 py-3 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--glacier)]/40 bg-white/10 backdrop-blur-xs">
                  <Compass
                    className="size-4 text-[var(--glacier-highlight)]"
                    aria-hidden="true"
                  />
                  <span className="absolute end-0 bottom-0 size-2.5 rounded-full border-2 border-[var(--navy)] bg-[var(--glacier)]" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[13px] font-extrabold tracking-tight text-white">
                    {messages.chatTitle}
                  </h3>
                  <p className="flex items-center gap-1 truncate text-[10px] text-[var(--glacier-highlight)]">
                    <Sparkles className="size-2.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{messages.chatOnlineStatus}</span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-0.5">
                <a
                  href={waHandoverUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={messages.chatHandoverBtn}
                  aria-label={messages.chatHandoverBtn}
                  className="flex size-7 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/12 hover:text-[var(--glacier-highlight)]"
                >
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={isPending}
                  title={isHe ? "שיחה חדשה" : "New conversation"}
                  aria-label={isHe ? "שיחה חדשה" : "New conversation"}
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/12 hover:text-white disabled:opacity-40"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  title={
                    isExpanded
                      ? isHe
                        ? "צמצום חלון"
                        : "Compact view"
                      : isHe
                        ? "תצוגת מיקוד מורחבת"
                        : "Focus view"
                  }
                  aria-label={
                    isExpanded
                      ? isHe
                        ? "צמצום חלון"
                        : "Collapse focus view"
                      : isHe
                        ? "תצוגת מיקוד מורחבת"
                        : "Expand focus view"
                  }
                  className="hidden size-7 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/12 hover:text-white sm:flex"
                >
                  {isExpanded ? (
                    <Minimize2 className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  aria-label={isHe ? "סגירת צ׳אט" : "Close chat"}
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/12 hover:text-white"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Message Stream */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[var(--cloud-white)] px-3.5 py-3.5">
              {/* Date Divider */}
              <div className="flex justify-center">
                <span className="rounded-full border border-[var(--border-color)] bg-white px-3 py-0.5 text-[10px] font-bold tracking-wider uppercase text-[var(--secondary-text)] shadow-2xs">
                  {dateLabel}
                </span>
              </div>

              {conversation.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && (
                      <span
                        aria-hidden="true"
                        className="mb-5 flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--ice-blue)] bg-gradient-to-br from-[var(--navy)] to-[var(--mountain-blue)] text-[var(--glacier-highlight)] shadow-2xs"
                      >
                        <Compass className="size-3.5" />
                      </span>
                    )}

                    <div
                      className={`flex max-w-[85%] flex-col gap-1 ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-3 py-2 text-[12.5px] leading-relaxed ${
                          isUser
                            ? "bg-gradient-to-br from-[var(--navy)] to-[var(--mountain-blue)] text-white shadow-sm ltr:rounded-br-sm rtl:rounded-bl-sm"
                            : "border border-[var(--border-color)] bg-white text-[var(--primary-text)] shadow-2xs ltr:rounded-bl-sm rtl:rounded-br-sm"
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.content}</p>

                        {/* Verified Source Citations */}
                        {msg.citations && msg.citations.length > 0 && (
                          <div className="mt-3 space-y-1.5 border-t border-[var(--border-color)] pt-2.5">
                            <span className="block text-[10px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                              {isHe ? "קישורים מאומתים:" : "Verified Sources:"}
                            </span>
                            <div className="flex flex-col gap-1.5">
                              {msg.citations.map((cite, cIdx) => (
                                <Link
                                  key={`${msg.id}-cite-${cIdx}`}
                                  href={cite.link}
                                  onClick={closeChat}
                                  className="group/cite flex items-center justify-between gap-2 rounded-xl border border-[var(--ice-blue)] bg-[var(--cloud-white)] px-3 py-2 text-xs font-bold text-[var(--navy)] transition-colors hover:border-[var(--glacier)] hover:bg-[var(--glacier)]/10"
                                >
                                  <span className="truncate">{cite.title}</span>
                                  <ExternalLink
                                    className="size-3.5 shrink-0 text-[var(--mountain-blue)] transition-transform group-hover/cite:translate-x-0.5 rtl:group-hover/cite:-translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Staff Handover CTA */}
                        {msg.suggestHandover && (
                          <div className="mt-3 border-t border-[var(--border-color)] pt-2.5">
                            <a
                              href={waHandoverUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--navy)] px-3.5 py-2 text-xs font-bold text-[var(--glacier-highlight)] shadow-xs transition-colors hover:bg-[var(--mountain-blue)]"
                            >
                              <MessageCircle
                                className="size-3.5"
                                aria-hidden="true"
                              />
                              <span>{messages.chatHandoverBtn}</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Timestamp & Read Tick */}
                      <div className="flex items-center gap-1 px-1 text-[10px] font-medium text-[var(--secondary-text)] tabular-nums">
                        <span>{msg.timestamp}</span>
                        {isUser && (
                          <CheckCheck
                            className="size-3 text-[var(--mountain-blue)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Visual Starter Topic Cards (Welcome State) */}
              {isWelcomeState && !isPending && (
                <div className="ps-8 pt-0.5">
                  <span className="mb-1.5 block text-[10px] font-bold tracking-wider uppercase text-[var(--secondary-text)]">
                    {messages.chatQuickPromptsTitle}
                  </span>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {starterTopics.map((topic) => {
                      const TopicIcon = topic.icon;
                      return (
                        <button
                          key={topic.prompt}
                          type="button"
                          onClick={() => handleSend(topic.prompt)}
                          className="group/topic flex cursor-pointer items-start gap-2 rounded-xl border border-[var(--border-color)] bg-white p-2.5 text-start shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[var(--glacier)] hover:shadow-sm"
                        >
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-[var(--ice-blue)]/80 text-[var(--mountain-blue)] transition-colors group-hover/topic:bg-[var(--navy)] group-hover/topic:text-[var(--glacier-highlight)]">
                            <TopicIcon className="size-3" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[11px] font-extrabold text-[var(--navy)]">
                              {topic.title}
                            </span>
                            <span className="mt-0.5 line-clamp-2 block text-[10px] leading-snug text-[var(--secondary-text)]">
                              {topic.prompt}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Realistic Typing Indicator Bubble */}
              {isPending && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-end gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--ice-blue)] bg-gradient-to-br from-[var(--navy)] to-[var(--mountain-blue)] text-[var(--glacier-highlight)]"
                  >
                    <Compass className="size-3.5" />
                  </span>
                  <div className="flex items-center gap-2 rounded-2xl border border-[var(--border-color)] bg-white px-4 py-3 shadow-2xs ltr:rounded-bl-sm rtl:rounded-br-sm">
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span className="chat-typing-dot" />
                      <span className="chat-typing-dot" />
                      <span className="chat-typing-dot" />
                    </span>
                    <span className="text-[11px] font-medium text-[var(--secondary-text)]">
                      {isHe
                        ? "בודק מידע מאומת..."
                        : "Checking verified routes..."}
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Follow-up Quick Chips (after first user prompt) */}
            {!isWelcomeState && remainingTopics.length > 0 && (
              <div className="border-t border-[var(--border-color)] bg-white px-3.5 pt-2.5 pb-1">
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {remainingTopics.map((topic) => (
                    <button
                      key={topic.prompt}
                      type="button"
                      onClick={() => handleSend(topic.prompt)}
                      disabled={isPending}
                      className="shrink-0 cursor-pointer rounded-full border border-[var(--ice-blue)] bg-[var(--cloud-white)] px-3 py-1 text-[11px] font-semibold text-[var(--navy)] transition-colors hover:border-[var(--glacier)] hover:bg-[var(--glacier)]/12 disabled:opacity-50"
                    >
                      {topic.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Modern Docked Composer */}
            <div className="border-t border-[var(--border-color)] bg-white px-3 py-2.5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-1.5 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-1 ps-3 transition-all focus-within:border-[var(--mountain-blue)] focus-within:bg-white focus-within:ring-2 focus-within:ring-[var(--glacier)]/25"
              >
                <input
                  ref={inputRef}
                  id="chat-composer-input"
                  name="message"
                  aria-label={messages.chatPlaceholder}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={messages.chatPlaceholder}
                  disabled={isPending}
                  className="chat-composer-input w-full min-w-0 bg-transparent text-[12.5px] text-[var(--primary-text)] outline-none placeholder:text-[var(--secondary-text)] focus:outline-none focus-visible:outline-none"
                />
                <button
                  type="submit"
                  disabled={isPending || !input.trim()}
                  aria-label={isHe ? "שליחת הודעה" : "Send message"}
                  className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[var(--navy)] text-[var(--glacier-highlight)] shadow-xs transition-all hover:bg-[var(--mountain-blue)] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                >
                  <Send className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-2 flex items-center justify-between gap-2 px-1 text-[10px] text-[var(--secondary-text)]">
                <span className="truncate font-medium">
                  {isHe
                    ? "תשובות מבוססות מאגר המידע המאומת"
                    : "Verified Shalom Treks guide & policies"}
                </span>
                <a
                  href={waHandoverUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-0.5 font-bold text-[var(--mountain-blue)] transition-colors hover:text-[var(--navy)]"
                >
                  <span>{isHe ? "מעבר לוואטסאפ" : "WhatsApp"}</span>
                  <ArrowUpRight
                    className="size-3 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
