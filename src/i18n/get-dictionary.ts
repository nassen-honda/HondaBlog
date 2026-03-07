import type { Locale } from "./config";
import type { Dictionary } from "./types";
import zh from "./messages/zh";
import en from "./messages/en";

const dictionaries: Record<Locale, Dictionary> = {
  zh,
  en,
};

export type { Dictionary };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.zh;
}
