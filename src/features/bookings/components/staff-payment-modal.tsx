"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Locale } from "@/lib/i18n/config";
import { staffRecordManualPaymentAction } from "@/features/bookings/actions";
import { getAdminCopy } from "@/features/admin/admin-copy";
import { Button } from "@/components/ui/button";
import {
  CreditCard,
  X,
  CheckCircle2,
  AlertCircle,
  Building2,
} from "lucide-react";

interface StaffPaymentModalProps {
  booking: {
    reference: string;
    customerName: string;
    totalAmountCents: number;
    balanceDueCents: number;
    currency: string;
  };
  locale: Locale;
}

export function StaffPaymentModal({ booking, locale }: StaffPaymentModalProps) {
  const router = useRouter();
  const copy = getAdminCopy(locale);
  const modalCopy = copy.bookings.paymentModal;

  const [isOpen, setIsOpen] = useState(false);
  const [amountDollars, setAmountDollars] = useState(
    (booking.balanceDueCents / 100).toFixed(2),
  );
  const [paymentMethod, setPaymentMethod] = useState<
    "CREDIT_CARD" | "BANK_WIRE" | "CASH"
  >("BANK_WIRE");
  const [notes, setNotes] = useState("");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setAmountDollars((booking.balanceDueCents / 100).toFixed(2));
  }, [booking.balanceDueCents, isOpen]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = parseFloat(amountDollars);
    if (isNaN(parsed) || parsed <= 0) {
      setError(modalCopy.invalidAmountError);
      return;
    }

    const amountCents = Math.round(parsed * 100);

    startTransition(async () => {
      const res = await staffRecordManualPaymentAction(
        {
          bookingReference: booking.reference,
          amountCents,
          paymentMethod,
          notes: notes.trim() || undefined,
        },
        locale,
      );

      if (res.success) {
        setSuccess(true);
        router.refresh();
      } else {
        setError(res.error || modalCopy.failedError);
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
          setSuccess(false);
          setError(null);
          setNotes("");
          setAmountDollars((booking.balanceDueCents / 100).toFixed(2));
        }}
        className="h-8 gap-1.5 rounded-lg text-xs font-semibold"
      >
        <CreditCard className="size-3.5 text-[var(--mountain-blue)]" />
        <span>{modalCopy.addPaymentBtn}</span>
      </Button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalCopy.modalTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy)]/65 p-4 backdrop-blur-xs"
        >
          <div className="surface-card relative w-full max-w-md p-6 text-start shadow-2xl">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={copy.common.close}
              className="text-foreground/60 hover:text-foreground absolute end-4 top-4 rounded-lg p-1.5"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            {success ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[var(--glacier)]/20 text-[var(--navy)]">
                  <CheckCircle2 className="size-7" aria-hidden="true" />
                </div>
                <h3 className="editorial-heading mt-4 text-lg font-semibold text-[var(--navy)]">
                  {modalCopy.successTitle}
                </h3>
                <p className="text-foreground/70 mt-1 text-xs">
                  {modalCopy.successDescPrefix}{" "}
                  <strong dir="ltr" className="font-mono text-[var(--navy)]">
                    {booking.reference}
                  </strong>{" "}
                  {modalCopy.successDescSuffix}
                </p>

                <div className="mt-6 flex justify-center">
                  <Button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl bg-[var(--navy)] text-xs font-bold text-white hover:bg-[var(--deep-ocean)]"
                  >
                    {copy.common.done}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-border/60 border-b pb-3 pe-8">
                  <h3 className="editorial-heading flex items-center gap-2 text-lg font-semibold text-[var(--navy)]">
                    <Building2 className="size-5 text-[var(--mountain-blue)]" aria-hidden="true" />
                    {modalCopy.modalTitle}
                  </h3>
                  <p className="text-foreground/65 mt-1 text-xs">
                    {modalCopy.bookingLabel}{" "}
                    <strong dir="ltr" className="font-mono text-[var(--navy)]">
                      {booking.reference}
                    </strong>{" "}
                    • {booking.customerName}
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
                    {modalCopy.amountLabel} ({booking.currency})
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    value={amountDollars}
                    onChange={(e) => setAmountDollars(e.target.value)}
                    className="border-border text-foreground w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 font-mono text-sm tabular-nums"
                  />
                  <span className="text-foreground/50 mt-1 block text-[11px]">
                    {modalCopy.outstandingLabel}{" "}
                    <span dir="ltr" className="font-mono font-semibold tabular-nums">
                      ${(booking.balanceDueCents / 100).toFixed(2)}
                    </span>
                  </span>
                </div>

                <div>
                  <label className="text-foreground mb-1 block text-xs font-bold">
                    {modalCopy.methodLabel}
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value as "CREDIT_CARD" | "BANK_WIRE" | "CASH",
                      )
                    }
                    className="border-border text-foreground w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-sm"
                  >
                    <option value="BANK_WIRE">
                      {modalCopy.methods.BANK_WIRE}
                    </option>
                    <option value="CASH">{modalCopy.methods.CASH}</option>
                    <option value="CREDIT_CARD">
                      {modalCopy.methods.CREDIT_CARD}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-foreground mb-1 block text-xs font-bold">
                    {modalCopy.notesLabel}
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={modalCopy.notesPlaceholder}
                    className="border-border text-foreground w-full rounded-xl border bg-[var(--cloud-white)] px-3 py-2 text-sm"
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
                    {isPending ? modalCopy.savingBtn : modalCopy.submitBtn}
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
