import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/lib/dictionaries";
import { isLocale } from "@/lib/i18n";
import { getOrder } from "@/lib/orders";
import { getStripeSession } from "@/lib/stripe";
import { ThanksView } from "@/views/thanks-view";

export const metadata: Metadata = { title: "Obrigado", robots: { index: false, follow: false } };

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ encomenda?: string; session_id?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const dict = getDict(locale);
  if (sp.encomenda) {
    const order = await getOrder(sp.encomenda);
    if (order) return <ThanksView locale={locale} dict={dict} order={order} />;
  }
  if (sp.session_id) {
    const session = await getStripeSession(sp.session_id);
    if (session) return <ThanksView locale={locale} dict={dict} order={null} session={session} />;
  }
  return <ThanksView locale={locale} dict={dict} order={null} />;
}
