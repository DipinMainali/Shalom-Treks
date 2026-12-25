import en from "../../../messages/en.json";
import he from "../../../messages/he.json";
import type { Locale } from "./config";

const dictionaries = { en, he };

export function getMessages(locale: Locale) {
  return dictionaries[locale];
}
