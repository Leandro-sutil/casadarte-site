import Link from "next/link";
import { BeforeAfter } from "@/components/before-after";
import { IconArrowRight, IconSparkle } from "@/components/icons";
import { Reveal } from "@/components/motion-ui";
import { RoomScene } from "@/components/wall-scene";
import { getFinish, getProduct, scenes } from "@/lib/catalog";
import type { Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";

const furnitureByScene: Record<string, "sofa" | "bed" | "none"> = {
  "sala-amber": "sofa",
  "tv-nero": "none",
  "quarto-travertine": "bed",
  "escritorio-line-oak": "sofa",
  "hall-brushed-gold": "none",
  "jantar-corten": "none",
};

export function InspirationView({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = dict.inspiration;
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-[radial-gradient(75%_70%_at_80%_0%,rgba(210,171,115,0.13),transparent_60%)]" />
        <div className="wrap relative py-14 sm:py-20">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.02] sm:text-6xl">{t.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t.text}</p>
          </Reveal>
        </div>
      </section>

      {/* antes e depois */}
      <section className="wrap py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">{t.beforeAfter.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">{t.beforeAfter.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{t.beforeAfter.text}</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-line px-3 py-1.5 text-muted">
                {getFinish("white")!.name[locale]}
              </span>
              <IconArrowRight className="h-4 w-4 self-center text-gold" />
              <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 font-semibold text-gold">
                {getFinish("amber-oak")!.name[locale]} · {dict.simulator.styles.ripado.name}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <BeforeAfter locale={locale} dict={dict} />
          </Reveal>
        </div>
      </section>

      {/* cenas */}
      <section className="border-t border-line bg-ink-2/50 py-16 sm:py-24">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {scenes.map((scene, i) => {
              const finish = getFinish(scene.finishId)!;
              const product = getProduct(scene.productId)!;
              const copy = t.scenes[scene.id];
              const styleKey = scene.pattern === "tv" ? "tv" : scene.pattern === "ripado" ? "ripado" : "plano";
              return (
                <Reveal key={scene.id} delay={(i % 3) * 0.08}>
                  <article className="card group flex h-full flex-col overflow-hidden transition-colors duration-500 hover:border-gold/40">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <RoomScene
                        finish={finish}
                        pattern={scene.pattern}
                        furniture={furnitureByScene[scene.id] ?? "sofa"}
                        className="absolute inset-0 h-full w-full transition-transform duration-[1.1s] ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cream backdrop-blur">
                        {dict.catalog.families[finish.family]} · {dict.simulator.styles[styleKey as "ripado" | "plano" | "tv"].name}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-display text-2xl">{copy.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{copy.desc}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <Link
                          href={`${href(locale, "simulator")}?estilo=${scene.pattern === "plano" && product.id === "roger-120x300" ? "roger" : styleKey}&acabamento=${finish.id}`}
                          className="btn btn-gold btn-sm"
                        >
                          <IconSparkle className="h-4 w-4" />
                          {t.cta}
                        </Link>
                        <Link href={href(locale, "product", product.slug)} className="btn btn-outline btn-sm">
                          {t.ctaProduct}
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
