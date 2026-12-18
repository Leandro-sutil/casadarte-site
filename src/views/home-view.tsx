import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";
import { FinishStudio } from "@/components/home/finish-studio";
import { Hero } from "@/components/home/hero";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconReturn,
  IconSample,
  IconShield,
  IconSparkle,
  IconStar,
  IconTruck,
} from "@/components/icons";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/motion-ui";
import { RoomScene, textureStyle } from "@/components/wall-scene";
import { getFinish, products, scenes, type Pattern } from "@/lib/catalog";
import type { Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";

const trustIcons = [IconSample, IconTruck, IconShield, IconReturn];

const collectionCards: {
  key: "tv" | "ripado" | "plano" | "roger";
  finishId: string;
  pattern: Pattern;
  query: string;
  span: string;
  height: string;
  furniture: "sofa" | "bed" | "none";
}[] = [
  { key: "tv", finishId: "nero-marquina", pattern: "tv", query: "tv", span: "lg:col-span-7", height: "h-[380px] sm:h-[460px]", furniture: "none" },
  { key: "ripado", finishId: "amber-oak", pattern: "ripado", query: "ripado", span: "lg:col-span-5", height: "h-[380px] sm:h-[460px]", furniture: "sofa" },
  { key: "plano", finishId: "raw-travertine", pattern: "plano", query: "plano", span: "lg:col-span-5", height: "h-[380px] sm:h-[460px]", furniture: "sofa" },
  { key: "roger", finishId: "roger-nf99", pattern: "plano", query: "roger", span: "lg:col-span-7", height: "h-[380px] sm:h-[460px]", furniture: "bed" },
];

const featuredIds = [
  "amber-oak",
  "nero-marquina",
  "raw-travertine",
  "brushed-gold",
  "cement-grey",
  "corten",
  "white-marble",
  "roger-nf99",
  "line-oak",
  "grigio-marquina",
];

function productSlugForFinish(collection: string, family: string) {
  if (collection === "roger") return "roger-120x300";
  return family === "madeira" ? "painel-ripado" : "painel-plano";
}

export function HomeView({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = dict.home;
  const featured = featuredIds.map((id) => getFinish(id)!).filter(Boolean);
  const inspoScenes = scenes.slice(0, 3);

  return (
    <>
      <Hero locale={locale} dict={dict} />

      {/* faixa de confiança */}
      <section className="border-b border-line bg-ink-2/70">
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
          {dict.trust.map((item, i) => {
            const Icon = trustIcons[i] ?? IconCheck;
            return (
              <Reveal key={item.title} delay={i * 0.07} y={16} className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-cream">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* coleção */}
      <section className="wrap py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{t.collections.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.04] sm:text-5xl lg:text-[3.4rem]">{t.collections.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md lg:text-right">
            <p className="text-sm leading-relaxed text-muted sm:text-base">{t.collections.text}</p>
            <Link href={href(locale, "shop")} className="btn btn-outline btn-sm mt-5">
              {t.collections.cta}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {collectionCards.map((card, i) => {
            const finish = getFinish(card.finishId)!;
            const copy = dict.catalog.products[
              card.key === "tv" ? "painel-tv" : card.key === "ripado" ? "painel-ripado" : card.key === "plano" ? "painel-plano" : "roger-120x300"
            ];
            const cat = t.categories[card.key];
            return (
              <Reveal key={card.key} delay={i * 0.08} className={card.span}>
                <Link
                  href={`${href(locale, "shop")}?estilo=${card.query}`}
                  className={`group relative block ${card.height} overflow-hidden rounded-[1.75rem] border border-line transition-colors duration-500 hover:border-gold/40`}
                >
                  <RoomScene
                    finish={finish}
                    pattern={card.pattern}
                    furniture={card.furniture}
                    className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-ink/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream backdrop-blur">
                    {copy.badge}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-3xl text-cream sm:text-[2.1rem]">{copy.name}</h3>
                      <p className="mt-2 max-w-sm text-sm text-cream/70">{cat.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold">
                        {cat.cta}
                        <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                    <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-white/20 bg-ink/40 text-cream backdrop-blur transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:grid">
                      <IconArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* estúdio de acabamentos */}
      <section className="border-y border-line bg-[linear-gradient(180deg,#0d0b09_0%,#0a0907_100%)] py-20 sm:py-28">
        <div className="wrap">
          <FinishStudio locale={locale} dict={dict} />
        </div>
      </section>

      {/* acabamentos em destaque */}
      <section className="wrap py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{t.featured.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.04] sm:text-5xl">{t.featured.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md lg:text-right">
            <p className="text-sm leading-relaxed text-muted sm:text-base">{t.featured.text}</p>
            <Link href={href(locale, "shop")} className="btn btn-outline btn-sm mt-5">
              {t.featured.cta}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid auto-rows-[190px] grid-cols-2 gap-4 sm:auto-rows-[220px] sm:grid-cols-3 lg:grid-cols-5">
          {featured.map((f, i) => {
            const slug = productSlugForFinish(f.collection, f.family);
            const big = i === 0;
            return (
              <Reveal
                key={f.id}
                delay={(i % 5) * 0.06}
                className={big ? "col-span-2 row-span-2" : i === 7 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <Link
                  href={`${href(locale, "product", slug)}?acabamento=${f.id}`}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl border border-line transition-colors duration-500 hover:border-gold/50"
                >
                  <span
                    className="absolute inset-0 transition-transform duration-[1.1s] ease-out group-hover:scale-110"
                    style={textureStyle(f)}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-white/5 transition-opacity duration-500 group-hover:from-black/70" />
                  <span className="absolute right-3 top-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-gold text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <IconArrowUpRight className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">{dict.catalog.families[f.family]}</p>
                    <p className={`mt-1 font-display ${big ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"} text-cream`}>
                      {f.name[locale]}
                    </p>
                    {big && (
                      <p className="mt-2 hidden max-w-xs text-sm text-cream/70 sm:block">{t.featured.text}</p>
                    )}
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* como funciona + números */}
      <section className="relative overflow-hidden border-y border-line bg-ink-2/80 py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(210,171,115,0.10),transparent)]" />
        <div className="wrap relative">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">{t.how.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">{t.how.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted">{t.how.text}</p>
              <Link href={href(locale, "how")} className="btn btn-gold mt-7 group">
                {t.how.cta}
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {dict.how.steps.map((step) => (
                <StaggerItem key={step.n} className="card p-6">
                  <span className="font-display text-4xl text-gold/80">{step.n}</span>
                  <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {t.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} y={14} className="bg-ink-2 px-6 py-7 text-center sm:py-8">
                <p className="font-display text-4xl text-gold sm:text-5xl">
                  <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} locale={locale} />
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* inspiração */}
      <section className="wrap py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{t.inspo.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.04] sm:text-5xl">{t.inspo.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md lg:text-right">
            <p className="text-sm leading-relaxed text-muted sm:text-base">{t.inspo.text}</p>
            <Link href={href(locale, "inspiration")} className="btn btn-outline btn-sm mt-5">
              {t.inspo.cta}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {inspoScenes.map((scene, i) => {
            const finish = getFinish(scene.finishId)!;
            const copy = dict.inspiration.scenes[scene.id];
            return (
              <Reveal key={scene.id} delay={i * 0.1} className={i === 1 ? "md:translate-y-8" : ""}>
                <Link
                  href={`${href(locale, "simulator")}?estilo=${scene.pattern}&acabamento=${scene.finishId}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-line transition-colors duration-500 group-hover:border-gold/40">
                    <RoomScene
                      finish={finish}
                      pattern={scene.pattern}
                      furniture={i === 2 ? "bed" : "sofa"}
                      className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
                    <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-ink/50 text-cream backdrop-blur transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                      <IconSparkle className="h-4 w-4" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">{finish.name[locale]}</p>
                      <h3 className="mt-1 font-display text-2xl text-cream">{copy.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-cream/70">{copy.desc}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* avaliações */}
      <section className="border-y border-line bg-ink-2/60 py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">{t.reviews.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl leading-[1.04] sm:text-5xl">{t.reviews.title}</h2>
            </Reveal>
            <Reveal delay={0.1} className="max-w-md lg:text-right">
              <p className="text-sm leading-relaxed text-muted sm:text-base">{t.reviews.text}</p>
              <div className="mt-4 flex items-center gap-3 lg:justify-end">
                <span className="flex text-gold">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <IconStar key={s} className="h-4 w-4" />
                  ))}
                </span>
                <span className="text-sm font-bold text-cream">4,9 / 5</span>
                <span className="text-xs text-muted">· 320+ avaliações</span>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.reviewItems.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 0.08}>
                <figure className="card flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex text-gold">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <IconStar key={s} className="h-3.5 w-3.5" />
                      ))}
                    </span>
                    <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success">
                      <IconCheck className="mr-1 inline h-3 w-3" />
                      {locale === "pt" ? "Compra verificada" : "Verified purchase"}
                    </span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-cream/85">“{r.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold/30 to-copper/30 font-display text-base text-gold">
                      {r.name.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-cream">
                        {r.name} <span className="font-normal text-muted">· {r.city}</span>
                      </p>
                      <p className="truncate text-xs text-gold/90">{r.product}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">{t.faq.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">{t.faq.title}</h2>
            <Link href={href(locale, "faq")} className="btn btn-outline mt-7">
              {t.faq.cta}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={dict.faq.items.slice(0, 5)} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* CTA final */}
      <section className="wrap pb-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-[linear-gradient(120deg,#16120e_0%,#0d0b09_60%,#120e0b_100%)] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(210,171,115,0.25),transparent)]" />
            {/* mini composição de painéis */}
            <div className="pointer-events-none absolute bottom-0 right-6 hidden h-[88%] w-[38%] items-end justify-end gap-3 lg:flex" aria-hidden>
              {[getFinish("raw-travertine")!, getFinish("amber-oak")!, getFinish("nero-marquina")!].map((f, i) => (
                <div
                  key={f.id}
                  className={`relative overflow-hidden rounded-t-lg border border-white/10 shadow-2xl ${
                    i === 1 ? "h-[94%] w-[44%]" : "h-[78%] w-[34%] opacity-90"
                  }`}
                >
                  <span className="absolute inset-0" style={textureStyle(f)} />
                  <span className="absolute inset-0 mix-blend-overlay" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,.55) 0 3px, transparent 3px 14px)" }} />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/10" />
                </div>
              ))}
            </div>

            <div className="relative max-w-xl">
              <p className="eyebrow">{t.cta.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl leading-[1.04] sm:text-5xl">{t.cta.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{t.cta.text}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={`${href(locale, "contact")}?assunto=amostra`} className="btn btn-gold group">
                  <IconSample className="h-4 w-4" />
                  {t.cta.button}
                </Link>
                <Link href={href(locale, "simulator")} className="btn btn-outline">
                  {t.cta.secondary}
                  <IconArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
                {products.slice(0, 3).map((p) => (
                  <span key={p.id} className="flex items-center gap-1.5">
                    <IconCheck className="h-3.5 w-3.5 text-gold" />
                    {dict.catalog.products[p.id].short}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
