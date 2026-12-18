// Integração Stripe Checkout via API REST (sem SDK). Ativa-se quando STRIPE_SECRET_KEY está definida.
import type { Order } from "./commerce";

const STRIPE_API = "https://api.stripe.com/v1";

export function stripeEnabled(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

function authHeader(): string {
  return `Bearer ${process.env.STRIPE_SECRET_KEY}`;
}

export async function createStripeCheckoutSession(order: Order): Promise<string | null> {
  const successBase = `${siteUrl()}/${order.locale}/${order.locale === "pt" ? "obrigado" : "thank-you"}`;
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("customer_email", order.customer.email);
  params.set("success_url", `${successBase}?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${siteUrl()}/${order.locale}/checkout`);
  params.set("locale", order.locale === "pt" ? "pt" : "en");
  params.set("metadata[orderId]", order.id);

  order.lines.forEach((line, i) => {
    params.set(`line_items[${i}][quantity]`, String(line.qty));
    params.set(`line_items[${i}][price_data][currency]`, "eur");
    params.set(`line_items[${i}][price_data][unit_amount]`, String(line.unitCents));
    params.set(`line_items[${i}][price_data][product_data][name]`, `${line.productName} — ${line.finishName}`);
  });

  if (order.totals.shippingCents > 0) {
    params.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
    params.set("shipping_options[0][shipping_rate_data][display_name]", order.locale === "pt" ? "Envio standard" : "Standard shipping");
    params.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(order.totals.shippingCents));
    params.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "eur");
  }
  if (order.totals.discountCents > 0) {
    params.set("discounts[0][coupon][amount_off]", String(order.totals.discountCents));
    params.set("discounts[0][coupon][currency]", "eur");
    params.set("discounts[0][coupon][duration]", "once");
    params.set("discounts[0][coupon][name]", order.totals.couponCode || "Discount");
  }

  const res = await fetch(`${STRIPE_API}/checkout/sessions`, {
    method: "POST",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });
  if (!res.ok) {
    console.error("Stripe checkout error", res.status, await res.text());
    return null;
  }
  const data = (await res.json()) as { url?: string };
  return data.url ?? null;
}

export interface StripeSessionSummary {
  id: string;
  email: string | null;
  name: string | null;
  amountTotal: number | null;
  currency: string | null;
  paid: boolean;
}

export async function getStripeSession(id: string): Promise<StripeSessionSummary | null> {
  if (!stripeEnabled()) return null;
  const res = await fetch(`${STRIPE_API}/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: authHeader() },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    id: string;
    payment_status?: string;
    amount_total?: number;
    currency?: string;
    customer_details?: { email?: string | null; name?: string | null };
  };
  return {
    id: data.id,
    email: data.customer_details?.email ?? null,
    name: data.customer_details?.name ?? null,
    amountTotal: data.amount_total ?? null,
    currency: data.currency ?? null,
    paid: data.payment_status === "paid",
  };
}
