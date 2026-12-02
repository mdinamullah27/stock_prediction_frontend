export type Locale = "en" | "bn";

export const localeCookie = "strokeaware-language";

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "bn";
}

export function translator(locale: Locale, messages: Readonly<Record<string, string>>) {
  return (message: string) =>
    locale === "bn" && Object.hasOwn(messages, message) ? messages[message] : message;
}
