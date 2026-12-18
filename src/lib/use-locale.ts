"use client";

import { usePathname } from "next/navigation";
import { defaultLocale, isLocale, type Locale } from "./i18n";

export function useLocaleFromPath(): Locale {
  const pathname = usePathname() || "/pt";
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  return isLocale(first) ? first : defaultLocale;
}
