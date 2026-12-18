import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ProductConfigurator } from "@/components/product-configurator";
import {
  IconCheck,
  IconLightbulb,
  IconLock,
  IconShield,
  IconStar,
  IconTruck,
} from "@/components/icons";
import { Reveal } from "@/components/motion-ui";
import { finishesFor, fromPriceCents, products, type Product } from "@/lib/catalog";
import { fill, type Dict } from "@/lib/dictionaries";
import { siteOrigin } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";

export function ProductView({
  locale,
  dict,
  product,
  initialFinishId,
}: {
  locale: Locale;
  dict: Dict;
  product: Product;
  initialFinishId?: string;
}) {
  const copy = dict.catalog.products[product.id];
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);
  const reviews = dict.home.reviewItems.slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: copy.name,
    description: copy.description,
    sku: product.sku,
    brand: { "@type": "Brand", name: "CasaDarte" },
    image: finishesFor(product)
      .slice(0, 4)
      .map((f) => `${siteOrigin()}${f.image}`),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: (fromPriceCents(product) / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      url: `${siteOrigin()}${href(locale, "product", product.slug)}`,
    },
  };

  return (
    <div className="pb-24 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap pt-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <Link href={href(locale, "home")} className="transition-colors hover:text-gold">
            {dict.product.home}
          </Link>
          <span className="text-line-2">/</span>
          <Link href={href(locale, "shop")} className="transition-colors hover:text-gold">
            {dict.product.shop}
          </Link>
          <span className="text-line-2">/</span>
          <span className="text-cream/80">{copy.name}</span>
        </nav>
      </div>

      <section className="wrap py-8 sm:py-10">
        <ProductConfigurator product={product} locale={locale} dict={dict} initialFinishId={initialFinishId} />
      </section>

      {/* confiança */}
      <section className="border-y border-line bg-ink-2/60">
        <div className="wrap grid gap-6 py-10 md:grid-cols-3">
          {dict.product.trust.map((item, i) => {
            const Icon = [IconLock, IconTruck, IconShield][i] ?? IconCheck;
            return (
              <Reveal key={item.title} delay={i * 0.07} y={14} className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* detalhes */}
      <section className="wrap py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="card p-6 sm:p-7">
            <span className="eyebrow eyebrow-plain">{dict.product.tabs.description}</span>
            <h2 className="mt-3 font-display text-3xl">{dict.product.highlightsTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{copy.description}</p>
            <ul className="mt-5 space-y-2.5">
              {copy.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-cream/85">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="card p-6 sm:p-7">
            <span className="eyebrow eyebrow-plain">{dict.product.tabs.specs}</span>
            <h2 className="mt-3 font-display text-3xl">{copy.name}</h2>
            <dl className="mt-5 divide-y divide-line text-sm">
              {copy.specs.map((s) => (
                <div key={s.label} className="flex items-start justify-between gap-4 py-3 first:pt-0">
                  <dt className="text-muted">{s.label}</dt>
                  <dd className="text-right font-semibold text-cream">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.16} className="card p-6 sm:p-7">
            <span className="eyebrow eyebrow-plain">{dict.product.tabs.install}</span>
            <h2 className="mt-3 font-display text-3xl">
              {locale === "pt" ? "Simples, em 4 passos." : "Simple, in 4 steps."}
            </h2>
            <ol className="mt-5 space-y-4">
              {dict.product.installSteps.map((step) => (
                <li key={step.title}>
                  <p className="flex items-center gap-2 text-sm font-bold text-gold">
                    <IconLightbulb className="h-4 w-4" />
                    {step.title}
                  </p>
                  <p className="mt-1 pl-6 text-[13px] leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* relacionados */}
      <section className="wrap pb-16 sm:pb-20">
        <Reveal className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{dict.product.related}</p>
            <h2 className="mt-3 font-display text-4xl">{dict.product.relatedText}</h2>
          </div>
          <Link href={href(locale, "shop")} className="btn btn-outline btn-sm self-start sm:self-auto">
            {dict.common.viewAll}
          </Link>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {related.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07} className="h-full">
              <ProductCard product={p} locale={locale} dict={dict} learnMoreLabel={dict.common.viewProduct} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* avaliações */}
      <section className="border-t border-line bg-ink-2/60 py-16 sm:py-20">
        <div className="wrap">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">{dict.product.reviewsTitle}</p>
              <h2 className="mt-3 font-display text-4xl">
                {fill(dict.product.reviewsBasedOn, { count: product.reviewCount })}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex text-gold">
                {[0, 1, 2, 3, 4].map((s) => (
                  <IconStar key={s} className="h-4 w-4" />
                ))}
              </span>
              <span className="text-sm font-bold">
                {product.rating.toFixed(1).replace(".", locale === "pt" ? "," : ".")} / 5
              </span>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}>
                <figure className="card flex h-full flex-col p-6">
                  <span className="flex text-gold">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <IconStar key={s} className="h-3.5 w-3.5" />
                    ))}
                  </span>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-cream/85">“{r.text}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold/30 to-copper/30 font-display text-base text-gold">
                      {r.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-bold">
                        {r.name} <span className="font-normal text-muted">· {r.city}</span>
                      </p>
                      <p className="text-xs text-gold/90">{r.product}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
