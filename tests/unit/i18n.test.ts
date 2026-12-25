import { describe, expect, it } from "vitest";
import { isLocale, localeDirection, locales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

describe("locale foundation", () => {
  it("supports English and Hebrew with the correct text direction", () => {
    expect(locales).toEqual(["en", "he"]);
    expect(localeDirection("en")).toBe("ltr");
    expect(localeDirection("he")).toBe("rtl");
  });

  it("rejects unsupported locales and provides translated messages", () => {
    expect(isLocale("fr")).toBe(false);
    expect(getMessages("en").brand).toBe("Shalom Treks");
    expect(getMessages("he").switchLanguage).toBe("English");
  });

  it("has matching dictionary keys across English and Hebrew", () => {
    const enKeys = Object.keys(getMessages("en")).sort();
    const heKeys = Object.keys(getMessages("he")).sort();
    expect(enKeys).toEqual(heKeys);
  });
});
