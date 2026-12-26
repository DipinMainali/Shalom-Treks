"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney, type CurrencyCode } from "@/lib/money/currency";
import { lookupPortalAction } from "@/features/portal/actions";
import { buildPortalTimeline } from "@/features/portal/portal-timeline";
import type { PortalCopy } from "@/features/portal/portal-copy";
import type { PortalLookupSummary } from "@/features/portal/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Users,
  Clock,
  FileText,
  Lock,
  Check,
  AlertTriangle,
} from "lucide-react";

interface PortalLookupMessages {
  portalRefLabel: string;
  portalRefPlaceholder: string;
  portalEmailLabel: string;
  portalEmailPlaceholder: string;
  portalSubmitBtn: string;
  portalSubmitting: string;
  portalSummaryEyebrow: string;
  portalTypeQuote: string;
  portalTypeBooking: string;
  portalTravelers: string;
  portalDuration: string;
  portalTotalLocked: string;
  portalDepositRequired: string;
  portalPaidAmount: string;
  portalBalanceDue: string;
  portalValidUntil: string;
  portalDepartureDate: string;
  portalOpenQuoteBtn: string;
  portalOpenBookingBtn: string;
  portalPrivacyNote: string;
  portalProposedBadge: string;
  days: string;
}

interface PortalLookupClientProps {
  locale: Locale;
  messages: PortalLookupMessages;
  copy: PortalCopy;
}

type LookupResult = PortalLookupSummary & { localizedTargetPath: string };

