import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/lib/dictionaries";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { ContactView } from "@/views/contact-view";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDict(locale);
  return pageMetadata({ locale, title: dict.contact.title, description: dict.contact.text, ptPath: "/contacto", enPath: "/contact" });
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ assunto?: string; acabamento?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  return <ContactView locale={locale} dict={getDict(locale)} subject={sp.assunto} finishId={sp.acabamento} />;
}
