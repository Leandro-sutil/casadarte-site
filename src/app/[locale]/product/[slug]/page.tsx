import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { finishesFor, getFinish, getProductBySlug, products } from "@/lib/catalog";
import { getDict } from "@/lib/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { ProductView } from "@/views/product-view";

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!isLocale(locale) || !product) return {};
  const dict = getDict(locale);
  const copy = dict.catalog.products[product.id];
  return pageMetadata({
    locale,
    title: `${copy.name} — ${copy.tagline}`,
    description: copy.description,
    ptPath: `/produto/${product.slug}`,
    enPath: `/product/${product.slug}`,
  });
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ acabamento?: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!isLocale(locale) || !product) notFound();
  const sp = await searchParams;
  const valid = sp.acabamento && finishesFor(product).some((f) => f.id === sp.acabamento && getFinish(f.id));
  return <ProductView locale={locale} dict={getDict(locale)} product={product} initialFinishId={valid ? sp.acabamento : undefined} />;
}
