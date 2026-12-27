"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Locale } from "@/lib/i18n/config";
import { buildWhatsAppUrl } from "@/lib/config/contact";
import { submitCustomEnquiryAction } from "@/features/enquiries/actions";
import { Button } from "@/components/ui/button";
import {
  Send,
  CheckCircle2,
  MessageCircle,
  Mountain,
  Calendar,
  Users,
  ShieldAlert,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export interface TripBrief {
  slug: string;
  titleEn: string;
  titleHe: string;
}

interface EnquiryFormClientProps {
  locale: Locale;
  trips: TripBrief[];
  initialTripSlug?: string;
  messages: {
    fullName: string;
    emailAddress: string;
    phoneNumber: string;
    enquiryPreferredTrip: string;
    enquiryCustomTrip: string;
    enquiryTravelersCount: string;
    enquiryStartDate: string;
    enquiryFlexibleDates: string;
    enquiryDurationDays: string;
    enquiryMessagePlaceholder: string;
    enquirySubmitBtn: string;
    enquirySubmitting: string;
    enquirySuccessTitle: string;
    enquirySuccessDesc: string;
    enquirySuccessRef: string;
    enquiryBackHome: string;
  };
}

export function EnquiryFormClient({
  locale,
  trips,
  initialTripSlug,
  messages,
}: EnquiryFormClientProps) {
  const isHe = locale === "he";

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedTripSlug, setSelectedTripSlug] = useState<string>(
    initialTripSlug || (trips[0] ? trips[0].slug : "custom"),
  );
  const [customTripTitle, setCustomTripTitle] = useState("");
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [preferredStartDate, setPreferredStartDate] = useState("");
  const [flexibleDates, setFlexibleDates] = useState(true);
  const [customDurationDays, setCustomDurationDays] = useState<number>(12);
  const [message, setMessage] = useState("");

  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    reference: string;
    customerName: string;
    tripTitle: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const tripObj = trips.find((t) => t.slug === selectedTripSlug);
    const resolvedTitle =
      selectedTripSlug === "custom"
        ? customTripTitle.trim() ||
          (isHe ? "מסלול מותאם אישית" : "Custom Himalayan Journey")
        : tripObj
          ? isHe
            ? tripObj.titleHe
            : tripObj.titleEn
          : "Custom Trek";

    startTransition(async () => {
      const res = await submitCustomEnquiryAction(
        {
          customerName,
          customerEmail,
          customerPhone,
          tripSlug:
            selectedTripSlug === "custom" ? undefined : selectedTripSlug,
          tripTitle: resolvedTitle,
          travelersCount,
          preferredStartDate: preferredStartDate || undefined,
          flexibleDates,
          customDurationDays,
          message: message.trim() || undefined,
        },
        locale,
      );

      if (res.success && res.data) {
        setSubmittedResult(res.data);
      } else {
        setFormError(
          res.error || "Submission failed. Please check your inputs.",
        );
      }
    });
  };

  if (submittedResult) {
    const waText = `Shalom Shalom Treks! I just submitted enquiry ${submittedResult.reference} for ${submittedResult.tripTitle} (${submittedResult.customerName}).`;
    const waUrl = buildWhatsAppUrl(waText);

    return (
      <div className="surface-card p-8 sm:p-12">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[var(--navy)] text-[var(--glacier)] shadow-md">
            <CheckCircle2 className="size-9" />
          </div>

          <h2 className="editorial-heading mt-6 text-2xl font-semibold text-[var(--navy)] sm:text-3xl">
            {messages.enquirySuccessTitle}
          </h2>

          <p className="text-foreground/75 mt-3 text-sm leading-relaxed sm:text-base">
            {messages.enquirySuccessDesc}
          </p>

          <div className="border-border/80 bg-[var(--cloud-white)] my-8 rounded-2xl border p-5">
            <span className="text-foreground/60 block text-xs font-semibold tracking-wider uppercase">
              {messages.enquirySuccessRef}
            </span>
            <span
              dir="ltr"
              className="mt-1 inline-block font-mono text-2xl font-black text-[var(--navy)]"
            >
              {submittedResult.reference}
            </span>
            <div className="text-foreground/70 mt-2 text-xs">
              <span>{submittedResult.tripTitle}</span> •{" "}
              <span>{travelersCount} Trekkers</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--navy)] px-6 font-bold text-white shadow-md transition-all hover:bg-[var(--mountain-blue)]"
            >
              <MessageCircle className="me-2 size-5" />
              {isHe ? "חיבור מיידי בוואטסאפ" : "Direct WhatsApp Connect"}
            </a>

            <Link
              href={`/${locale}/trips`}
              className="border-border/80 text-foreground hover:bg-muted inline-flex h-12 items-center justify-center rounded-full border px-6 text-sm font-semibold transition-all"
            >
              {messages.enquiryBackHome}
              <ArrowRight className="ms-2 size-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="surface-card p-6 sm:p-10">
      {formError && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-rose-500/25 bg-rose-500/10 p-4 text-sm text-rose-800">
          <ShieldAlert className="size-5 shrink-0 text-rose-600" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Traveler Contact Info */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="text-foreground mb-1.5 block text-xs font-bold tracking-wider uppercase">
              {messages.fullName} *
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Maya Levi"
              className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-foreground mb-1.5 block text-xs font-bold tracking-wider uppercase">
              {messages.emailAddress} *
            </label>
            <input
              type="email"
              required
              dir="ltr"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="maya@example.com"
              className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-foreground mb-1.5 block text-xs font-bold tracking-wider uppercase">
              {messages.phoneNumber} *
            </label>
            <input
              type="tel"
              required
              dir="ltr"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="+972 50 123 4567"
              className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Route / Trip Selection */}
        <div className="border-border/60 border-t pt-6">
          <label className="text-foreground mb-2 flex items-center gap-2 text-sm font-bold tracking-wide">
            <Mountain className="size-4 text-[var(--mountain-blue)]" />
            {messages.enquiryPreferredTrip}
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => {
              const isSelected = selectedTripSlug === trip.slug;
              return (
                <button
                  type="button"
                  key={trip.slug}
                  onClick={() => setSelectedTripSlug(trip.slug)}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-start transition-all ${
                    isSelected
                      ? "border-[var(--glacier)] bg-[var(--glacier)]/10 ring-1 ring-[var(--glacier)]/40 shadow-xs"
                      : "border-border/70 bg-muted/20 hover:bg-muted/40 hover:border-[var(--mountain-blue)]/40"
                  }`}
                >
                  <span className="text-foreground text-sm font-semibold">
                    {isHe ? trip.titleHe : trip.titleEn}
                  </span>
                  {isSelected && (
                    <Sparkles className="size-4 shrink-0 text-[var(--mountain-blue)]" />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSelectedTripSlug("custom")}
              className={`flex items-center justify-between rounded-2xl border p-4 text-start transition-all ${
                selectedTripSlug === "custom"
                  ? "border-[var(--glacier)] bg-[var(--glacier)]/10 ring-1 ring-[var(--glacier)]/40 shadow-xs"
                  : "border-border/70 bg-muted/20 hover:bg-muted/40 hover:border-[var(--mountain-blue)]/40"
              }`}
            >
              <span className="text-foreground text-sm font-semibold">
                {messages.enquiryCustomTrip}
              </span>
              {selectedTripSlug === "custom" && (
                <Sparkles className="size-4 shrink-0 text-[var(--mountain-blue)]" />
              )}
            </button>
          </div>

          {selectedTripSlug === "custom" && (
            <div className="mt-3">
              <input
                type="text"
                value={customTripTitle}
                onChange={(e) => setCustomTripTitle(e.target.value)}
                placeholder="e.g. Manaslu Circuit with Tsum Valley & Gokyo Lakes Extension"
                className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
              />
            </div>
          )}
        </div>

        {/* Group Size & Duration & Dates */}
        <div className="border-border/60 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-3">
          <div>
            <label className="text-foreground mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase">
              <Users className="size-3.5 text-[var(--mountain-blue)]" />
              {messages.enquiryTravelersCount}
            </label>
            <input
              type="number"
              min={1}
              max={50}
              required
              value={travelersCount}
              onChange={(e) =>
                setTravelersCount(parseInt(e.target.value, 10) || 1)
              }
              className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="text-foreground mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase">
              <Calendar className="size-3.5 text-[var(--mountain-blue)]" />
              {messages.enquiryStartDate}
            </label>
            <input
              type="date"
              value={preferredStartDate}
              onChange={(e) => setPreferredStartDate(e.target.value)}
              className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
            />
            <label className="text-foreground/75 mt-2 flex cursor-pointer items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={flexibleDates}
                onChange={(e) => setFlexibleDates(e.target.checked)}
                className="border-border size-4 rounded-sm accent-[var(--navy)] focus:ring-[var(--glacier)]"
              />
              <span>{messages.enquiryFlexibleDates}</span>
            </label>
          </div>

          <div>
            <label className="text-foreground mb-1.5 block text-xs font-bold tracking-wider uppercase">
              {messages.enquiryDurationDays}
            </label>
            <input
              type="number"
              min={1}
              max={60}
              value={customDurationDays}
              onChange={(e) =>
                setCustomDurationDays(parseInt(e.target.value, 10) || 12)
              }
              className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Message / Special Needs */}
        <div className="border-border/60 border-t pt-6">
          <label className="text-foreground mb-1.5 block text-xs font-bold tracking-wider uppercase">
            {isHe ? "בקשות והעדפות מיוחדות" : "Special Requests & Preferences"}
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={messages.enquiryMessagePlaceholder}
            className="border-border bg-muted/30 text-foreground w-full rounded-xl border px-3.5 py-3 text-sm focus:border-[var(--mountain-blue)] focus:ring-2 focus:ring-[var(--glacier)]/25 focus:outline-hidden"
          />
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            disabled={isPending}
            className="h-12 w-full rounded-full bg-[var(--navy)] text-sm font-bold text-white shadow-lg transition hover:bg-[var(--mountain-blue)] sm:w-auto sm:px-10"
          >
            <Send className="me-2 size-4 rtl:rotate-180" />
            {isPending ? messages.enquirySubmitting : messages.enquirySubmitBtn}
          </Button>
        </div>
      </form>
    </div>
  );
}
