export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

type RouteKey =
  | "home"
  | "shop"
  | "product"
  | "simulator"
  | "inspiration"
  | "how"
  | "shipping"
  | "warranty"
  | "contact"
  | "faq"
  | "cart"
  | "checkout"
  | "thanks"
  | "legal";

const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { pt: "", en: "" },
  shop: { pt: "/loja", en: "/shop" },
  product: { pt: "/produto", en: "/product" },
  simulator: { pt: "/simulador", en: "/simulator" },
  inspiration: { pt: "/inspiracao", en: "/inspiration" },
  how: { pt: "/como-funciona", en: "/how-it-works" },
  shipping: { pt: "/envios-e-devolucoes", en: "/shipping-and-returns" },
  warranty: { pt: "/garantia", en: "/warranty" },
  contact: { pt: "/contacto", en: "/contact" },
  faq: { pt: "/faq", en: "/faq" },
  cart: { pt: "/carrinho", en: "/cart" },
  checkout: { pt: "/checkout", en: "/checkout" },
  thanks: { pt: "/obrigado", en: "/thank-you" },
  legal: { pt: "/legal", en: "/legal" },
};

export function href(locale: Locale, key: RouteKey, slug?: string, hash?: string): string {
  const base = `/${locale}${routes[key][locale]}`;
  const withSlug = slug ? `${base}/${slug}` : base || `/${locale}`;
  return hash ? `${withSlug}#${hash}` : withSlug;
}

export const legalSlugs = {
  terms: { pt: "termos-e-condicoes", en: "terms-and-conditions" },
  privacy: { pt: "politica-de-privacidade", en: "privacy-policy" },
  cookies: { pt: "politica-de-cookies", en: "cookie-policy" },
  complaints: { pt: "livro-de-reclamacoes", en: "complaints-book" },
} as const;

export type LegalDoc = keyof typeof legalSlugs;

export function legalHref(locale: Locale, doc: LegalDoc) {
  return href(locale, "legal", legalSlugs[doc][locale]);
}

export function resolveLegalDoc(locale: Locale, slug: string): LegalDoc | null {
  for (const key of Object.keys(legalSlugs) as LegalDoc[]) {
    if (legalSlugs[key][locale] === slug) return key;
  }
  return null;
}

/** Troca o locale mantendo o caminho equivalente quando o slug é conhecido. */
export function switchLocaleHref(pathname: string, next: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/${next}`;
  const current = parts[0] as Locale;
  const rest = parts.slice(1);
  const map: Record<string, Record<Locale, string>> = {
    loja: { pt: "loja", en: "shop" },
    shop: { pt: "loja", en: "shop" },
    produto: { pt: "produto", en: "product" },
    product: { pt: "produto", en: "product" },
    simulador: { pt: "simulador", en: "simulator" },
    simulator: { pt: "simulador", en: "simulator" },
    inspiracao: { pt: "inspiracao", en: "inspiration" },
    inspiration: { pt: "inspiracao", en: "inspiration" },
    "como-funciona": { pt: "como-funciona", en: "how-it-works" },
    "how-it-works": { pt: "como-funciona", en: "how-it-works" },
    "envios-e-devolucoes": { pt: "envios-e-devolucoes", en: "shipping-and-returns" },
    "shipping-and-returns": { pt: "envios-e-devolucoes", en: "shipping-and-returns" },
    garantia: { pt: "garantia", en: "warranty" },
    warranty: { pt: "garantia", en: "warranty" },
    contacto: { pt: "contacto", en: "contact" },
    contact: { pt: "contacto", en: "contact" },
    carrinho: { pt: "carrinho", en: "cart" },
    cart: { pt: "carrinho", en: "cart" },
    obrigado: { pt: "obrigado", en: "thank-you" },
    "thank-you": { pt: "obrigado", en: "thank-you" },
    legal: { pt: "legal", en: "legal" },
  };
  const mapped = map[rest[0] ?? ""];
  if (mapped) rest[0] = mapped[next];
  if (rest[0] === "legal" && rest[1]) {
    const doc = resolveLegalDoc(current, rest[1]);
    if (doc) rest[1] = legalSlugs[doc][next];
  } else if (rest[0] === "legal" && !rest[1]) {
    // ok
  }
  return `/${next}${rest.length ? "/" + rest.join("/") : ""}`;
}
