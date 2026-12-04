import { en, type Dictionary } from "./en";

// Add `si` here when the Sinhala version is ready.
const dictionaries = { en } satisfies Record<string, Dictionary>;

export type Locale = keyof typeof dictionaries;
export const defaultLocale: Locale = "en";

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
