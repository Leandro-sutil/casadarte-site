"use client";

import Link from "next/link";
import { getDict } from "@/lib/dictionaries";
import { href } from "@/lib/i18n";
import { useLocaleFromPath } from "@/lib/use-locale";

export function NotFoundContent() {
  const locale = useLocaleFromPath();
  const dict = getDict(locale);
  return (
    <section className="wrap flex flex-col items-center py-24 text-center sm:py-32">
      <p className="font-display text-[7rem] leading-none text-gold/25 sm:text-[10rem]">404</p>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl">
        {locale === "pt" ? "Esta parede não existe." : "This wall does not exist."}
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        {locale === "pt"
          ? "A página que procura pode ter sido movida ou nunca existiu. Volte ao início ou explore a coleção."
          : "The page you are looking for may have moved or never existed. Head back home or explore the collection."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={href(locale, "home")} className="btn btn-gold">
          {dict.common.backToHome}
        </Link>
        <Link href={href(locale, "shop")} className="btn btn-outline">
          {dict.nav.shop}
        </Link>
      </div>
    </section>
  );
}
