import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict } from "@/lib/dictionaries";
import { isLocale, legalSlugs, locales, resolveLegalDoc, type LegalDoc } from "@/lib/i18n";
import { LegalView } from "@/views/content-views";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    (Object.keys(legalSlugs) as LegalDoc[]).map((doc) => ({ locale, slug: legalSlugs[doc][locale] })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const doc = resolveLegalDoc(locale, slug);
  if (!doc) return {};
  return { title: getDict(locale).legal[doc].title, robots: { index: false, follow: true } };
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const doc = resolveLegalDoc(locale, slug);
  if (!doc) notFound();
  return <LegalView locale={locale} dict={getDict(locale)} doc={doc} />;
}
