import { cache } from "react";
import { cookies } from "next/headers";
import { bangla } from "./bangla";
import { localeCookie, translator, type Locale } from "./locale";

export const getLocale = cache(async (): Promise<Locale> => {
  return (await cookies()).get(localeCookie)?.value === "bn" ? "bn" : "en";
});

export async function getTranslations() {
  return translator(await getLocale(), bangla);
}
