import type { Metadata } from "next";
import type { Locale } from "./i18n";

export function pageMetadata({
  locale,
  title,
  description,
  ptPath,
  enPath,
  noIndex = false,
}: {
  locale: Locale;
  title: string;
  description?: string;
  ptPath: string;
  enPath: string;
  noIndex?: boolean;
}): Metadata {
  const currentPath = locale === "pt" ? ptPath : enPath;
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${currentPath}`,
      languages: {
        pt: `/pt${ptPath}`,
        en: `/en${enPath}`,
        "x-default": `/pt${ptPath}`,
      },
    },
    openGraph: {
      title: `${title} · CasaDarte`,
      description,
      url: `/${locale}${currentPath}`,
      locale: locale === "pt" ? "pt_PT" : "en_GB",
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
