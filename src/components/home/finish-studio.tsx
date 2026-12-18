"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  families,
  finishes,
  getFinish,
  getProduct,
  panelPriceCents,
  type Family,
} from "@/lib/catalog";
import { formatEUR } from "@/lib/commerce";
import type { Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { IconArrowRight, IconCheck, IconSparkle } from "../icons";
import { RoomScene, textureStyle } from "../wall-scene";

const pool = finishes.filter((f) => f.collection === "vinyl");
const product = getProduct("painel-ripado")!;

export function FinishStudio({ locale, dict }: { locale: Locale; dict: Dict }) {
  const [finishId, setFinishId] = useState("amber-oak");
  const [family, setFamily] = useState<Family | "todas">("todas");
  const selected = getFinish(finishId) ?? pool[0];
  const list = useMemo(() => (family === "todas" ? pool : pool.filter((f) => f.family === family)), [family]);
  const price = panelPriceCents(product, selected);
  const t = dict.home.studio;

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
      {/* pré-visualização */}
      <div className="relative min-w-0 lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={selected.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <RoomScene finish={selected} pattern="ripado" className="h-full w-full" />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-4 sm:p-5">
            <span className="pointer-events-auto flex items-center gap-2 rounded-full border border-line bg-ink/70 px-3 py-1.5 text-[11px] font-semibold text-cream backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-gold animate-pulse-soft" />
              {t.wallLabel}
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={selected.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2 rounded-full border border-gold/40 bg-ink/75 px-3 py-1.5 text-[11px] font-bold text-gold backdrop-blur"
              >
                <span className="h-3 w-3 rounded-full ring-1 ring-white/40" style={{ backgroundColor: selected.hex }} />
                {selected.name[locale]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* controlos */}
      <div className="min-w-0 lg:col-span-5">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">{t.title}</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">{t.text}</p>

        <div className="mt-7">
          <p className="label">{t.hint}</p>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <button
              type="button"
              onClick={() => setFamily("todas")}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                family === "todas" ? "border-gold bg-gold text-ink" : "border-line text-muted hover:border-cream/40 hover:text-cream"
              }`}
            >
              {dict.common.all}
            </button>
            {families.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFamily(f);
                  const first = pool.find((x) => x.family === f);
                  if (first) setFinishId(first.id);
                }}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  family === f ? "border-gold bg-gold text-ink" : "border-line text-muted hover:border-cream/40 hover:text-cream"
                }`}
              >
                {dict.catalog.families[f]}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-6 gap-2.5 sm:grid-cols-8 lg:grid-cols-6 xl:grid-cols-8" role="radiogroup" aria-label={dict.common.finishes}>
            {list.map((f) => {
              const active = f.id === selected.id;
              return (
                <motion.button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={f.name[locale]}
                  title={f.name[locale]}
                  onClick={() => setFinishId(f.id)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.94 }}
                  className={`group relative aspect-square overflow-hidden rounded-xl border transition-all duration-300 ${
                    active
                      ? "border-gold ring-2 ring-gold/50 ring-offset-2 ring-offset-ink"
                      : "border-white/10 hover:border-cream/50"
                  }`}
                >
                  <span className="absolute inset-0 transition-transform duration-500 group-hover:scale-110" style={textureStyle(f)} />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/10" />
                  {active && (
                    <motion.span
                      layoutId="studio-check"
                      className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-gold text-ink"
                    >
                      <IconCheck className="h-2.5 w-2.5" strokeWidth={3} />
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel/60 px-4 py-3.5">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted">{t.current}</p>
            <p className="mt-0.5 flex items-center gap-2 font-display text-xl">
              {selected.name[locale]}
              <span className="rounded-full border border-line px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-muted">
                {dict.catalog.families[selected.family]}
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl text-gold">{formatEUR(price, locale)}</p>
            <p className="text-[11px] text-muted">{dict.common.perPanel}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`${href(locale, "simulator")}?estilo=ripado&acabamento=${selected.id}`}
            className="btn btn-gold group flex-1"
          >
            <IconSparkle className="h-4 w-4" />
            {t.cta}
            <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href={href(locale, "product", product.slug)} className="btn btn-outline">
            {dict.common.viewProduct}
          </Link>
        </div>
      </div>
    </div>
  );
}
