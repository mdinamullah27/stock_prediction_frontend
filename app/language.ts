"use server";

import { cookies } from "next/headers";
import { isLocale, localeCookie, type Locale } from "@/lib/locale";

export async function changeLanguage(locale: Locale) {
  if (!isLocale(locale)) return;

  (await cookies()).set(localeCookie, locale, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