export function PortalLookupClient({
  locale,
  messages,
  copy,
}: PortalLookupClientProps) {
  const isHe = locale === "he";
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LookupResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const dateFormatter = new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const timelineSteps = useMemo(() => {
    if (!result) return [];
    return buildPortalTimeline(result, locale);
  }, [result, locale]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const response = await lookupPortalAction({ reference, email }, locale);
      if (response.success && response.data) {
        setResult(response.data);
      } else {
        setResult(null);
        setError(response.error ?? null);
      }
    });
  };

  const currency = (result?.currency || "USD") as CurrencyCode;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Lookup Form Card */}
        <div className="surface-card p-6 sm:p-8 lg:col-span-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <Badge
              variant="outline"
              className="border-[var(--mountain-blue)]/30 bg-[var(--ice-blue)]/60 text-[var(--navy)]"
            >
              <ShieldCheck className="size-3.5 text-[var(--mountain-blue)]" />
              <span>{messages.portalProposedBadge}</span>
            </Badge>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="portal-reference"
                className="text-foreground mb-1.5 block text-xs font-bold tracking-wider uppercase"
              >
                {messages.portalRefLabel}
              </label>
              <input
                id="portal-reference"
                type="text"
                required
                autoComplete="off"
                dir="ltr"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder={messages.portalRefPlaceholder}
                className="border-border bg-[var(--cloud-white)] text-foreground w-full rounded-xl border px-4 py-3 font-mono text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
              />
            </div>

            <div>
              <label
                htmlFor="portal-email"
                className="text-foreground mb-1.5 block text-xs font-bold tracking-wider uppercase"
              >
                {messages.portalEmailLabel}
              </label>
              <input
                id="portal-email"
                type="email"
                required
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={messages.portalEmailPlaceholder}
                className="border-border bg-[var(--cloud-white)] text-foreground w-full rounded-xl border px-4 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-rose-500/25 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-800"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="h-12 w-full rounded-full bg-[var(--navy)] text-sm font-bold text-white shadow-md transition hover:bg-[var(--mountain-blue)]"
            >
              <Search className="size-4 ltr:mr-2 rtl:ml-2" />
              <span>
                {isPending
                  ? messages.portalSubmitting
                  : messages.portalSubmitBtn}
              </span>
            </Button>
          </form>

          <p className="text-foreground/60 mt-5 flex items-start gap-2 text-xs leading-relaxed">
            <Lock className="mt-0.5 size-3.5 shrink-0 text-[var(--mountain-blue)]" />
            <span>{messages.portalPrivacyNote}</span>
          </p>
        </div>

        {/* Verified Summary Result Panel */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="builder-summary-dark p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
                <div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[var(--glacier-highlight)]">
                    {messages.portalSummaryEyebrow}
                  </span>
                  <h2 className="editorial-heading mt-1 text-2xl font-semibold text-white">
                    {isHe ? result.tripTitleHe : result.tripTitleEn}
                  </h2>
                </div>
                <Badge className="border-[var(--glacier)]/40 bg-[var(--glacier)]/20 text-[var(--glacier-highlight)]">
                  {result.kind === "BOOKING"
                    ? messages.portalTypeBooking
                    : messages.portalTypeQuote}
                </Badge>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] uppercase text-slate-300">
                    {messages.portalRefLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="inline-block font-mono text-lg font-black text-[var(--glacier-highlight)]"
                  >
                    {result.reference}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="border-white/25 bg-white/10 text-white"
                >
                  {result.status}
                </Badge>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
                <div className="flex items-center gap-2 text-slate-200">
                  <Users className="size-4 text-[var(--glacier)]" />
                  <div>
                    <span className="block text-slate-400">
                      {messages.portalTravelers}
                    </span>
                    <strong className="tabular-nums text-white">
                      {result.travelersCount}
                    </strong>
                  </div>
                </div>

                {result.durationDays !== null && (
                  <div className="flex items-center gap-2 text-slate-200">
                    <Clock className="size-4 text-[var(--glacier)]" />
                    <div>
                      <span className="block text-slate-400">
                        {messages.portalDuration}
                      </span>
                      <strong className="tabular-nums text-white">
                        {result.durationDays} {messages.days}
                      </strong>
                    </div>
                  </div>
                )}

                {result.departureDate && (
                  <div className="flex items-center gap-2 text-slate-200">
                    <CalendarDays className="size-4 text-[var(--glacier)]" />
                    <div>
                      <span className="block text-slate-400">
                        {messages.portalDepartureDate}
                      </span>
                      <strong className="text-white">
                        {dateFormatter.format(new Date(result.departureDate))}
                      </strong>
                    </div>
                  </div>
                )}

                {result.validUntil && (
                  <div className="flex items-center gap-2 text-slate-200">
                    <FileText className="size-4 text-[var(--glacier)]" />
                    <div>
                      <span className="block text-slate-400">
                        {messages.portalValidUntil}
                      </span>
                      <strong className="text-white">
                        {dateFormatter.format(new Date(result.validUntil))}
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Financial Summary */}
              <div className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between text-slate-200">
                  <span>{messages.portalTotalLocked}</span>
                  <span className="font-mono text-lg font-extrabold tabular-nums text-[var(--glacier-highlight)]">
                    {formatMoney(
                      createMoney(result.totalAmountCents, currency),
                      locale,
                    )}
                  </span>
                </div>

                {result.depositAmountCents !== null && (
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{messages.portalDepositRequired}</span>
                    <span className="font-mono font-semibold tabular-nums text-white">
                      {formatMoney(
                        createMoney(result.depositAmountCents, currency),
                        locale,
                      )}
                    </span>
                  </div>
                )}

                {result.paidAmountCents !== null && (
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{messages.portalPaidAmount}</span>
                    <span className="font-mono font-semibold tabular-nums text-[var(--glacier-highlight)]">
                      {formatMoney(
                        createMoney(result.paidAmountCents, currency),
                        locale,
                      )}
                    </span>
                  </div>
                )}

                {result.balanceDueCents !== null && (
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{messages.portalBalanceDue}</span>
                    <span className="font-mono font-semibold tabular-nums text-white">
                      {formatMoney(
                        createMoney(result.balanceDueCents, currency),
                        locale,
                      )}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <Link
                  href={result.localizedTargetPath}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--glacier)] px-6 text-sm font-extrabold text-[var(--navy)] shadow-lg transition hover:bg-[var(--glacier-highlight)]"
                >
                  <span>
                    {result.kind === "BOOKING"
                      ? messages.portalOpenBookingBtn
                      : messages.portalOpenQuoteBtn}
                  </span>
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="surface-card flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="sec-eyebrow">{messages.portalSummaryEyebrow}</span>
                <h2 className="editorial-heading mt-3 text-2xl font-semibold text-[var(--navy)]">
                  {isHe
                    ? "מה ניתן לבדוק כאן?"
                    : "What you can view in the portal"}
                </h2>
                <ul className="text-foreground/75 mt-5 space-y-3 text-sm leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier)]" />
                    <span>
                      {isHe
                        ? "סטטוס עדכני של הצעת מחיר (ST-...) ותאריך תוקף נעול בדולר ארה״ב."
                        : "Live status of issued quotations (ST-...) and locked USD validity dates."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier)]" />
                    <span>
                      {isHe
                        ? "מצב הזמנה פעילה (BK-...), סכום מקדמה, תשלומים שבוצעו ויתרה."
                        : "Active booking status (BK-...), permit deposit, recorded payments, and remaining balance."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier)]" />
                    <span>
                      {isHe
                        ? "גישה ישירה לדף ההצעה המלא או להמשך תשלום מאובטח."
                        : "Direct access to your full printable quotation or booking payment page."}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--cloud-white)] p-4 text-xs text-[var(--secondary-text)]">
                <strong className="mb-1 block text-[var(--navy)]">
                  {copy.sampleHintTitle}
                </strong>
                <span>{copy.sampleHintDesc}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Verified Milestone Timeline */}
      {result && timelineSteps.length > 0 && (
        <section
          aria-label={copy.timelineTitle}
          className="surface-card p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="sec-eyebrow">{messages.portalSummaryEyebrow}</span>
              <h2 className="editorial-heading mt-1.5 text-xl font-semibold text-[var(--navy)] sm:text-2xl">
                {copy.timelineTitle}
              </h2>
              <p className="mt-1 text-xs text-[var(--secondary-text)] sm:text-sm">
                {copy.timelineSubtitle}
              </p>
            </div>
            <span
              dir="ltr"
              className="rounded-full bg-[var(--ice-blue)] px-3 py-1 font-mono text-xs font-bold text-[var(--navy)]"
            >
              {result.reference}
            </span>
          </div>

          <div className="portal-timeline">
            {timelineSteps.map((step, index) => (
              <div
                key={step.id}
                data-state={step.state}
                className="portal-timeline__step"
              >
                <div className="flex items-center gap-2.5">
                  <span className="portal-timeline__dot">
                    {step.state === "completed" ? (
                      <Check className="size-3.5" aria-hidden="true" />
                    ) : step.state === "attention" ? (
                      <AlertTriangle className="size-3.5" aria-hidden="true" />
                    ) : (
                      step.stepNumber
                    )}
                  </span>
                  {index < timelineSteps.length - 1 && (
                    <span
                      className="portal-timeline__connector"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3 className="mt-1 text-sm font-bold text-[var(--navy)]">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--secondary-text)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
