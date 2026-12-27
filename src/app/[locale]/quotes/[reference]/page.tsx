import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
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
} from "lucide-react";

interface QuotePageProps {
  params: Promise<{
    locale: string;
    reference: string;
  }>;
}

export async function generateMetadata({
  params,
}: QuotePageProps): Promise<Metadata> {
  const { locale, reference } = await params;
  if (!isValidLocale(locale)) return {};

  const quote = await getQuoteByReference(reference);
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

export default async function QuotePage({ params }: QuotePageProps) {
  const { locale: rawLocale, reference } = await params;

  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const messages = getMessages(locale);
  const quote = await getQuoteByReference(reference);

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
    <div className="transaction-page min-h-screen pb-16 print:bg-white print:pb-0">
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
        <div className="surface-card relative overflow-hidden p-6 sm:p-10 print:border-none print:p-0 print:shadow-none">
          {/* Header Banner */}
          <div className="border-border/70 flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-[var(--navy)] to-[var(--mountain-blue)] shadow-md">
                  <Mountain className="size-6 text-[var(--glacier-highlight)]" />
                </div>
                <div>
                  <h1 className="editorial-heading text-2xl font-semibold tracking-tight text-[var(--navy)]">
                    {messages.brand}
                  </h1>
                  <p className="text-foreground/60 text-xs font-medium">
                    {isHe
                      ? "קטמנדו, נפאל • סוכנות מורשית TAAN & NTB #7842"
                      : "Kathmandu, Nepal • TAAN & NTB Licensed Operator #7842"}
                  </p>
                </div>
              </div>
              <h2 className="text-foreground pt-2 text-xl font-bold tracking-tight sm:text-2xl">
                {messages.quoteDetailsTitle}
              </h2>
              <p className="text-foreground/70 text-xs">
                {messages.quoteSubtitle}
              </p>
            </div>

            {/* Reference & Status */}
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <div className="flex items-center gap-2">
                <span className="text-foreground/70 font-mono text-sm font-semibold">
                  {messages.quoteReference}:
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-lg font-black text-[var(--mountain-blue)]"
                >
                  {quote.reference}
                </span>
                <Badge variant="outline" className="text-xs">
                  {messages.quoteVersion} {quote.version}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {quote.status === "ACCEPTED" ? (
                  <Badge className="border-[var(--status-confirmed-border)] bg-[var(--navy)] text-[var(--glacier-highlight)]">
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
                  <Badge variant="accent">
                    {isHe ? "התבקשו שינויים" : "Changes Requested"}
                  </Badge>
                ) : isExpired ? (
                  <Badge variant="destructive">
                    <AlertTriangle className="size-3.5 ltr:mr-1 rtl:ml-1" />
                    {messages.quoteStatusExpired}
                  </Badge>
                ) : (
                  <Badge className="border-[var(--mountain-blue)]/30 bg-[var(--mountain-blue)] text-white">
                    <ShieldCheck className="size-3.5 ltr:mr-1 rtl:ml-1" />
                    {messages.quoteStatusIssued}
                  </Badge>
                )}
              </div>

              <div className="text-foreground/60 text-xs">
                <span>{messages.quoteValidUntil}: </span>
                <strong
                  className={isExpired ? "text-rose-700" : "text-foreground"}
                >
                  {validUntilFormatted}
                </strong>
                <span className="mx-2">•</span>
                <span>{isHe ? "הונפקה:" : "Issued:"} {createdAtFormatted}</span>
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

          {/* Itemized Price Breakdown Table */}
          <div className="mt-8 space-y-4">
            <h3 className="text-foreground flex items-center gap-2 text-lg font-bold">
              <FileText className="size-5 text-[var(--mountain-blue)]" />
              {messages.quoteItemizedBreakdown}
            </h3>

            <div className="border-border/70 overflow-x-auto rounded-2xl border">
              <table className="w-full text-left text-sm rtl:text-right">
                <thead className="border-border/70 bg-muted/50 text-foreground/75 border-b text-xs font-semibold tracking-wider uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3.5">
                      {messages.quoteItemDescription}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center">
                      {isHe ? "סוג" : "Type"}
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center">
                      {messages.quoteItemQty}
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 text-right rtl:text-left"
                    >
                      {messages.quoteItemUnitPrice}
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 text-right rtl:text-left"
                    >
                      {messages.quoteItemTotal}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-border/60 divide-y">
                  {quote.lineItems.map((item) => (
                    <tr key={item.id} className="hover:bg-muted/20">
                      <td className="text-foreground px-5 py-3.5 font-medium">
                        {item.label}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <span className="bg-muted text-foreground/70 rounded-md px-2 py-0.5 font-mono text-[11px]">
                          {item.type}
                        </span>
                      </td>
                      <td className="text-foreground/80 px-4 py-3.5 text-center font-mono">
                        {item.quantity}
                      </td>
                      <td className="text-foreground/80 px-5 py-3.5 text-right font-mono rtl:text-left">
                        {formatMoney(
                          createMoney(item.unitPriceCents, currency),
                          locale,
                        )}
                      </td>
                      <td className="text-foreground px-5 py-3.5 text-right font-mono font-semibold rtl:text-left">
                        {formatMoney(
                          createMoney(item.totalPriceCents, currency),
                          locale,
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Calculations & Totals Card */}
            <div className="flex justify-end pt-2">
              <div className="border-border/70 bg-muted/30 w-full max-w-md space-y-2.5 rounded-2xl border p-5 text-sm">
                <div className="text-foreground/75 flex justify-between">
                  <span>{messages.basePrice}:</span>
                  <span className="font-mono">
                    {formatMoney(
                      createMoney(quote.baseSubtotalCents, currency),
                      locale,
                    )}
                  </span>
                </div>

                {quote.addonsSubtotalCents > 0 && (
                  <div className="text-foreground/75 flex justify-between">
                    <span>{messages.addonsPrice}:</span>
                    <span className="font-mono">
                      {formatMoney(
                        createMoney(quote.addonsSubtotalCents, currency),
                        locale,
                      )}
                    </span>
                  </div>
                )}

                {quote.discountAmountCents > 0 && (
                  <div className="flex justify-between font-medium text-[var(--mountain-blue)]">
                    <span>
                      {messages.quoteGroupDiscount} ({quote.discountPercent}%):
                    </span>
                    <span className="font-mono">
                      -
                      {formatMoney(
                        createMoney(quote.discountAmountCents, currency),
                        locale,
                      )}
                    </span>
                  </div>
                )}

                {quote.customAdjustmentCents !== 0 && (
                  <div className="flex justify-between font-medium text-[var(--deep-ocean)]">
                    <span>{messages.quoteCustomAdjustment}:</span>
                    <span className="font-mono">
                      {quote.customAdjustmentCents > 0 ? "+" : ""}
                      {formatMoney(
                        createMoney(quote.customAdjustmentCents, currency),
                        locale,
                      )}
                    </span>
                  </div>
                )}

                <div className="border-border/70 text-foreground flex justify-between border-t pt-3 text-base font-bold">
                  <span>{messages.quoteTotalPayable}:</span>
                  <span className="font-mono text-xl text-[var(--navy)]">
                    {formatMoney(
                      createMoney(quote.netTotalCents, currency),
                      locale,
                    )}
                  </span>
                </div>

                <div className="text-foreground/65 flex justify-between text-xs">
                  <span>{messages.quotePerPersonRate}:</span>
                  <span className="font-mono font-semibold">
                    {formatMoney(
                      createMoney(quote.perPersonCents, currency),
                      locale,
                    )}{" "}
                    {isHe ? "לאדם" : "/ pax"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Terms & Notes */}
          <div className="border-border/70 bg-muted/20 mt-8 space-y-4 rounded-2xl border p-6">
            <h4 className="text-foreground text-sm font-bold tracking-wide uppercase">
              {messages.quoteTermsTitle}
            </h4>
            <p className="text-foreground/80 text-xs leading-relaxed">
              {quote.terms ||
                (isHe
                  ? "תמחור נעול ומובטח למשך 14 יום. מקדמה של 20% מאשרת הנפקת אישורי הטרק ושריון המדריך."
                  : "Guaranteed locked pricing valid for 14 days. 20% deposit confirms mountain permit issuance and guide allocation.")}
            </p>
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
