"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { families, finishesFor, products, type Family, type Finish, type Product, type ProductId } from "@/lib/catalog";
import { fill, type Dict } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ProductCard } from "./product-card";
import { IconSparkle } from "./icons";

type StyleKey = "todos" | "ripado" | "plano" | "tv" | "roger";
type FamilyKey = Family | "todas" | "roger";

const styleProduct: Record<Exclude<StyleKey, "todos">, ProductId> = {
  ripado: "painel-ripado",
  plano: "painel-plano",
  tv: "painel-tv",
  roger: "roger-120x300",
};

export function ShopGrid({
  locale,
  dict,
  initialEstilo = "todos",
  initialFamilia = "todas",
}: {
  locale: Locale;
  dict: Dict;
  initialEstilo?: StyleKey;
  initialFamilia?: FamilyKey;
}) {
  const [estilo, setEstilo] = useState<StyleKey>(initialEstilo);
  const [familia, setFamilia] = useState<FamilyKey>(initialFamilia);

  const styleKeys: StyleKey[] = ["todos", "ripado", "plano", "tv", "roger"];
  const familyKeys: FamilyKey[] = ["todas", ...families, "roger"];

  const items = useMemo(() => {
    let list: Product[] = products;
    if (estilo !== "todos") list = list.filter((p) => p.id === styleProduct[estilo]);
    return list
      .map((product) => {
        if (familia === "todas") return { product, finish: undefined as Finish | undefined };
        const pool = finishesFor(product).filter((f) =>
          familia === "roger" ? f.collection === "roger" : f.family === familia,
        );
        return pool.length ? { product, finish: pool[0] as Finish | undefined } : null;
      })
      .filter((x): x is { product: Product; finish: Finish | undefined } => x !== null);
  }, [estilo, familia]);

  const isFiltered = estilo !== "todos" || familia !== "todas";

  return (
    <div>
      <div className="space-y-5 rounded-2xl border border-line bg-panel/50 p-5 sm:p-6">
        <div>
          <p className="label">{dict.catalog.familiesLabel}</p>
          <div className="flex flex-wrap gap-2">
            {styleKeys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setEstilo(key)}
                className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  estilo === key
                    ? "border-gold bg-gold text-ink"
                    : "border-line text-cream/75 hover:border-cream/40 hover:text-cream"
                }`}
              >
                {key === "todos" ? dict.common.all : dict.simulator.styles[key].name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="label">{dict.catalog.finishesLabel}</p>
          <div className="flex flex-wrap gap-2">
            {familyKeys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFamilia(key)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  familia === key
                    ? "border-cream bg-cream text-ink"
                    : "border-line text-muted hover:border-cream/40 hover:text-cream"
                }`}
              >
                {key === "todas" ? dict.common.all : dict.catalog.families[key]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <p className="text-sm text-muted" aria-live="polite">
          {items.length === 1
            ? locale === "pt"
              ? "1 produto"
              : "1 product"
            : fill(dict.catalog.results, { count: items.length })}
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={() => {
              setEstilo("todos");
              setFamilia("todas");
            }}
            className="text-xs font-semibold text-gold underline underline-offset-4 hover:text-cream"
          >
            {dict.catalog.clear}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
          <IconSparkle className="h-8 w-8 text-gold" />
          <div>
            <p className="font-display text-2xl">{dict.catalog.noResults}</p>
            <p className="mt-1 text-sm text-muted">{dict.catalog.noResultsText}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEstilo("todos");
              setFamilia("todas");
            }}
            className="btn btn-outline btn-sm"
          >
            {dict.catalog.clear}
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map(({ product, finish }) => (
              <motion.div
                key={`${product.id}:${familia}`}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProductCard product={product} locale={locale} dict={dict} finish={finish} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
