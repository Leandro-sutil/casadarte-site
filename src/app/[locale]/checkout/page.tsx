import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckoutForm } from "@/components/checkout-form";
import { getDict } from "@/lib/dictionaries";
import { isLocale } from "@/lib/i18n";
import { stripeEnabled } from "@/lib/stripe";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(isLocale(locale) ? locale : "pt");
  return { title: dict.checkout.title, robots: { index: false, follow: true } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <CheckoutForm stripeEnabled={stripeEnabled()} />;
}
