import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getDict } from "@/lib/dictionaries";
import { isLocale, locales, siteOrigin } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "pt";
  const dict = getDict(locale);
  const base = siteOrigin();
  return {
    metadataBase: new URL(base),
    title: {
      default: dict.meta.title,
      template: "%s · CasaDarte",
    },
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { pt: "/pt", en: "/en", "x-default": "/pt" },
    },
    openGraph: {
      type: "website",
      siteName: "CasaDarte",
      title: dict.meta.title,
      description: dict.meta.description,
      locale: locale === "pt" ? "pt_PT" : "en_GB",
      url: `/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDict(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CasaDarte",
    url: siteOrigin(),
    description: dict.meta.description,
    email: dict.contact.infoEmail,
    telephone: dict.contact.infoPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua das Oficinas 42",
      postalCode: "4000-123",
      addressLocality: "Porto",
      addressCountry: "PT",
    },
  };

  return (
    <html lang={locale} className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-cream antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ink"
        >
          {locale === "pt" ? "Saltar para o conteúdo" : "Skip to content"}
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <CartProvider>
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
