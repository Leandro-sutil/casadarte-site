import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/lib/dictionaries";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { ShopView } from "@/views/shop-view";

type SP = Promise<{ estilo?: string; familia?: string }>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDict(locale);
  return pageMetadata({ locale, title: dict.catalog.title, description: dict.catalog.text, ptPath: "/loja", enPath: "/shop" });
}

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: SP }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const estilos = ["todos", "ripado", "plano", "tv", "roger"] as const;
  const familias = ["todas", "madeira", "pedra", "metal", "cimento", "cor", "roger"] as const;
  const initialEstilo = estilos.includes(sp.estilo as (typeof estilos)[number]) ? (sp.estilo as (typeof estilos)[number]) : undefined;
  const initialFamilia = familias.includes(sp.familia as (typeof familias)[number]) ? (sp.familia as (typeof familias)[number]) : undefined;
  return <ShopView locale={locale} dict={getDict(locale)} initialEstilo={initialEstilo} initialFamilia={initialFamilia} />;
}
