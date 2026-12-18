import { NextResponse } from "next/server";
import { getDict } from "@/lib/dictionaries";
import {
  buildLines,
  computeTotals,
  EU_COUNTRIES,
  panelsInCart,
  sanitizeItems,
  type CustomerInfo,
  type Order,
  type PaymentMethod,
  type ShippingMethod,
} from "@/lib/commerce";
import { isLocale, type Locale } from "@/lib/i18n";
import { demoReference, newOrderId, saveOrder } from "@/lib/orders";
import { createStripeCheckoutSession, stripeEnabled } from "@/lib/stripe";

const paymentMethods: PaymentMethod[] = ["card", "mbway", "multibanco"];
const countries = new Set<string>(["PT", ...EU_COUNTRIES]);

function clean(value: unknown, max = 300): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const localeRaw = clean(body.locale, 5);
  const locale: Locale = isLocale(localeRaw) ? localeRaw : "pt";
  const dict = getDict(locale);
  const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

  const items = sanitizeItems(body.items);
  if (!items) return fail(dict.checkout.errors.invalidItems);
  const lines = buildLines(items);
  if (lines.length === 0 || panelsInCart(lines) > 200) return fail(dict.checkout.errors.invalidItems);

  const rawCustomer = (body.customer ?? {}) as Record<string, unknown>;
  const email = clean(rawCustomer.email, 160);
  const name = clean(rawCustomer.name, 120);
  const phone = clean(rawCustomer.phone, 40);
  const country = clean(rawCustomer.country, 2).toUpperCase();

  if (name.length < 2) return fail(dict.checkout.errors.fields);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(dict.checkout.errors.email);
  if (phone.replace(/\D/g, "").length < 7) return fail(dict.checkout.errors.phone);
  if (!countries.has(country)) return fail(dict.checkout.errors.fields);

  const methodRaw = clean(body.method, 12) as ShippingMethod;
  const method: ShippingMethod = methodRaw === "pickup" && country === "PT" ? "pickup" : "standard";

  const paymentRaw = clean(body.paymentMethod, 12) as PaymentMethod;
  const paymentMethod: PaymentMethod = paymentMethods.includes(paymentRaw) ? paymentRaw : "card";

  const customer: CustomerInfo = {
    name,
    email,
    phone,
    nif: clean(rawCustomer.nif, 20) || undefined,
    address: clean(rawCustomer.address, 240),
    city: clean(rawCustomer.city, 100),
    postal: clean(rawCustomer.postal, 20),
    country,
    notes: clean(rawCustomer.notes, 600) || undefined,
  };
  if (method === "standard" && (customer.address.length < 4 || customer.city.length < 2 || customer.postal.length < 4)) {
    return fail(dict.checkout.errors.fields);
  }

  const couponCode = clean(body.couponCode, 24) || null;
  const totals = computeTotals(lines, { couponCode, country, method });

  const order: Order = {
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    locale,
    status: "paid_demo",
    payment: { method: paymentMethod, reference: "", demo: true },
    customer,
    shipping: { method: totals.shippingMethod, zone: totals.shippingZone },
    lines: lines.map((line) => ({
      productId: line.productId,
      finishId: line.finishId,
      qty: line.qty,
      productName: dict.catalog.products[line.productId].name,
      finishName: line.finish.name[locale],
      unitCents: line.unitCents,
      lineCents: line.lineCents,
      image: line.finish.thumb,
    })),
    totals: {
      subtotalCents: totals.subtotalCents,
      discountCents: totals.discountCents,
      shippingCents: totals.shippingCents,
      totalCents: totals.totalCents,
      vatIncludedCents: totals.vatIncludedCents,
      couponCode: totals.couponCode,
    },
  };

  // Checkout real com Stripe (quando configurado) para pagamento por cartão.
  if (paymentMethod === "card" && stripeEnabled()) {
    order.status = "pending";
    order.payment = { method: "card", reference: "stripe", demo: false };
    await saveOrder(order);
    const url = await createStripeCheckoutSession(order);
    if (!url) return fail(dict.checkout.errors.generic, 502);
    return NextResponse.json({ redirectUrl: url });
  }

  // Checkout de demonstração: confirma de imediato, sem cobrança real.
  order.status = "paid_demo";
  order.payment = { method: paymentMethod, reference: demoReference(paymentMethod), demo: true };
  await saveOrder(order);
  const thankSlug = locale === "pt" ? "obrigado" : "thank-you";
  return NextResponse.json({ orderId: order.id, redirectUrl: `/${locale}/${thankSlug}?encomenda=${order.id}` });
}
