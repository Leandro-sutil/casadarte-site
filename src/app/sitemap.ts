import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { href, legalHref, locales, type LegalDoc } from "@/lib/i18n";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteOrigin();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const staticKeys = ["home", "shop", "simulator", "inspiration", "how", "faq", "shipping", "warranty", "contact"] as const;
  const priority: Record<(typeof staticKeys)[number], number> = {
    home: 1,
    shop: 0.9,
    simulator: 0.9,
    inspiration: 0.7,
    how: 0.6,
    faq: 0.5,
    shipping: 0.5,
    warranty: 0.5,
    contact: 0.5,
  };

  for (const locale of locales) {
    for (const key of staticKeys) {
      const path = href(locale, key);
      entries.push({
        url: `${base}${path === `/${locale}` ? `/${locale}` : path}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: priority[key],
        alternates: {
          languages: {
            pt: `${base}/pt${href("pt", key).replace(/^\/pt/, "")}`,
            en: `${base}/en${href("en", key).replace(/^\/en/, "")}`,
          },
        },
      });
    }
    for (const product of products) {
      entries.push({
        url: `${base}${href(locale, "product", product.slug)}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
    for (const doc of ["terms", "privacy", "cookies", "complaints"] as LegalDoc[]) {
      entries.push({ url: `${base}${legalHref(locale, doc)}`, lastModified: now, priority: 0.2 });
    }
  }
  return entries;
}
