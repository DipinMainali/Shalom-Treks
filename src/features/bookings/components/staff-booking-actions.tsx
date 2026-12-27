"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Locale } from "@/lib/i18n/config";
import {
  staffCancelBookingAction,
  staffRecordRefundAction,
} from "@/features/bookings/actions";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { Button } from "@/components/ui/button";
import { AlertCircle, RotateCcw, X, XCircle } from "lucide-react";

interface StaffBookingActionsProps {
  booking: {
    reference: string;
    status: string;
    paidAmountCents: number;
    refundedAmountCents: number;
  };
  locale: Locale;
  canWriteBookings?: boolean;
  canWriteRefunds?: boolean;
}

export function StaffBookingActions({
  booking,
  locale,
  canWriteBookings = true,
  canWriteRefunds = true,
}: StaffBookingActionsProps) {
  const router = useRouter();
  const copy = getAdminCopy(locale);
  const actionsCopy = copy.bookings.bookingActions;

  const [mode, setMode] = useState<"cancel" | "refund" | null>(null);
  const [reason, setReason] = useState("");
  const [refundUsd, setRefundUsd] = useState(
    String(
      Math.max(
        0,
        Math.round(
          (booking.paidAmountCents - booking.refundedAmountCents) / 100,
        ),
      ),
    ),
  );
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const maxRefundableCents =
    booking.paidAmountCents - booking.refundedAmountCents;

  useEffect(() => {
    setRefundUsd((Math.max(0, maxRefundableCents) / 100).toFixed(2));
  }, [maxRefundableCents, mode]);

  useEffect(() => {
    if (!mode) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPending) {
        setMode(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mode, isPending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      if (mode === "cancel") {
        const res = await staffCancelBookingAction(
          { bookingReference: booking.reference, reason },
          locale,
        );
        if (res.success) {
          setMode(null);
          setReason("");
          router.refresh();
        } else {
          setError(res.error || actionsCopy.cancelFailedError);
        }
      } else if (mode === "refund") {
        const amountCents = Math.round(Number(refundUsd) * 100);
        const res = await staffRecordRefundAction(
          { bookingReference: booking.reference, amountCents, reason },
          locale,
        );
        if (res.success) {
          setMode(null);
          setReason("");
          router.refresh();
        } else {
          setError(res.error || actionsCopy.refundFailedError);
        }
      }
    });
  };

  if (!canWriteBookings && !canWriteRefunds) {
    return null;
  }

  return (
    <>
      <div className="flex items-center gap-1.5">
        {canWriteRefunds && maxRefundableCents > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setError(null);
              setReason("");
              setRefundUsd((Math.max(0, maxRefundableCents) / 100).toFixed(2));
              setMode("refund");
            }}
            className="h-7 rounded-lg px-2 text-xs font-semibold"
          >
            <RotateCcw className="size-3 text-[var(--mountain-blue)] ltr:mr-1 rtl:ml-1" />
            <span>{actionsCopy.refundBtn}</span>
          </Button>
        )}

        {canWriteBookings && booking.status !== "CANCELLED" && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setError(null);
              setReason("");
              setMode("cancel");
            }}
            className="h-7 rounded-lg border-rose-300 px-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
          >
            <XCircle className="size-3 ltr:mr-1 rtl:ml-1" />
            <span>{actionsCopy.cancelBtn}</span>
          </Button>
        )}
      </div>

      {mode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            mode === "cancel" ? actionsCopy.cancelTitle : actionsCopy.refundTitle
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy)]/65 p-4 backdrop-blur-xs"
        >
          <div className="surface-card relative w-full max-w-md p-6 text-start shadow-2xl">
            <button
              type="button"
              onClick={() => setMode(null)}
              aria-label={copy.common.close}
              className="text-foreground/60 hover:bg-muted absolute end-4 top-4 rounded-xl p-1.5"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-border/60 border-b pb-3 pe-8">
                <h3 className="editorial-heading text-lg font-semibold text-[var(--navy)]">
                  {mode === "cancel"
                    ? actionsCopy.cancelTitle
                    : actionsCopy.refundTitle}
                </h3>
                <p dir="ltr" className="text-foreground/65 mt-0.5 inline-block font-mono text-xs">
                  {booking.reference}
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

              {mode === "refund" && (
                <div>
                  <label className="text-foreground mb-1 block text-xs font-semibold">
                    {actionsCopy.refundAmountLabel} — {actionsCopy.maxLabel}{" "}
                    <span dir="ltr" className="font-mono tabular-nums">
                      ${(maxRefundableCents / 100).toFixed(2)}
                    </span>
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={refundUsd}
                    onChange={(e) => setRefundUsd(e.target.value)}
                    className="border-border w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
              )}

              <div>
                <label className="text-foreground mb-1 block text-xs font-semibold">
                  {actionsCopy.reasonLabel}
                </label>
                <textarea
                  rows={3}
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="border-border w-full rounded-xl border bg-[var(--cloud-white)] p-2.5 text-sm"
                  placeholder={
                    mode === "cancel"
                      ? actionsCopy.cancelPlaceholder
                      : actionsCopy.refundPlaceholder
                  }
                />
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl font-bold"
              >
                {isPending
                  ? actionsCopy.savingBtn
                  : mode === "cancel"
                    ? actionsCopy.confirmCancelBtn
                    : actionsCopy.saveRefundBtn}
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
