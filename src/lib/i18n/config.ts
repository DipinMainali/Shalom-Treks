export const locales = ["en", "he"] as const;

export type Locale = (typeof locales)[number];
export type TextDirection = "ltr" | "rtl";

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export const isValidLocale = isLocale;

export function localeDirection(locale: Locale): TextDirection {
  return locale === "he" ? "rtl" : "ltr";
}
