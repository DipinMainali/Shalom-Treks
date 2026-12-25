"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Locale } from "@/lib/i18n/config";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import {
  acceptQuoteAction,
  rejectQuoteAction,
  requestQuoteChangesAction,
} from "@/features/quotes/actions";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  MessageCircle,
  Printer,
  ShieldCheck,
  AlertCircle,
  MessageSquarePlus,
  XCircle,
} from "lucide-react";

interface QuoteActionsProps {
  reference: string;
  initialStatus: string;
  isExpired: boolean;
  locale: Locale;
  tripTitle: string;
  customerName: string;
  messages: {
    quoteAcceptBtn: string;
    quoteAccepting: string;
    quoteAcceptedBadge: string;
    quotePrintBtn: string;
    quoteWhatsAppBtn: string;
    quoteWhatsAppMessage: string;
  };
}

export function QuoteActions({
  reference,
  initialStatus,
  isExpired,
  locale,
  tripTitle,
  customerName,
  messages,
}: QuoteActionsProps) {
  const isHe = locale === "he";
  const [status, setStatus] = useState(initialStatus);
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showChangeForm, setShowChangeForm] = useState(false);
  const [changeNote, setChangeNote] = useState("");

  const isAccepted = status === "ACCEPTED";
  const isRejected = status === "REJECTED";
  const isSuperseded = status === "SUPERSEDED";
  const canRespond =
    (status === "ISSUED" || status === "CHANGES_REQUESTED") && !isExpired;

  const handleAccept = () => {
    setErrorMessage(null);
    startTransition(async () => {
      const res = await acceptQuoteAction(reference, locale);
      if (res.success) {
        setStatus("ACCEPTED");
      } else {
        setErrorMessage(res.error || "Failed to accept quotation");
      }
    });
  };

  const handleReject = () => {
    setErrorMessage(null);
    startTransition(async () => {
      const res = await rejectQuoteAction(reference, undefined, locale);
      if (res.success) {
        setStatus("REJECTED");
      } else {
        setErrorMessage(res.error || "Failed to decline quotation");
      }
    });
  };

  const handleRequestChanges = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    startTransition(async () => {
      const res = await requestQuoteChangesAction(
        reference,
        changeNote,
        locale,
      );
      if (res.success) {
        setStatus("CHANGES_REQUESTED");
        setShowChangeForm(false);
        setChangeNote("");
      } else {
        setErrorMessage(res.error || "Failed to request changes");
      }
    });
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const waMessage = `${messages.quoteWhatsAppMessage} ${reference} (${tripTitle}) - ${customerName}`;
  const waUrl = buildWhatsAppUrl(waMessage);

  return (
    <div className="space-y-4 print:hidden">
      {errorMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600">
          <AlertCircle className="size-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {isAccepted && (
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--status-confirmed-border)] bg-[var(--status-confirmed-bg)] p-5 text-[var(--status-confirmed-text)]">
          <CheckCircle2 className="size-6 shrink-0 text-[var(--mountain-blue)]" />
          <div>
            <h4 className="text-base font-bold">
              {messages.quoteAcceptedBadge}
            </h4>
            <p className="mt-0.5 text-xs text-[var(--deep-ocean)]/80">
              {isHe
                ? "הצעת המחיר אושרה. ניתן להמשיך להזמנה ותשלום מקדמה להנפקת אישורי הטרק."
                : "Quotation is officially accepted. Continue to booking to secure permits."}
            </p>
          </div>
        </div>
      )}

      {status === "CHANGES_REQUESTED" && (
        <div className="rounded-2xl border border-[var(--status-pending-border)] bg-[var(--status-pending-bg)] p-4 text-xs text-[var(--status-pending-text)]">
          {isHe
            ? "בקשת השינויים נשלחה לצוות קטמנדו. נשלח גרסה מעודכנת בהקדם."
            : "Your change request has been recorded. Our Kathmandu team will issue a revised version."}
        </div>
      )}

      {isRejected && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-800">
          {isHe
            ? "הצעת מחיר זו סומנה כנדחית. ניתן לבנות הצעה חדשה בכל עת."
            : "This quotation was declined. You can customize a new itinerary anytime."}
        </div>
      )}

      {isSuperseded && (
        <div className="rounded-2xl border border-slate-400/30 bg-slate-500/10 p-4 text-xs text-slate-700">
          {isHe
            ? "גרסה זו הוחלפה בגרסה חדשה יותר."
            : "This quotation version has been superseded by a newer revision."}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {isAccepted && (
          <Link
            href={`/${locale}/booking/${reference}`}
            className="bg-primary hover:bg-mountain-blue inline-flex h-12 items-center justify-center rounded-xl px-6 font-bold text-white shadow-lg"
          >
            <ShieldCheck className="size-5 ltr:mr-2 rtl:ml-2" />
            <span>
              {isHe
                ? "המשך להזמנת הטרק ומקדמת אישורים"
                : "Proceed to Booking & Permit Deposit"}
            </span>
          </Link>
        )}

        {canRespond && (
          <>
            <Button
              onClick={handleAccept}
              disabled={isPending}
              className="h-12 rounded-xl px-6 font-bold text-white shadow-lg"
            >
              <ShieldCheck className="size-5 ltr:mr-2 rtl:ml-2" />
              {isPending ? messages.quoteAccepting : messages.quoteAcceptBtn}
            </Button>

            <Button
              variant="outline"
              onClick={() => setShowChangeForm((prev) => !prev)}
              disabled={isPending}
              className="border-border h-12 rounded-xl px-5 text-sm font-medium"
            >
              <MessageSquarePlus className="size-4 ltr:mr-2 rtl:ml-2" />
              {isHe ? "בקש שינויים" : "Request Changes"}
            </Button>

            <Button
              variant="outline"
              onClick={handleReject}
              disabled={isPending}
              className="border-rose-300 text-rose-700 hover:bg-rose-50 h-12 rounded-xl px-5 text-sm font-medium"
            >
              <XCircle className="size-4 ltr:mr-2 rtl:ml-2" />
              {isHe ? "דחה הצעה" : "Decline Quote"}
            </Button>
          </>
        )}

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--mountain-blue)] px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-[var(--navy)]"
        >
          <MessageCircle className="size-5 ltr:mr-2 rtl:ml-2" />
          {messages.quoteWhatsAppBtn}
        </a>

        <Button
          variant="outline"
          onClick={handlePrint}
          className="border-border h-12 rounded-xl px-5 text-sm font-medium"
        >
          <Printer className="size-4 ltr:mr-2 rtl:ml-2" />
          {messages.quotePrintBtn}
        </Button>
      </div>

      {showChangeForm && canRespond && (
        <form
          onSubmit={handleRequestChanges}
          className="border-border/80 bg-muted/30 space-y-3 rounded-2xl border p-4"
        >
          <label className="text-foreground block text-xs font-bold">
            {isHe
              ? "מה תרצו לשנות בהצעת המחיר?"
              : "What adjustments would you like to request?"}
          </label>
          <textarea
            rows={3}
            required
            value={changeNote}
            onChange={(e) => setChangeNote(e.target.value)}
            placeholder={
              isHe
                ? "לדוגמה: הוספת יום התאקלמות נוסף או שינוי תאריך יציאה..."
                : "E.g. Add an acclimatization day, remove porter, or adjust start date..."
            }
            className="border-border bg-white text-foreground w-full rounded-xl border p-3 text-sm"
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowChangeForm(false)}
            >
              {isHe ? "ביטול" : "Cancel"}
            </Button>
            <Button type="submit" disabled={isPending}>
              {isHe ? "שלח בקשת שינוי" : "Submit Change Request"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
