import Link from "next/link";
import { ShopGrid } from "@/components/shop-grid";
import { IconArrowRight, IconCheck, IconSample, IconShield, IconSparkle, IconTruck } from "@/components/icons";
import { Reveal } from "@/components/motion-ui";
import type { Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";

export function ShopView({
  locale,
  dict,
  initialEstilo,
  initialFamilia,
}: {
  locale: Locale;
  dict: Dict;
  initialEstilo?: "todos" | "ripado" | "plano" | "tv" | "roger";
  initialFamilia?: "todas" | "madeira" | "pedra" | "metal" | "cimento" | "cor" | "roger";
}) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_85%_0%,rgba(210,171,115,0.13),transparent_60%)]" />
        <div className="wrap relative py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow">{dict.catalog.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] sm:text-6xl">{dict.catalog.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{dict.catalog.text}</p>
          </Reveal>
          <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-xs text-muted sm:text-sm">
            <span className="flex items-center gap-2">
              <IconSparkle className="h-4 w-4 text-gold" /> 30 {dict.common.finishes.toLowerCase()}
            </span>
            <span className="flex items-center gap-2">
              <IconSample className="h-4 w-4 text-gold" /> {dict.trust[0].title}
            </span>
            <span className="flex items-center gap-2">
              <IconTruck className="h-4 w-4 text-gold" /> {dict.trust[1].title}
            </span>
            <span className="flex items-center gap-2">
              <IconShield className="h-4 w-4 text-gold" /> {dict.trust[2].title}
            </span>
          </Reveal>
        </div>
      </section>

      <section className="wrap py-10 sm:py-14">
        <ShopGrid
          locale={locale}
          dict={dict}
          initialEstilo={initialEstilo}
          initialFamilia={initialFamilia}
        />
      </section>

      <section className="wrap pb-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card flex h-full flex-col justify-between gap-6 p-7 sm:p-8">
              <div>
                <p className="eyebrow">{dict.simulator.eyebrow}</p>
                <h2 className="mt-3 font-display text-3xl">{dict.simulator.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{dict.simulator.text}</p>
              </div>
              <Link href={href(locale, "simulator")} className="btn btn-gold self-start">
                {dict.common.trySimulator}
                <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card flex h-full flex-col justify-between gap-6 p-7 sm:p-8">
              <div>
                <p className="eyebrow">{dict.home.cta.eyebrow}</p>
                <h2 className="mt-3 font-display text-3xl">{dict.product.sampleCta}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {locale === "pt"
                    ? "Escolha até 5 acabamentos e receba amostras reais em casa, sem custos, em 2 a 3 dias úteis."
                    : "Choose up to 5 finishes and receive real samples at home, free of charge, in 2 to 3 working days."}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {dict.trust[0].text && (
                    <li className="flex items-center gap-2">
                      <IconCheck className="h-4 w-4 text-gold" /> {dict.trust[0].text}
                    </li>
                  )}
                  <li className="flex items-center gap-2">
                    <IconCheck className="h-4 w-4 text-gold" /> {dict.trust[3].text}
                  </li>
                </ul>
              </div>
              <Link href={`${href(locale, "contact")}?assunto=amostra`} className="btn btn-outline self-start">
                {dict.common.freeSample}
                <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
