import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/lib/dictionaries";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { SimulatorView } from "@/views/simulator-view";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDict(locale);
  return pageMetadata({ locale, title: dict.simulator.title, description: dict.simulator.text, ptPath: "/simulador", enPath: "/simulator" });
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ estilo?: string; acabamento?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  return <SimulatorView locale={locale} dict={getDict(locale)} initialEstilo={sp.estilo} initialFinishId={sp.acabamento} />;
}
