import Link from "next/link";
import { finishesFor, fromPriceCents, type Finish, type Product } from "@/lib/catalog";
import type { Dict } from "@/lib/dictionaries";
import { formatEUR } from "@/lib/commerce";
import { href, type Locale } from "@/lib/i18n";
import { IconArrowRight, IconStar } from "./icons";
import { RoomScene } from "./wall-scene";

export function ProductCard({
  product,
  locale,
  dict,
  learnMoreLabel,
  finish,
}: {
  product: Product;
  locale: Locale;
  dict: Dict;
  learnMoreLabel?: string;
  finish?: Finish;
}) {
  const copy = dict.catalog.products[product.id];
  const pool = finishesFor(product);
  const shown = finish ?? pool[0];
  const isRoger = product.finishCollection === "roger";
  const from = fromPriceCents(product);
  const dots = [pool[0], pool[Math.floor(pool.length / 5)], pool[Math.floor(pool.length / 2)], pool[pool.length - 2]];

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
      <Link
        href={href(locale, "product", product.slug)}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={copy.name}
      >
        <RoomScene
          finish={shown}
          pattern={product.pattern}
          furniture={product.pattern === "tv" ? "none" : "sofa"}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-gold/40 bg-ink/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold backdrop-blur">
          {copy.badge}
        </span>
        <span className="absolute bottom-4 right-4 translate-y-2 rounded-full bg-cream px-4 py-2 text-xs font-bold text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {learnMoreLabel ?? dict.common.viewProduct}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-[1.6rem] leading-tight text-cream">
              <Link href={href(locale, "product", product.slug)} className="transition-colors hover:text-gold">
                {copy.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-muted">{copy.tagline}</p>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-full border border-line px-2.5 py-1 text-xs font-semibold text-cream">
            <IconStar className="h-3.5 w-3.5 text-gold" />
            {product.rating.toFixed(1).replace(".", locale === "pt" ? "," : ".")}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span>
            {product.widthCm} × {product.heightCm} cm
          </span>
          <span>{product.areaM2.toFixed(2).replace(".", locale === "pt" ? "," : ".")} m²</span>
          <span>
            {pool.length} {dict.common.finishes.toLowerCase()}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-1.5" aria-hidden>
          {dots.map((f, i) => (
            <span
              key={`${f.id}-${i}`}
              className="h-5 w-5 rounded-full border border-white/15 shadow-inner"
              style={{ backgroundColor: f.hex }}
            />
          ))}
          <span className="ml-1 text-[11px] text-muted">
            {isRoger ? dict.catalog.families.roger : `+${pool.length - dots.length}`}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted">{dict.common.from}</p>
            <p className="font-display text-2xl text-gold">
              {formatEUR(from, locale)}
              <span className="ml-1 font-sans text-xs font-medium text-muted">{dict.common.perPanel}</span>
            </p>
          </div>
          <Link
            href={href(locale, "product", product.slug)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-cream transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
            aria-label={`${dict.common.viewProduct}: ${copy.name}`}
          >
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
