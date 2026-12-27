"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { Locale } from "@/lib/i18n/config";
import { staffReviseQuoteAction } from "@/features/quotes/actions";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { Button } from "@/components/ui/button";
import { FileEdit, X, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

interface StaffReviseModalProps {
  quote: {
    reference: string;
    version: number;
    tripTitle: string;
    customerName: string;
    netTotalCents: number;
    currency: string;
  };
  locale: Locale;
  messages?: {
    adminReviseQuote?: string;
    adminAdjustmentLabel?: string;
    adminReviseNotes?: string;
    adminReviseTerms?: string;
    adminCreateRevisionBtn?: string;
    closeBtn?: string;
  };
}

export function StaffReviseModal({
  quote,
  locale,
  messages,
}: StaffReviseModalProps) {
  const copy = getAdminCopy(locale);
  const modalCopy = copy.quotes.reviseModal;

  const [isOpen, setIsOpen] = useState(false);
  const [adjustmentDollars, setAdjustmentDollars] = useState("0");
  const [notes, setNotes] = useState("");
  const [terms, setTerms] = useState(modalCopy.defaultTerms);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [newQuoteRef, setNewQuoteRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPending) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isPending]);

  const handleRevise = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedDollars = parseFloat(adjustmentDollars) || 0;
    const customAdjustmentCents = Math.round(parsedDollars * 100);

    startTransition(async () => {
      const res = await staffReviseQuoteAction(
        {
          existingQuoteReference: quote.reference,
          customAdjustmentCents,
          notes: notes.trim() || undefined,
          terms: terms.trim() || undefined,
        },
        locale,
      );

      if (res.success && res.data) {
        setNewQuoteRef(res.data.newReference);
      } else {
        setError(res.error || modalCopy.reviseError);
      }
    });
  };

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setIsOpen(true);
          setNewQuoteRef(null);
          setError(null);
        }}
        className="h-8 gap-1 rounded-lg text-xs font-semibold"
      >
        <FileEdit className="size-3.5 text-[var(--mountain-blue)]" />
        <span>{modalCopy.reviseBtn}</span>
      </Button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={messages?.adminReviseQuote || modalCopy.modalTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy)]/65 p-4 backdrop-blur-xs"
        >
          <div className="surface-card relative w-full max-w-lg p-6 text-start shadow-2xl">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={copy.common.close}
              className="text-foreground/60 hover:text-foreground absolute end-4 top-4 rounded-lg p-1.5"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            {newQuoteRef ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[var(--glacier)]/20 text-[var(--navy)]">
                  <CheckCircle2 className="size-7" aria-hidden="true" />
                </div>
                <h3 className="editorial-heading mt-4 text-lg font-semibold text-[var(--navy)]">
                  {modalCopy.revisionSuccessTitle}
                </h3>
                <p className="text-foreground/70 mt-1 text-xs">
                  {modalCopy.revisionSuccessDesc}{" "}
                  <strong dir="ltr" className="font-mono text-[var(--mountain-blue)]">
                    {newQuoteRef}
                  </strong>
                </p>

                <div className="mt-6 flex justify-center gap-3">
                  <Link
                    href={`/${locale}/quotes/${newQuoteRef}`}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-[var(--navy)] px-5 text-xs font-bold text-[var(--glacier-highlight)] hover:bg-[var(--deep-ocean)]"
                  >
                    {modalCopy.viewRevisedBtn}
                  </Link>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="h-10 rounded-xl text-xs"
                  >
                    {messages?.closeBtn || copy.common.close}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRevise} className="space-y-4">
                <div className="border-border/60 border-b pb-3 pe-8">
                  <h3 className="editorial-heading flex items-center gap-2 text-lg font-semibold text-[var(--navy)]">
                    <Sparkles className="size-4 text-[var(--mountain-blue)]" aria-hidden="true" />
                    {messages?.adminReviseQuote || modalCopy.modalTitle}
                  </h3>
                  <p className="text-foreground/65 mt-1 text-xs">
                    {modalCopy.baseLabel}{" "}
                    <strong dir="ltr" className="font-mono text-[var(--navy)]">
                      {quote.reference}
                    </strong>{" "}
                    (v{quote.version}) • {quote.customerName}
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/10 p-3 text-xs text-rose-700"
                  >
                    <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="text-foreground mb-1 block text-xs font-bold">
                    {messages?.adminAdjustmentLabel || modalCopy.adjustmentLabel} ({quote.currency})
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    step="0.01"
                    value={adjustmentDollars}
                    onChange={(e) => setAdjustmentDollars(e.target.value)}
                    placeholder={modalCopy.adjustmentPlaceholder}
                    className="border-border text-foreground w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-sm tabular-nums"
                  />
                  <span className="text-foreground/50 mt-1 block text-[11px]">
                    {modalCopy.adjustmentHint}
                  </span>
                </div>

                <div>
                  <label className="text-foreground mb-1 block text-xs font-bold">
                    {messages?.adminReviseNotes || modalCopy.notesLabel}
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={modalCopy.notesPlaceholder}
                    className="border-border text-foreground w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="text-foreground mb-1 block text-xs font-bold">
                    {messages?.adminReviseTerms || modalCopy.termsLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={terms}
                    onChange={(e) => setTerms(e.target.value)}
                    className="border-border text-foreground w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-xs"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl text-xs"
                  >
                    {copy.common.cancel}
                  </Button>
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="rounded-xl bg-[var(--navy)] text-xs font-bold text-white hover:bg-[var(--deep-ocean)]"
                  >
                    {isPending
                      ? modalCopy.creatingBtn
                      : messages?.adminCreateRevisionBtn || modalCopy.submitBtn}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
