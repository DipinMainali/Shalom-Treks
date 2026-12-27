"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { createMoney, formatMoney, type CurrencyCode } from "@/lib/money/currency";
import {
  lookupPortalAction,
  verifyPortalOtpAction,
} from "@/features/portal/actions";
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
  Backpack,
  HeartPulse,
  Compass,
  Navigation,
  Share2,
  ClipboardCheck,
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
  const [otpRequired, setOtpRequired] = useState(false);
  const [otpReference, setOtpReference] = useState("");
  const [otpCode, setOtpCode] = useState("");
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
      if (response.success && response.otpRequired) {
        setResult(null);
        setOtpRequired(true);
        setOtpReference(response.reference ?? reference.trim().toUpperCase());
        setOtpCode("");
      } else if (response.success && response.data) {
        setOtpRequired(false);
        setOtpCode("");
        setResult(response.data);
      } else {
        setResult(null);
        setOtpRequired(false);
        setError(response.error ?? null);
      }
    });
  };

  const handleVerifyOtp = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const response = await verifyPortalOtpAction(
        otpReference,
        otpCode,
        locale,
      );
      if (response.success && response.data) {
        setOtpRequired(false);
        setOtpCode("");
        setResult(response.data);
      } else {
        setError(
          response.error ??
            (isHe
              ? "קוד האימות שגוי או שפג תוקפו."
              : "Invalid or expired verification code."),
        );
      }
    });
  };

  const currency = (result?.currency || "USD") as CurrencyCode;

  const paidPercent = useMemo(() => {
    if (!result || result.totalAmountCents <= 0) return 0;
    const paid = result.paidAmountCents ?? 0;
    return Math.min(100, Math.max(0, Math.round((paid / result.totalAmountCents) * 100)));
  }, [result]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Lookup Form Card */}
        <div className="sd-card p-6 sm:p-8 lg:col-span-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <Badge variant="ok">
              <ShieldCheck className="size-3.5 text-[var(--blue-600)]" />
              <span>{messages.portalProposedBadge}</span>
            </Badge>
          </div>

          {otpRequired ? (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="sd-card--tint rounded-xl border border-[var(--glacier-200)] p-4 text-xs leading-relaxed text-[var(--navy-900)]">
                <strong className="block">
                  {isHe
                    ? "נשלח קוד אימות חד-פעמי"
                    : "One-time verification code sent"}
                </strong>
                <span className="mt-1 block text-[var(--ink-700)]">
                  {isHe
                    ? `אם קיימת רשומה עבור ${otpReference}, הזינו את הקוד בן 6 הספרות שנשלח לכתובת הדוא״ל.`
                    : `If a matching record exists for ${otpReference}, enter the 6-digit code sent to your email.`}
                </span>
              </div>

              <div>
                <label
                  htmlFor="portal-otp-code"
                  className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[var(--navy-900)]"
                >
                  {isHe ? "קוד אימות (6 ספרות)" : "6-Digit Verification Code"}
                </label>
                <input
                  id="portal-otp-code"
                  type="text"
                  inputMode="numeric"
                  pattern="\d{6}"
                  maxLength={6}
                  required
                  autoComplete="one-time-code"
                  dir="ltr"
                  value={otpCode}
                  onChange={(e) =>
                    setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="123456"
                  className="sd-mono w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-4 py-3 text-center text-lg tracking-[0.35em] text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-[var(--err-bd)] bg-[var(--err-bg)] p-4 text-xs leading-relaxed text-[var(--err-fg)]"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <Button
                  type="submit"
                  variant="ember"
                  disabled={isPending || otpCode.length !== 6}
                  className="h-12 flex-1 rounded-full text-sm font-bold shadow-[var(--sh-ember)]"
                >
                  <ShieldCheck className="size-4 ltr:mr-2 rtl:ml-2" />
                  <span>
                    {isPending
                      ? isHe
                        ? "מאמת..."
                        : "Verifying..."
                      : isHe
                        ? "אמת וצפה ברשומה"
                        : "Verify & Open Record"}
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isPending}
                  onClick={() => {
                    setOtpRequired(false);
                    setOtpCode("");
                    setError(null);
                  }}
                  className="h-12 rounded-full px-5 text-sm font-semibold"
                >
                  {isHe ? "חזרה" : "Back"}
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="portal-reference"
                className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[var(--navy-900)]"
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
                className="sd-mono w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-4 py-3 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
              />
            </div>

            <div>
              <label
                htmlFor="portal-email"
                className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[var(--navy-900)]"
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
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--snow)] px-4 py-3 text-sm text-[var(--ink-900)] focus:border-[var(--blue-600)] focus:outline-hidden"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-[var(--err-bd)] bg-[var(--err-bg)] p-4 text-xs leading-relaxed text-[var(--err-fg)]"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="ember"
              disabled={isPending}
              className="h-12 w-full rounded-full text-sm font-bold shadow-[var(--sh-ember)]"
            >
              <Search className="size-4 ltr:mr-2 rtl:ml-2" />
              <span>
                {isPending
                  ? messages.portalSubmitting
                  : messages.portalSubmitBtn}
              </span>
            </Button>
          </form>
          )}

          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-500)]">
            <Lock className="mt-0.5 size-3.5 shrink-0 text-[var(--blue-600)]" />
            <span>{messages.portalPrivacyNote}</span>
          </p>
        </div>

        {/* Verified Summary Result Panel */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="sd-card sd-card--dark p-6 sm:p-8 shadow-[var(--sh-3)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
                <div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[var(--glacier-400)]">
                    {messages.portalSummaryEyebrow}
                  </span>
                  <h2 className="sd-h2 mt-1 text-white">
                    {isHe ? result.tripTitleHe : result.tripTitleEn}
                  </h2>
                </div>
                <Badge className="border-[var(--glacier-400)]/40 bg-[var(--glacier-500)]/20 text-[var(--glacier-200)]">
                  {result.kind === "BOOKING"
                    ? messages.portalTypeBooking
                    : messages.portalTypeQuote}
                </Badge>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] uppercase text-white/65">
                    {messages.portalRefLabel}
                  </span>
                  <bdi
                    dir="ltr"
                    className="sd-mono inline-block text-lg font-bold text-[var(--glacier-400)]"
                  >
                    {result.reference}
                  </bdi>
                </div>
                <Badge
                  variant="outline"
                  className="border-white/25 bg-white/10 text-white"
                >
                  {result.status}
                </Badge>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-white/12 bg-white/6 p-4 text-xs">
                <div className="flex items-center gap-2 text-white/90">
                  <Users className="size-4 text-[var(--glacier-400)]" />
                  <div>
                    <span className="block text-white/65">
                      {messages.portalTravelers}
                    </span>
                    <bdi dir="ltr" className="sd-mono font-bold text-white">
                      {result.travelersCount}
                    </bdi>
                  </div>
                </div>

                {result.durationDays !== null && (
                  <div className="flex items-center gap-2 text-white/90">
                    <Clock className="size-4 text-[var(--glacier-400)]" />
                    <div>
                      <span className="block text-white/65">
                        {messages.portalDuration}
                      </span>
                      <strong className="sd-mono text-white">
                        <bdi dir="ltr">{result.durationDays}</bdi> {messages.days}
                      </strong>
                    </div>
                  </div>
                )}

                {result.departureDate && (
                  <div className="flex items-center gap-2 text-white/90">
                    <CalendarDays className="size-4 text-[var(--glacier-400)]" />
                    <div>
                      <span className="block text-white/65">
                        {messages.portalDepartureDate}
                      </span>
                      <bdi dir="ltr" className="sd-mono font-semibold text-white">
                        {dateFormatter.format(new Date(result.departureDate))}
                      </bdi>
                    </div>
                  </div>
                )}

                {result.validUntil && (
                  <div className="flex items-center gap-2 text-white/90">
                    <FileText className="size-4 text-[var(--glacier-400)]" />
                    <div>
                      <span className="block text-white/65">
                        {messages.portalValidUntil}
                      </span>
                      <bdi dir="ltr" className="sd-mono font-semibold text-white">
                        {dateFormatter.format(new Date(result.validUntil))}
                      </bdi>
                    </div>
                  </div>
                )}
              </div>

              {/* Financial Summary */}
              <div className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between text-white/90">
                  <span>{messages.portalTotalLocked}</span>
                  <bdi dir="ltr" className="sd-mono text-lg font-bold text-[var(--glacier-400)]">
                    {formatMoney(
                      createMoney(result.totalAmountCents, currency),
                      locale,
                    )}
                  </bdi>
                </div>

                {result.depositAmountCents !== null && (
                  <div className="flex items-center justify-between text-xs text-white/75">
                    <span>{messages.portalDepositRequired}</span>
                    <bdi dir="ltr" className="sd-mono font-semibold text-white">
                      {formatMoney(
                        createMoney(result.depositAmountCents, currency),
                        locale,
                      )}
                    </bdi>
                  </div>
                )}

                {result.paidAmountCents !== null && (
                  <div className="flex items-center justify-between text-xs text-white/75">
                    <span>{messages.portalPaidAmount}</span>
                    <bdi dir="ltr" className="sd-mono font-semibold text-[var(--glacier-400)]">
                      {formatMoney(
                        createMoney(result.paidAmountCents, currency),
                        locale,
                      )}
                    </bdi>
                  </div>
                )}

                {result.balanceDueCents !== null && (
                  <div className="flex items-center justify-between text-xs text-white/75">
                    <span>{messages.portalBalanceDue}</span>
                    <bdi dir="ltr" className="sd-mono font-semibold text-white">
                      {formatMoney(
                        createMoney(result.balanceDueCents, currency),
                        locale,
                      )}
                    </bdi>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <Link
                  href={result.localizedTargetPath}
                  className="sd-btn sd-btn--ember sd-btn--lg sd-btn--block"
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
            <div className="sd-card flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="sd-eyebrow">{messages.portalSummaryEyebrow}</span>
                <h2 className="sd-h2 mt-3 text-[var(--navy-900)]">
                  {isHe
                    ? "מה ניתן לבדוק כאן?"
                    : "What you can view in the portal"}
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--ink-700)]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier-500)]" />
                    <span>
                      {isHe
                        ? "סטטוס עדכני של הצעת מחיר (ST-...) ותאריך תוקף נעול בדולר ארה״ב."
                        : "Live status of issued quotations (ST-...) and locked USD validity dates."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier-500)]" />
                    <span>
                      {isHe
                        ? "מצב הזמנה פעילה (BK-...), סכום מקדמה, תשלומים שבוצעו ויתרה."
                        : "Active booking status (BK-...), permit deposit, recorded payments, and remaining balance."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glacier-500)]" />
                    <span>
                      {isHe
                        ? "גישה ישירה לדף ההצעה המלא או להמשך תשלום מאובטח."
                        : "Direct access to your full printable quotation or booking payment page."}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4 text-xs text-[var(--ink-500)]">
                <strong className="mb-1 block text-[var(--navy-900)]">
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
          className="sd-card p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="sd-eyebrow">{messages.portalSummaryEyebrow}</span>
              <h2 className="sd-h3 mt-1.5 text-[var(--navy-900)]">
                {copy.timelineTitle}
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-500)] sm:text-sm">
                {copy.timelineSubtitle}
              </p>
            </div>
            <bdi
              dir="ltr"
              className="sd-mono rounded-full bg-[var(--glacier-100)] px-3 py-1 text-xs font-bold text-[var(--blue-600)]"
            >
              {result.reference}
            </bdi>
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

                <h3 className="mt-1 text-sm font-bold text-[var(--navy-900)]">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-500)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* B5 / M-B5 / R-B5 Post-Lookup Summit Dawn Dashboard */}
      {result && (
        <div className="space-y-6">
          {/* Payment Split + Documents Checklist */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {result.kind === "BOOKING" && (
              <section className="sd-card p-6 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[var(--navy-900)]">
                    {copy.dashboard.paymentSplitTitle}
                  </h3>
                  <span className="sd-badge sd-badge--ok">
                    <bdi dir="ltr" className="sd-mono">
                      {paidPercent}%
                    </bdi>
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[var(--blue-600)]">
                      {copy.dashboard.paymentPaidLabel}:{" "}
                      <bdi dir="ltr" className="sd-mono">
                        {formatMoney(
                          createMoney(result.paidAmountCents ?? 0, currency),
                          locale,
                        )}
                      </bdi>
                    </span>
                    <span className="text-[var(--ink-500)]">
                      {copy.dashboard.paymentBalanceLabel}:{" "}
                      <bdi dir="ltr" className="sd-mono">
                        {formatMoney(
                          createMoney(result.balanceDueCents ?? 0, currency),
                          locale,
                        )}
                      </bdi>
                    </span>
                  </div>
                  <div className="sd-progress">
                    <span style={{ width: `${paidPercent}%` }} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-[var(--ink-500)]">
                  {copy.dashboard.paymentUsdNote}
                </p>
              </section>
            )}

            <section
              className={`sd-card p-6 ${
                result.kind === "BOOKING" ? "lg:col-span-7" : "lg:col-span-12"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-bold text-[var(--navy-900)]">
                  <ClipboardCheck className="size-4 text-[var(--blue-600)]" />
                  <span>{copy.dashboard.docsTitle}</span>
                </h3>
                <Link
                  href={`/${locale}/rules`}
                  className="text-xs font-bold text-[var(--blue-600)] underline"
                >
                  {isHe ? "כללי הרשאה ונפאל" : "Nepal Permit Rules"}
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-3.5">
                  <strong className="block text-xs font-bold text-[var(--navy-900)]">
                    {copy.dashboard.docsPassportLabel}
                  </strong>
                  <span className="mt-1 block text-[11px] leading-relaxed text-[var(--ink-500)]">
                    {copy.dashboard.docsPassportDesc}
                  </span>
                </div>
                <div className="rounded-xl border border-[var(--warn-bd)] bg-[var(--ember-100)]/70 p-3.5">
                  <strong className="block text-xs font-bold text-[var(--navy-900)]">
                    {copy.dashboard.docsInsuranceLabel}
                  </strong>
                  <span className="mt-1 block text-[11px] leading-relaxed text-[var(--ink-700)]">
                    {copy.dashboard.docsInsuranceDesc}{" "}
                    <span className="sd-placeholder">[Partner to supply]</span>
                  </span>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--snow)] p-3.5">
                  <strong className="block text-xs font-bold text-[var(--navy-900)]">
                    {copy.dashboard.docsPermitsLabel}
                  </strong>
                  <span className="mt-1 block text-[11px] leading-relaxed text-[var(--ink-500)]">
                    {copy.dashboard.docsPermitsDesc}
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* Readiness & Prep Tools */}
          <section className="sd-card p-6">
            <div className="mb-4">
              <h3 className="text-base font-bold text-[var(--navy-900)]">
                {copy.dashboard.readinessTitle}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--ink-500)]">
                {copy.dashboard.readinessSubtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Link
                href={`/${locale}/packing-list`}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4 transition hover:border-[var(--navy-900)]"
              >
                <div>
                  <Backpack className="size-5 text-[var(--blue-600)]" />
                  <strong className="mt-2.5 block text-sm text-[var(--navy-900)]">
                    {copy.dashboard.packingCardTitle}
                  </strong>
                  <p className="mt-1 text-xs text-[var(--ink-500)]">
                    {copy.dashboard.packingCardDesc}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--blue-600)]">
                  <span>{copy.dashboard.packingCardCta}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </span>
              </Link>

              <Link
                href={`/${locale}/readiness`}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4 transition hover:border-[var(--navy-900)]"
              >
                <div>
                  <Compass className="size-5 text-[var(--blue-600)]" />
                  <strong className="mt-2.5 block text-sm text-[var(--navy-900)]">
                    {copy.dashboard.readinessCardTitle}
                  </strong>
                  <p className="mt-1 text-xs text-[var(--ink-500)]">
                    {copy.dashboard.readinessCardDesc}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--blue-600)]">
                  <span>{copy.dashboard.readinessCardCta}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </span>
              </Link>

              <Link
                href={`/${locale}/safety`}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-4 transition hover:border-[var(--navy-900)]"
              >
                <div>
                  <HeartPulse className="size-5 text-[var(--ember-500)]" />
                  <strong className="mt-2.5 block text-sm text-[var(--navy-900)]">
                    {copy.dashboard.safetyCardTitle}
                  </strong>
                  <p className="mt-1 text-xs text-[var(--ink-500)]">
                    {copy.dashboard.safetyCardDesc}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--blue-600)]">
                  <span>{copy.dashboard.safetyCardCta}</span>
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </span>
              </Link>
            </div>
          </section>

          {/* Proposed O1 & O2 Preview Cards */}
          <section className="sd-card p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[var(--navy-900)]">
                {copy.dashboard.proposedSectionTitle}
              </h3>
              <span className="sd-proposed-flag">
                {copy.dashboard.proposedBadge}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Link
                href={`/${locale}/tracker`}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#efb9cb] bg-[var(--rhodo-100)]/45 p-4 transition hover:border-[var(--navy-900)]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Navigation className="size-4 text-[var(--blue-600)]" />
                    <strong className="text-sm text-[var(--navy-900)]">
                      {copy.dashboard.trackerTitle}
                    </strong>
                    <span className="sd-proposed-flag">
                      {copy.dashboard.proposedBadge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--ink-700)]">
                    {copy.dashboard.trackerDesc}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[var(--blue-600)]">
                    <span>{copy.dashboard.trackerCta}</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </Link>

              <Link
                href={`/${locale}/family-share`}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#efb9cb] bg-[var(--rhodo-100)]/45 p-4 transition hover:border-[var(--navy-900)]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Share2 className="size-4 text-[var(--blue-600)]" />
                    <strong className="text-sm text-[var(--navy-900)]">
                      {copy.dashboard.familyShareTitle}
                    </strong>
                    <span className="sd-proposed-flag">
                      {copy.dashboard.proposedBadge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--ink-700)]">
                    {copy.dashboard.familyShareDesc}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[var(--blue-600)]">
                    <span>{copy.dashboard.familyShareCta}</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
