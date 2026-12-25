export type CurrencyCode = "USD" | "ILS" | "NPR";

export const AUTHORITATIVE_CURRENCY: CurrencyCode = "USD";

export interface Money {
  amountCents: number; // Stored in integer minor units (e.g. 115000 = $1,150.00)
  currency: CurrencyCode;
}

export function isAuthoritativeCurrency(currency: CurrencyCode): boolean {
  return currency === AUTHORITATIVE_CURRENCY;
}

export function createMoney(
  amountCents: number,
  currency: CurrencyCode = AUTHORITATIVE_CURRENCY,
): Money {
  return {
    amountCents: Math.round(amountCents),
    currency,
  };
}

/**
 * Formats integer minor-unit amounts in their stored currency without
 * fabricating live exchange rates. All authoritative pricing locks in USD
 * unless independent per-currency pricing or a verified FX provider is configured.
 */
export function formatMoney(money: Money, locale: "en" | "he" = "en"): string {
  const majorUnits = money.amountCents / 100;
  const hasFraction = money.amountCents % 100 !== 0;
  const fractionDigits = hasFraction ? 2 : 0;
  const intlLocale = locale === "he" ? "he-IL" : "en-US";

  switch (money.currency) {
    case "USD":
    case "ILS":
    case "NPR":
      return new Intl.NumberFormat(intlLocale, {
        style: "currency",
        currency: money.currency,
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(majorUnits);
    default:
      return `$${majorUnits.toFixed(fractionDigits)}`;
  }
}
