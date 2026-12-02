"use client";

import { createContext, useContext, type ReactNode } from "react";
import { bangla } from "@/lib/bangla-client";
import { translator, type Locale } from "@/lib/locale";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function useTranslations() {
  return translator(useLocale(), bangla);
}
