import {
  getFinish,
  getProduct,
  panelPriceCents,
  pricePerM2Cents,
  type Finish,
  type Product,
  type ProductId,
} from "./catalog";
import type { Locale } from "./i18n";

export interface CartItem {
  productId: ProductId;
  finishId: string;
  qty: number;
}

export interface CartLine extends CartItem {
  product: Product;
  finish: Finish;
  unitCents: number;
  unitPerM2Cents: number;
  lineCents: number;
}

export const VAT_RATE = 0.23;
export const FREE_SHIPPING_PT_CENTS = 34900;
export const FREE_SHIPPING_EU_CENTS = 69900;
export const SHIPPING_PT_CENTS = 2990;
export const SHIPPING_EU_CENTS = 5990;
export const COUPONS: Record<string, { percent: number; minSubtotalCents: number }> = {
  CASA10: { percent: 10, minSubtotalCents: 10000 },
};

export const EU_COUNTRIES = ["ES", "FR", "DE", "NL", "BE", "IT", "IE", "LU", "AT"] as const;
export type CountryCode = "PT" | (typeof EU_COUNTRIES)[number];
export type ShippingZone = "pt" | "eu";
export type ShippingMethod = "standard" | "pickup";
export type PaymentMethod = "card" | "mbway" | "multibanco";

export function zoneForCountry(country: string): ShippingZone {
  return country === "PT" ? "pt" : "eu";
}

export function pricePerUnit(productId: ProductId, finishId: string): { product: Product; finish: Finish; unitCents: number; unitPerM2Cents: number } | null {
  const product = getProduct(productId);
  const finish = getFinish(finishId);
  if (!product || !finish || finish.collection !== product.finishCollection) return null;
  return {
    product,
    finish,
    unitCents: panelPriceCents(product, finish),
    unitPerM2Cents: pricePerM2Cents(product, finish),
  };
}

export function buildLines(items: CartItem[]): CartLine[] {
  const lines: CartLine[] = [];
  for (const item of items) {
    const qty = Math.floor(Number(item.qty));
    if (!Number.isFinite(qty) || qty < 1 || qty > 200) continue;
    const priced = pricePerUnit(item.productId, item.finishId);
    if (!priced) continue;
    lines.push({
      ...item,
      qty,
      ...priced,
      lineCents: priced.unitCents * qty,
    });
  }
  return lines;
}

/** Valida e normaliza itens recebidos de clientes (API). */
export function sanitizeItems(raw: unknown): CartItem[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 40) return null;
  const merged = new Map<string, CartItem>();
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") return null;
    const { productId, finishId, qty } = entry as Record<string, unknown>;
    if (typeof productId !== "string" || typeof finishId !== "string") return null;
    const n = Math.floor(Number(qty));
    if (!Number.isFinite(n) || n < 1 || n > 200) return null;
    const priced = pricePerUnit(productId as ProductId, finishId);
    if (!priced) return null;
    const key = `${productId}:${finishId}`;
    const existing = merged.get(key);
    if (existing) existing.qty = Math.min(200, existing.qty + n);
    else merged.set(key, { productId: productId as ProductId, finishId, qty: n });
  }
  return [...merged.values()];
}

export interface Totals {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  vatIncludedCents: number;
  couponCode: string | null;
  couponValid: boolean;
  shippingZone: ShippingZone;
  shippingMethod: ShippingMethod;
  freeShipping: boolean;
  freeShippingThresholdCents: number;
  amountToFreeShippingCents: number;
}

export function couponStatus(code: string, subtotalCents: number): { valid: boolean; percent: number; normalized: string } {
  const normalized = code.trim().toUpperCase();
  const coupon = COUPONS[normalized];
  if (!coupon || subtotalCents < coupon.minSubtotalCents) return { valid: false, percent: 0, normalized };
  return { valid: true, percent: coupon.percent, normalized };
}

export function computeTotals(
  lines: CartLine[],
  options: { couponCode?: string | null; country?: string; method?: ShippingMethod } = {},
): Totals {
  const country = options.country ?? "PT";
  const zone = zoneForCountry(country);
  const method: ShippingMethod = options.method === "pickup" && zone === "pt" ? "pickup" : "standard";
  const subtotalCents = lines.reduce((sum, l) => sum + l.lineCents, 0);
  const couponCode = options.couponCode ? options.couponCode.trim().toUpperCase() : null;
  const coupon = couponCode ? couponStatus(couponCode, subtotalCents) : { valid: false, percent: 0, normalized: "" };
  const discountCents = coupon.valid ? Math.round((subtotalCents * coupon.percent) / 100) : 0;
  const threshold = zone === "pt" ? FREE_SHIPPING_PT_CENTS : FREE_SHIPPING_EU_CENTS;
  const afterDiscount = subtotalCents - discountCents;
  let shippingCents = 0;
  let freeShipping = false;
  if (method === "pickup") {
    shippingCents = 0;
    freeShipping = true;
  } else if (subtotalCents >= threshold) {
    shippingCents = 0;
    freeShipping = true;
  } else {
    shippingCents = zone === "pt" ? SHIPPING_PT_CENTS : SHIPPING_EU_CENTS;
  }
  const totalCents = afterDiscount + shippingCents;
  return {
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents,
    vatIncludedCents: Math.round((totalCents * VAT_RATE) / (1 + VAT_RATE)),
    couponCode: coupon.valid ? coupon.normalized : couponCode ? couponCode : null,
    couponValid: coupon.valid,
    shippingZone: zone,
    shippingMethod: method,
    freeShipping,
    freeShippingThresholdCents: threshold,
    amountToFreeShippingCents: Math.max(0, threshold - subtotalCents),
  };
}

const currencyLocale: Record<Locale, string> = { pt: "pt-PT", en: "en-IE" };

export function formatEUR(cents: number, locale: Locale): string {
  return new Intl.NumberFormat(currencyLocale[locale], {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function formatNumber(value: number, locale: Locale, digits = 0): string {
  return new Intl.NumberFormat(currencyLocale[locale], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatM2(value: number, locale: Locale): string {
  return `${formatNumber(value, locale, value % 1 === 0 ? 0 : 2)} m²`;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  nif?: string;
  address: string;
  city: string;
  postal: string;
  country: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  locale: Locale;
  status: "paid_demo" | "paid" | "pending";
  payment: { method: PaymentMethod; reference: string; demo: boolean };
  customer: CustomerInfo;
  shipping: { method: ShippingMethod; zone: ShippingZone };
  lines: {
    productId: ProductId;
    finishId: string;
    qty: number;
    productName: string;
    finishName: string;
    unitCents: number;
    lineCents: number;
    image: string;
  }[];
  totals: Pick<Totals, "subtotalCents" | "discountCents" | "shippingCents" | "totalCents" | "vatIncludedCents" | "couponCode">;
}

export function panelsInCart(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

export function cartAreaM2(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.product.areaM2 * l.qty, 0);
}
