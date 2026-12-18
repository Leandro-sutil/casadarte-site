"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  families,
  finishesFor,
  getFinish,
  panelPriceCents,
  pricePerM2Cents,
  type Product,
} from "@/lib/catalog";
import { formatEUR } from "@/lib/commerce";
import { fill, type Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { useCart } from "./cart-provider";
import {
  IconArrowRight,
  IconCheck,
  IconMinus,
  IconPlus,
  IconSample,
  IconShield,
  IconSparkle,
  IconStar,
  IconTruck,
} from "./icons";
import { patternOverlay, RoomScene, textureStyle } from "./wall-scene";

export function ProductConfigurator({
  product,
  locale,
  dict,
  initialFinishId,
}: {
  product: Product;
  locale: Locale;
  dict: Dict;
  initialFinishId?: string;
}) {
  const copy = dict.catalog.products[product.id];
  const pool = finishesFor(product);
  const initial = pool.find((f) => f.id === initialFinishId) ?? pool[0];
  const [finishId, setFinishId] = useState(initial.id);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<"room" | "texture">("room");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const finish = getFinish(finishId) ?? pool[0];
  const perPanel = panelPriceCents(product, finish);
  const perM2 = pricePerM2Cents(product, finish);
  const total = perPanel * qty;
  const styleKey = product.id === "roger-120x300" ? "roger" : product.pattern;
  const simulatorHref = `${href(locale, "simulator")}?estilo=${styleKey}&acabamento=${finish.id}`;
  const sampleHref = `${href(locale, "contact")}?assunto=amostra&acabamento=${finish.id}`;
  const groups = families
    .map((family) => ({ family, list: pool.filter((f) => f.family === family) }))
    .filter((g) => g.list.length > 0);

  function handleAdd() {
    addItem(product.id, finish.id, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* galeria */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line shadow-[0_50px_100px_-45px_rgba(0,0,0,0.95)] sm:aspect-[4/3] lg:aspect-[4/4.4]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={`${finish.id}-${view}`}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {view === "room" ? (
                    <RoomScene
                      finish={finish}
                      pattern={product.pattern}
                      furniture={product.pattern === "tv" ? "none" : "sofa"}
                      className="h-full w-full"
                    />
                  ) : (
                    <div className="relative h-full w-full bg-[#0b0a09]">
                      <div className="absolute inset-y-[6%] left-1/2 w-[62%] -translate-x-1/2 overflow-hidden rounded-md shadow-2xl ring-1 ring-white/10">
                        <div className="absolute inset-0" style={textureStyle(finish)} />
                        <div className="absolute inset-0" style={patternOverlay[product.pattern]} />
                        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.2)_0%,transparent_30%,transparent_72%,rgba(0,0,0,0.4)_100%)]" />
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_10%,rgba(210,171,115,0.2),transparent_60%)]" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-4 sm:p-5">
                <span className="rounded-full border border-gold/40 bg-ink/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold backdrop-blur">
                  {copy.badge}
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={finish.id}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2 rounded-full border border-line bg-ink/75 px-3 py-1.5 text-[11px] font-bold text-cream backdrop-blur"
                  >
                    <span className="h-3 w-3 rounded-full ring-1 ring-white/40" style={{ backgroundColor: finish.hex }} />
                    {finish.name[locale]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setView("room")}
                className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                  view === "room" ? "border-gold" : "border-line opacity-70 hover:opacity-100"
                }`}
                aria-label={locale === "pt" ? "Vista em ambiente" : "Room view"}
              >
                <span className="absolute inset-0" style={textureStyle(finish)} />
                <span className="absolute inset-0" style={patternOverlay[product.pattern]} />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-1.5 left-2 text-[10px] font-bold text-cream">
                  {locale === "pt" ? "Em ambiente" : "In a room"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setView("texture")}
                className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                  view === "texture" ? "border-gold" : "border-line opacity-70 hover:opacity-100"
                }`}
                aria-label={locale === "pt" ? "Detalhe da textura" : "Texture detail"}
              >
                <span className="absolute inset-0" style={textureStyle(finish)} />
                <span className="absolute inset-0" style={patternOverlay[product.pattern]} />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-1.5 left-2 text-[10px] font-bold text-cream">
                  {locale === "pt" ? "Textura" : "Texture"}
                </span>
              </button>
              <p className="ml-2 hidden text-xs leading-relaxed text-muted sm:block">
                {product.widthCm} × {product.heightCm} cm · {formatEUR(perM2, locale)}
                {dict.common.perM2}
              </p>
            </div>
          </div>
        </div>

        {/* informação e compra */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="flex items-center gap-1 font-semibold text-cream">
              <IconStar className="h-3.5 w-3.5 text-gold" />
              {product.rating.toFixed(1).replace(".", locale === "pt" ? "," : ".")}
            </span>
            <span>{fill(dict.product.reviewsBasedOn, { count: product.reviewCount })}</span>
            <span className="h-3 w-px bg-line" />
            <span>
              {dict.product.sku} {product.sku}
            </span>
          </div>

          <h1 className="mt-3 font-display text-4xl leading-[1.02] sm:text-5xl">{copy.name}</h1>
          <p className="mt-2 text-lg text-gold/90 italic">{copy.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{copy.description}</p>

          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {copy.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-[13px] leading-snug text-cream/85">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {h}
              </li>
            ))}
          </ul>

          {/* acabamento */}
          <div className="mt-7 rounded-2xl border border-line bg-panel/60 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="label !mb-0">{dict.product.selectFinish}</p>
              <AnimatePresence mode="wait">
                <motion.span
                  key={finish.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="text-sm font-bold text-gold"
                >
                  {finish.name[locale]}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="mt-4 max-h-[236px] space-y-4 overflow-y-auto pr-1.5">
              {groups.map((group) => (
                <div key={group.family}>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted/80">
                    {dict.catalog.families[group.family]}
                  </p>
                  <div className="grid grid-cols-8 gap-2 sm:grid-cols-10 lg:grid-cols-8">
                    {group.list.map((f) => {
                      const active = f.id === finish.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFinishId(f.id)}
                          aria-label={f.name[locale]}
                          aria-pressed={active}
                          title={f.name[locale]}
                          className={`group relative aspect-square overflow-hidden rounded-lg border transition-all duration-200 ${
                            active
                              ? "border-gold ring-2 ring-gold/45 ring-offset-1 ring-offset-panel"
                              : "border-white/10 hover:border-cream/60"
                          }`}
                        >
                          <span
                            className="absolute inset-0 transition-transform duration-300 group-hover:scale-110"
                            style={textureStyle(f)}
                          />
                          {active && (
                            <span className="absolute inset-0 grid place-items-center bg-black/25">
                              <IconCheck className="h-4 w-4 text-gold drop-shadow" strokeWidth={2.6} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* preço e quantidade */}
          <div className="mt-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted">{dict.product.priceForFinish}</p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-[2.6rem] leading-none text-gold">
                    {formatEUR(perPanel, locale)}
                  </span>
                  <span className="text-sm text-muted">{dict.common.perPanel}</span>
                </p>
                <p className="mt-1.5 text-xs text-muted">
                  {formatEUR(perM2, locale)}
                  {dict.common.perM2} · {product.areaM2.toFixed(2).replace(".", locale === "pt" ? "," : ".")} m²{" "}
                  {locale === "pt" ? "por painel" : "per panel"} · {dict.product.includesVat}
                </p>
              </div>
              <div className="flex items-center rounded-full border border-line bg-ink-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid h-11 w-11 place-items-center text-muted transition-colors hover:text-gold"
                  aria-label={locale === "pt" ? "Diminuir quantidade" : "Decrease quantity"}
                >
                  <IconMinus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-base font-bold" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(50, q + 1))}
                  className="grid h-11 w-11 place-items-center text-muted transition-colors hover:text-gold"
                  aria-label={locale === "pt" ? "Aumentar quantidade" : "Increase quantity"}
                >
                  <IconPlus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <motion.button
                type="button"
                onClick={handleAdd}
                whileTap={{ scale: 0.985 }}
                className="btn btn-gold w-full py-4 text-base"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2"
                    >
                      <IconCheck className="h-5 w-5" />
                      {dict.common.added}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2"
                    >
                      {dict.product.add} · {formatEUR(total, locale)}
                      <IconArrowRight className="h-4 w-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
              <Link href={simulatorHref} className="btn btn-outline w-full">
                <IconSparkle className="h-4 w-4" />
                {dict.product.simulatorCta}
              </Link>
            </div>

            <div className="mt-5 space-y-2.5 rounded-2xl border border-line bg-panel/50 p-4 text-[13px]">
              <p className="flex items-center gap-2.5 text-cream">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                {dict.product.stock}
              </p>
              <p className="flex items-center gap-2.5 text-muted">
                <IconTruck className="h-4 w-4 shrink-0 text-gold" />
                {dict.product.delivery}
              </p>
              <p className="flex items-center gap-2.5 text-muted">
                <IconShield className="h-4 w-4 shrink-0 text-gold" />
                {dict.product.freeShipping} · {dict.product.perPanelLabel} {product.widthCm}×{product.heightCm} cm
              </p>
            </div>

            <Link
              href={sampleHref}
              className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-dashed border-gold/40 bg-gold/[0.06] px-4 py-3.5 text-sm text-cream transition-colors hover:bg-gold/10"
            >
              <span className="flex items-center gap-2.5">
                <IconSample className="h-5 w-5 text-gold" />
                <span>
                  <span className="block font-semibold">{dict.product.sampleCta}</span>
                  <span className="block text-xs text-muted">
                    {locale === "pt" ? "Grátis · entrega em 2 a 3 dias úteis" : "Free · delivered in 2 to 3 working days"}
                  </span>
                </span>
              </span>
              <IconArrowRight className="h-4 w-4 shrink-0 text-gold" />
            </Link>
          </div>
        </div>
      </div>

      {/* barra fixa em mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line glass px-4 py-3 lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] text-muted">
              {finish.name[locale]} · {qty}× {dict.common.panel}
            </p>
            <p className="font-display text-xl leading-tight text-gold">{formatEUR(total, locale)}</p>
          </div>
          <button type="button" onClick={handleAdd} className="btn btn-gold btn-sm shrink-0 px-5 py-3">
            {added ? (
              <>
                <IconCheck className="h-4 w-4" /> {dict.common.added}
              </>
            ) : (
              <>
                {dict.product.add} <IconArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
