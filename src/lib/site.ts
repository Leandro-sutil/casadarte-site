export { locales, defaultLocale, isLocale, href, legalHref, legalSlugs, resolveLegalDoc, switchLocaleHref } from "./i18n";
export type { Locale, LegalDoc } from "./i18n";

export function siteOrigin(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}
