import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { isBackendApiEnabled } from "@/lib/api/rust-backend-client";
import { getQuoteByReference } from "@/server/db/repositories/quote-repository";
import { createMoney, formatMoney, CurrencyCode } from "@/lib/money/currency";
import { photoUrl } from "@/features/home/home-images";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuoteActions } from "@/features/quotes/components/quote-actions";
import { PageIntro } from "@/components/ui/page-intro";
import {
  Mountain,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  User,
  FileText,
  Clock,
  Lock,
} from "lucide-react";

interface QuotePageProps {
  params: Promise<{
    locale: string;
    reference: string;
  }>;
  searchParams: Promise<{
    token?: string;
  }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: QuotePageProps): Promise<Metadata> {
  const { locale, reference } = await params;
  const { token } = await searchParams;
  if (!isValidLocale(locale)) return {};

  const quote = await getQuoteByReference(reference, token);
  if (!quote) {
    return {
      title: "Quote Not Found | Shalom Treks",
    };
  }

  return {
    title: `Quotation ${quote.reference} - ${quote.tripTitle} | Shalom Treks`,
    description: `Official locked quotation snapshot for ${quote.tripTitle} for ${quote.customer.name}.`,
  };
}

export default async function QuotePage({ params, searchParams }: QuotePageProps) {
  const { locale: rawLocale, reference } = await params;
  const { token } = await searchParams;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const messages = getMessages(locale);
  const quote = await getQuoteByReference(reference, token);

  if (!quote) {
    notFound();
  }

  const isHe = locale === "he";
  const now = new Date();
  const isExpired = quote.status === "EXPIRED" || now > quote.validUntil;
  const currency = quote.currency as CurrencyCode;

  const validUntilFormatted = new Intl.DateTimeFormat(
    isHe ? "he-IL" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  ).format(quote.validUntil);

  const createdAtFormatted = new Intl.DateTimeFormat(isHe ? "he-IL" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(quote.createdAt);

  return (
    <div className="min-h-screen bg-[var(--paper)] pb-16 print:bg-white print:pb-0">
      <div className="print:hidden">
        <PageIntro
          compact
          eyebrow={messages.quoteSubtitle}
          title={`${messages.quoteDetailsTitle} — ${quote.reference}`}
          description={`${quote.tripTitle} • ${quote.travelersCount} ${isHe ? "מטיילים" : "travelers"} • ${quote.durationDays} ${messages.days}`}
          backgroundImage={photoUrl("everestFlags", 1600)}
          breadcrumbs={[
            { label: messages.navHome, href: `/${locale}` },
            { label: messages.navPortal, href: `/${locale}/portal` },
            { label: quote.reference },
          ]}
          metaChips={[
            {
              label: `${messages.quoteVersion} ${quote.version}`,
              icon: <FileText className="size-3.5" aria-hidden="true" />,
            },
            {
              label: `${messages.quoteValidUntil}: ${validUntilFormatted}`,
              icon: <Clock className="size-3.5" aria-hidden="true" />,
            },
          ]}
        />
      </div>

      <div className="relative z-10 mx-auto -mt-6 max-w-5xl px-4 sm:px-6 lg:px-8 print:mt-0">
        {/* Printable Formal Document Container */}
        <div className="sd-card relative overflow-hidden p-6 sm:p-10 print:border-none print:p-0 print:shadow-none">
          {/* Header Banner */}
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-8 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-[var(--navy-900)] to-[var(--blue-600)] shadow-md">
                  <Mountain className="size-6 text-[var(--glacier-400)]" />
                </div>
                <div>
                  <h1 className="sd-h3 text-[var(--navy-900)]">
                    {messages.brand}
                  </h1>
                  <p className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--ink-500)]">
                    <span>
                      {isHe
                        ? "קטמנדו, נפאל • רישיון מפעיל DoT / TAAN / NTB"
                        : "Kathmandu, Nepal • DoT / TAAN / NTB Licence"}
                    </span>
                    <span className="sd-placeholder">[to supply]</span>
                  </p>
                </div>
              </div>
              <h2 className="pt-2 text-xl font-bold tracking-tight text-[var(--ink-900)] sm:text-2xl">
                {messages.quoteDetailsTitle}
              </h2>
              <p className="text-xs text-[var(--ink-500)]">
                {messages.quoteSubtitle}
              </p>
            </div>

            {/* Reference & Status */}
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <div className="flex items-center gap-2">
                <span className="sd-mono text-sm font-semibold text-[var(--ink-500)]">
                  {messages.quoteReference}:
                </span>
                <bdi
                  dir="ltr"
                  className="sd-mono text-lg font-bold text-[var(--blue-600)]"
                >
                  {quote.reference}
                </bdi>
                <Badge variant="outline" className="text-xs">
                  {messages.quoteVersion} {quote.version}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {quote.status === "ACCEPTED" ? (
                  <Badge variant="ok">
                    <CheckCircle2 className="size-3.5 ltr:mr-1 rtl:ml-1" />
                    {messages.quoteStatusAccepted}
                  </Badge>
                ) : quote.status === "REJECTED" ? (
                  <Badge variant="destructive">
                    <AlertTriangle className="size-3.5 ltr:mr-1 rtl:ml-1" />
                    {isHe ? "נדחתה" : "Declined"}
                  </Badge>
                ) : quote.status === "SUPERSEDED" ? (
                  <Badge variant="secondary">
                    {isHe ? "הוחלפה בגרסה חדשה" : "Superseded"}
                  </Badge>
                ) : quote.status === "CHANGES_REQUESTED" ? (
                  <Badge variant="pend">
                    {isHe ? "התבקשו שינויים" : "Changes Requested"}
                  </Badge>
                ) : isExpired ? (
                  <Badge variant="destructive">
                    <AlertTriangle className="size-3.5 ltr:mr-1 rtl:ml-1" />
                    {messages.quoteStatusExpired}
                  </Badge>
                ) : (
                  <Badge variant="navy">
                    <ShieldCheck className="size-3.5 ltr:mr-1 rtl:ml-1 text-[var(--glacier-400)]" />
                    {messages.quoteStatusIssued}
                  </Badge>
                )}
              </div>

              <div className="text-xs text-[var(--ink-500)]">
                <span>{messages.quoteValidUntil}: </span>
                <strong
                  className={isExpired ? "text-[var(--err-fg)]" : "text-[var(--ink-900)]"}
                >
                  <bdi dir="ltr">{validUntilFormatted}</bdi>
                </strong>
                <span className="mx-2">•</span>
                <span>
                  {isHe ? "הונפקה:" : "Issued:"}{" "}
                  <bdi dir="ltr">{createdAtFormatted}</bdi>
                </span>
              </div>
            </div>
          </div>

          {/* Customer & Route Details Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Customer Details */}
            <Card className="border-border/60 shadow-xs">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground/75 flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
                  <User className="size-4 text-[var(--mountain-blue)]" />
                  {messages.quoteCustomerDetails}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-foreground/60">
                    {messages.quoteTravelerName}:
                  </span>
                  <span className="text-foreground font-semibold">
                    {quote.customer.name}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground/60">
                    {messages.quoteEmail}:
                  </span>
                  <span
                    dir="ltr"
                    className="text-foreground/90 font-mono text-xs"
                  >
                    {quote.customer.email}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground/60">
                    {messages.quotePhone}:
                  </span>
                  <span
                    dir="ltr"
                    className="text-foreground/90 font-mono text-xs"
                  >
                    {quote.customer.phone}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground/60">
                    {messages.quoteCountry}:
                  </span>
                  <span className="text-foreground/90">
                    {quote.customer.country || (isHe ? "ישראל" : "Israel")}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Route Summary */}
            <Card className="border-border/60 shadow-xs">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground/75 flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
                  <Mountain className="size-4 text-[var(--mountain-blue)]" />
                  {messages.quoteRouteSummary}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-foreground/60">
                    {messages.quoteTrekName}:
                  </span>
                  <span className="text-foreground font-bold">
                    {quote.tripTitle}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground/60">
                    {messages.quoteDuration}:
                  </span>
                  <span className="text-foreground font-semibold">
                    {quote.durationDays} {messages.days}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground/60">
                    {messages.quotePartySize}:
                  </span>
                  <span className="text-foreground font-semibold">
                    {quote.travelersCount}{" "}
                    {isHe
                      ? quote.travelersCount > 1
                        ? "מטיילים"
                        : "מטייל"
                      : quote.travelersCount > 1
                        ? "Trekkers"
                        : "Trekker"}
                  </span>
                </div>
                {quote.trip?.destination && (
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/60">
                      {isHe ? "אזור:" : "Region:"}
                    </span>
                    <span className="text-foreground/90">
                      {isHe
                        ? quote.trip.destination.nameHe
                        : quote.trip.destination.nameEn}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Summit Dawn Honest Price Receipt Breakdown */}
          <div className="mt-8 space-y-4">
            <div className="sd-receipt">
              <div className="sd-receipt__head">
                <div className="flex items-center gap-2">
                  <FileText className="size-4 text-[var(--glacier-400)]" />
                  <h3 className="text-base font-bold text-white">
                    {messages.quoteItemizedBreakdown}
                  </h3>
                </div>
                <span className="sd-badge sd-badge--verified">
                  <Lock className="size-3" />
                  <bdi dir="ltr">{currency}</bdi> ·{" "}
                  {isHe ? "נעול ל-14 יום" : "Locked 14d"}
                </span>
              </div>

              <div className="sd-receipt__body">
                <div className="overflow-x-auto">
                  <table className="w-full text-start text-sm">
                    <thead className="border-b border-[var(--line)] text-xs font-semibold tracking-wider uppercase text-[var(--ink-500)]">
                      <tr>
                        <th scope="col" className="py-3 pe-4 text-start">
                          {messages.quoteItemDescription}
                        </th>
                        <th scope="col" className="px-3 py-3 text-center">
                          {isHe ? "סוג" : "Type"}
                        </th>
                        <th scope="col" className="px-3 py-3 text-center">
                          {messages.quoteItemQty}
                        </th>
                        <th scope="col" className="px-3 py-3 text-end">
                          {messages.quoteItemUnitPrice}
                        </th>
                        <th scope="col" className="py-3 ps-4 text-end">
                          {messages.quoteItemTotal}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)]">
                      {quote.lineItems.map((item) => (
                        <tr key={item.id}>
                          <td className="py-3.5 pe-4 font-medium text-[var(--navy-900)]">
                            {item.label}
                          </td>
                          <td className="px-3 py-3.5 text-center">
                            <span className="sd-mono rounded-md bg-[var(--snow)] px-2 py-0.5 text-[11px] text-[var(--ink-500)]">
                              {item.type}
                            </span>
                          </td>
                          <td className="sd-mono px-3 py-3.5 text-center text-[var(--ink-700)]">
                            {item.quantity}
                          </td>
                          <td className="sd-mono px-3 py-3.5 text-end text-[var(--ink-700)]">
                            <bdi dir="ltr">
                              {formatMoney(
                                createMoney(item.unitPriceCents, currency),
                                locale,
                              )}
                            </bdi>
                          </td>
                          <td className="sd-mono py-3.5 ps-4 text-end font-semibold text-[var(--blue-600)]">
                            <bdi dir="ltr">
                              {formatMoney(
                                createMoney(item.totalPriceCents, currency),
                                locale,
                              )}
                            </bdi>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-sm">
                  <div className="flex justify-between text-[var(--ink-500)]">
                    <span>{messages.basePrice}:</span>
                    <bdi dir="ltr" className="sd-mono font-semibold text-[var(--navy-900)]">
                      {formatMoney(
                        createMoney(quote.baseSubtotalCents, currency),
                        locale,
                      )}
                    </bdi>
                  </div>

                  {quote.addonsSubtotalCents > 0 && (
                    <div className="flex justify-between text-[var(--ink-500)]">
                      <span>{messages.addonsPrice}:</span>
                      <bdi dir="ltr" className="sd-mono font-semibold text-[var(--navy-900)]">
                        {formatMoney(
                          createMoney(quote.addonsSubtotalCents, currency),
                          locale,
                        )}
                      </bdi>
                    </div>
                  )}

                  {quote.discountAmountCents > 0 && (
                    <div className="flex justify-between font-medium text-[var(--blue-600)]">
                      <span>
                        {messages.quoteGroupDiscount} ({quote.discountPercent}%):
                      </span>
                      <bdi dir="ltr" className="sd-mono">
                        -
                        {formatMoney(
                          createMoney(quote.discountAmountCents, currency),
                          locale,
                        )}
                      </bdi>
                    </div>
                  )}

                  {quote.customAdjustmentCents !== 0 && (
                    <div className="flex justify-between font-medium text-[var(--navy-700)]">
                      <span>{messages.quoteCustomAdjustment}:</span>
                      <bdi dir="ltr" className="sd-mono">
                        {quote.customAdjustmentCents > 0 ? "+" : ""}
                        {formatMoney(
                          createMoney(quote.customAdjustmentCents, currency),
                          locale,
                        )}
                      </bdi>
                    </div>
                  )}
                </div>
              </div>

              <div className="sd-receipt__total">
                <div>
                  <span className="block text-base font-bold text-[var(--navy-900)]">
                    {messages.quoteTotalPayable}
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--ink-500)]">
                    {messages.quotePerPersonRate}:{" "}
                    <bdi dir="ltr" className="sd-mono font-semibold">
                      {formatMoney(
                        createMoney(quote.perPersonCents, currency),
                        locale,
                      )}
                    </bdi>{" "}
                    {isHe ? "לאדם" : "/ pax"}
                  </span>
                </div>
                <bdi dir="ltr" className="sd-mono">
                  {formatMoney(createMoney(quote.netTotalCents, currency), locale)}
                </bdi>
              </div>
              <div className="sd-receipt__edge" />
            </div>
          </div>

          {/* Terms & Notes + Honesty Disclosures */}
          <div className="mt-8 space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--snow)] p-6">
            <h4 className="text-sm font-bold tracking-wide uppercase text-[var(--navy-900)]">
              {messages.quoteTermsTitle}
            </h4>
            <p className="text-xs leading-relaxed text-[var(--ink-700)]">
              {quote.terms ||
                (isHe
                  ? "תמחור נעול ומובטח בדולר ארה״ב (USD) למשך 14 יום. מקדמה של 20% מאשרת הנפקת אישורי הטרק ושריון המדריך."
                  : "Guaranteed locked USD pricing valid for 14 days. 20% deposit confirms mountain permit issuance and guide allocation.")}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--ink-500)]">
              <span>
                {isHe
                  ? "מדיניות המרת מטבע (ILS/NPR) ותנאי ביטול סופיים:"
                  : "FX display rate & full cancellation terms:"}
              </span>
              <span className="sd-placeholder">[Terms to confirm]</span>
            </div>
            {quote.notes && (
              <div className="border-border/50 border-t pt-3">
                <span className="text-foreground/60 block text-xs font-semibold">
                  {isHe ? "הערות להצעה:" : "Custom Request Notes:"}
                </span>
                <p className="text-foreground/75 mt-1 text-xs">{quote.notes}</p>
              </div>
            )}
            {quote.changeRequestNote && (
              <div className="border-border/50 border-t pt-3">
                <span className="text-foreground/60 block text-xs font-semibold">
                  {isHe ? "בקשת שינויים מהמטייל:" : "Customer Change Request:"}
                </span>
                <p className="text-foreground/80 mt-1 text-xs">
                  {quote.changeRequestNote}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="border-border/70 mt-8 border-t pt-6">
            <QuoteActions
              reference={quote.reference}
              initialStatus={quote.status}
              isExpired={isExpired}
              locale={locale}
              tripTitle={quote.tripTitle}
              customerName={quote.customer.name}
              quoteToken={token}
              hasPdfEndpoint={isBackendApiEnabled()}
              messages={{
                quoteAcceptBtn: messages.quoteAcceptBtn,
                quoteAccepting: messages.quoteAccepting,
                quoteAcceptedBadge: messages.quoteAcceptedBadge,
                quotePrintBtn: messages.quotePrintBtn,
                quoteWhatsAppBtn: messages.quoteWhatsAppBtn,
                quoteWhatsAppMessage: messages.quoteWhatsAppMessage,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
