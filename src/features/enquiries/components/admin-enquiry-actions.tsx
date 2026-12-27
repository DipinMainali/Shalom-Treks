"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Locale } from "@/lib/i18n/config";
import {
  staffUpdateEnquiryStatusAction,
  staffCreateQuoteFromEnquiryAction,
} from "@/features/enquiries/actions";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { Button } from "@/components/ui/button";
import { FilePlus2, X, AlertCircle, CheckCircle2 } from "lucide-react";

interface AdminEnquiryActionsProps {
  enquiry: {
    reference: string;
    status: string;
    tripTitle: string;
    customerName: string;
    travelersCount: number;
    customDurationDays: number | null;
    defaultBasePriceCents: number;
  };
  locale: Locale;
  canWriteEnquiries?: boolean;
  canWriteQuotes?: boolean;
}

export function AdminEnquiryActions({
  enquiry,
  locale,
  canWriteEnquiries = true,
  canWriteQuotes = true,
}: AdminEnquiryActionsProps) {
  const router = useRouter();
  const copy = getAdminCopy(locale);
  const modalCopy = copy.enquiries.actionsModal;

  const [status, setStatus] = useState(enquiry.status);
  const [modalOpen, setModalOpen] = useState(false);
  const [basePriceUsd, setBasePriceUsd] = useState(
    String(Math.round(enquiry.defaultBasePriceCents / 100)),
  );
  const [durationDays, setDurationDays] = useState(
    String(enquiry.customDurationDays || 10),
  );
  const [adjustmentUsd, setAdjustmentUsd] = useState("0");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [createdRef, setCreatedRef] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPending) {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen, isPending]);

  const handleStatusChange = (nextStatus: string) => {
    setStatus(nextStatus);
    startTransition(async () => {
      await staffUpdateEnquiryStatusAction(
        {
          reference: enquiry.reference,
          status: nextStatus as "PENDING" | "REVIEWING" | "QUOTED" | "CLOSED",
        },
        locale,
      );
      router.refresh();
    });
  };

  const handleIssueQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedBaseCents = Math.round(Number(basePriceUsd) * 100);
    const parsedDays = Number(durationDays);
    const parsedAdjCents = Math.round(Number(adjustmentUsd || 0) * 100);

    if (!Number.isFinite(parsedBaseCents) || parsedBaseCents <= 0) {
      setError(modalCopy.invalidPriceError);
      return;
    }

    startTransition(async () => {
      const res = await staffCreateQuoteFromEnquiryAction(
        {
          enquiryReference: enquiry.reference,
          basePriceCents: parsedBaseCents,
          durationDays: parsedDays,
          customAdjustmentCents: parsedAdjCents,
          notes: notes.trim() || undefined,
        },
        locale,
      );

      if (res.success && res.data) {
        setCreatedRef(res.data.quoteReference);
        setStatus("QUOTED");
        router.refresh();
      } else {
        setError(res.error || modalCopy.issueFailedError);
      }
    });
  };

  if (!canWriteEnquiries && !canWriteQuotes) {
    return null;
  }

  return (
    <>
      <div className="flex items-center gap-1.5">
        {canWriteEnquiries && (
          <select
            aria-label={`${copy.common.status} ${enquiry.reference}`}
            value={status}
            disabled={isPending}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="border-border text-foreground rounded-lg border bg-[var(--white-surface)] px-2 py-1 text-xs font-semibold"
          >
            <option value="PENDING">{copy.enquiries.statuses.PENDING}</option>
            <option value="REVIEWING">{copy.enquiries.statuses.REVIEWING}</option>
            <option value="QUOTED">{copy.enquiries.statuses.QUOTED}</option>
            <option value="CLOSED">{copy.enquiries.statuses.CLOSED}</option>
          </select>
        )}

        {canWriteQuotes && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setCreatedRef(null);
              setError(null);
              setModalOpen(true);
            }}
            className="h-7 rounded-lg px-2 text-xs font-semibold"
          >
            <FilePlus2 className="size-3.5 text-[var(--mountain-blue)] ltr:mr-1 rtl:ml-1" />
            <span>{modalCopy.issueQuoteBtn}</span>
          </Button>
        )}
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalCopy.modalTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy)]/65 p-4 backdrop-blur-xs"
        >
          <div className="surface-card relative w-full max-w-md p-6 text-start shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label={copy.common.close}
              className="text-foreground/60 hover:bg-muted absolute end-4 top-4 rounded-xl p-1.5"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            {createdRef ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[var(--glacier)]/20 text-[var(--navy)]">
                  <CheckCircle2 className="size-7" aria-hidden="true" />
                </div>
                <h3 className="editorial-heading mt-3 text-lg font-semibold text-[var(--navy)]">
                  {modalCopy.issuedTitle}
                </h3>
                <p
                  dir="ltr"
                  className="mt-1 font-mono text-sm font-bold text-[var(--mountain-blue)]"
                >
                  {createdRef}
                </p>
                <Button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-5 w-full rounded-xl"
                >
                  {copy.common.done}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleIssueQuote} className="space-y-4">
                <div className="border-border/60 border-b pb-3 pe-8">
                  <h3 className="editorial-heading text-lg font-semibold text-[var(--navy)]">
                    {modalCopy.modalTitle}
                  </h3>
                  <p className="text-foreground/65 mt-0.5 text-xs">
                    <span dir="ltr" className="font-mono font-semibold text-[var(--navy)]">
                      {enquiry.reference}
                    </span>{" "}
                    • {enquiry.customerName} ({enquiry.travelersCount}{" "}
                    {enquiry.travelersCount === 1
                      ? copy.common.trekker
                      : copy.common.trekkers}
                    )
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

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-foreground mb-1 block text-xs font-semibold">
                      {modalCopy.baseRateLabel}
                    </label>
                    <input
                      dir="ltr"
                      type="number"
                      min="1"
                      required
                      value={basePriceUsd}
                      onChange={(e) => setBasePriceUsd(e.target.value)}
                      className="border-border w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="text-foreground mb-1 block text-xs font-semibold">
                      {modalCopy.durationLabel}
                    </label>
                    <input
                      dir="ltr"
                      type="number"
                      min="1"
                      max="60"
                      required
                      value={durationDays}
                      onChange={(e) => setDurationDays(e.target.value)}
                      className="border-border w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-foreground mb-1 block text-xs font-semibold">
                    {modalCopy.adjustmentLabel}
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    value={adjustmentUsd}
                    onChange={(e) => setAdjustmentUsd(e.target.value)}
                    className="border-border w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="text-foreground mb-1 block text-xs font-semibold">
                    {modalCopy.notesLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="border-border w-full rounded-xl border bg-[var(--cloud-white)] p-2.5 text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full rounded-xl font-bold"
                >
                  {isPending ? modalCopy.issuingBtn : modalCopy.submitBtn}
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
