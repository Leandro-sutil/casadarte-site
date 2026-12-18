"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  families,
  finishesFor,
  getFinish,
  getProduct,
  panelPriceCents,
  pricePerM2Cents,
  simulatorStyles,
  type Finish,
  type Family,
  type ProductId,
} from "@/lib/catalog";
import { formatEUR, formatM2, formatNumber } from "@/lib/commerce";
import { fill, type Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { useCart } from "./cart-provider";
import {
  IconArrowRight,
  IconCheck,
  IconLightbulb,
  IconRuler,
  IconSample,
  IconSliders,
  IconSparkle,
} from "./icons";
import { RoomScene, type Ambience } from "./wall-scene";

type StyleKey = "ripado" | "plano" | "tv" | "roger";

const styleByKey = Object.fromEntries(simulatorStyles.map((s) => [s.key, s])) as Record<
  StyleKey,
  (typeof simulatorStyles)[number]
>;
const defaultFinishByStyle: Record<StyleKey, string> = {
  ripado: "amber-oak",
  plano: "raw-travertine",
  tv: "nero-marquina",
  roger: "roger-nf99",
};

export function Simulator({
  locale,
  dict,
  initialEstilo,
  initialFinishId,
}: {
  locale: Locale;
  dict: Dict;
  initialEstilo?: string;
  initialFinishId?: string;
}) {
  const t = dict.simulator;
  const initStyle: StyleKey =
    initialEstilo && initialEstilo in styleByKey ? (initialEstilo as StyleKey) : "ripado";
  const initProduct = getProduct(styleByKey[initStyle].productId)!;
  const initPool = finishesFor(initProduct);
  const initFinish = initPool.find((f) => f.id === initialFinishId)?.id ?? defaultFinishByStyle[initStyle];

  const [styleKey, setStyleKey] = useState<StyleKey>(initStyle);
  const [finishId, setFinishId] = useState<string>(initFinish);
  const [widthM, setWidthM] = useState(4);
  const [heightM, setHeightM] = useState(2.8);
  const [ambience, setAmbience] = useState<Ambience>("quente");
  const [led, setLed] = useState(true);
  const [family, setFamily] = useState<Family | "todas">("todas");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const productId: ProductId = styleByKey[styleKey].productId;
  const product = getProduct(productId)!;
  const pattern = styleByKey[styleKey].pattern;
  const pool = useMemo(() => finishesFor(product), [product]);
  const finish: Finish = pool.find((f) => f.id === finishId) ?? pool[0];
  const list = useMemo(() => (family === "todas" ? pool : pool.filter((f) => f.family === family)), [pool, family]);
  const availableFamilies = families.filter((f) => pool.some((x) => x.family === f));

  const area = widthM * heightM;
  const panels = Math.max(1, Math.ceil(area / product.areaM2));
  const perPanel = panelPriceCents(product, finish);
  const total = perPanel * panels;
  const perM2 = pricePerM2Cents(product, finish);

  function selectStyle(key: StyleKey) {
    if (key === styleKey) return;
    setStyleKey(key);
    setFamily("todas");
    setFinishId(defaultFinishByStyle[key]);
    setAdded(false);
  }

  function selectFinish(f: Finish) {
    setFinishId(f.id);
    setAdded(false);
  }

  function handleAdd() {
    addItem(product.id, finish.id, panels);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  const sampleHref = `${href(locale, "contact")}?assunto=amostra&acabamento=${finish.id}`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* pré-visualização */}
      <div className="min-w-0 lg:col-span-7">
        <div className="lg:sticky lg:top-28">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.75rem] border border-line shadow-[0_50px_100px_-45px_rgba(0,0,0,0.95)] sm:aspect-[4/3]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`${pattern}-${finish.id}`}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <RoomScene
                  finish={finish}
                  pattern={pattern}
                  ambience={ambience}
                  led={led}
                  furniture={pattern === "tv" ? "none" : "sofa"}
                  className="h-full w-full"
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-4 sm:p-5">
              <span className="flex items-center gap-2 rounded-full border border-line bg-ink/70 px-3 py-1.5 text-[11px] font-semibold text-cream backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                </span>
                {t.previewLabel}
              </span>
              <span className="hidden items-center gap-2 rounded-full border border-gold/40 bg-ink/75 px-3 py-1.5 text-[11px] font-bold text-gold backdrop-blur sm:flex">
                <IconSparkle className="h-3.5 w-3.5" />
                {dict.simulator.styles[styleKey].name} · {finish.name[locale]}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-2 bg-gradient-to-t from-black/80 to-transparent p-4 pt-14 sm:p-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">{t.wallLabel}</p>
                <p className="mt-0.5 font-display text-xl text-cream sm:text-2xl">
                  {formatNumber(widthM, locale, 1)} × {formatNumber(heightM, locale, 2)} m
                </p>
              </div>
              <p className="text-xs text-cream/70">{dict.simulator.styles[styleKey].desc}</p>
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] text-muted/80 lg:text-left">{t.previewNote}</p>

          {/* dica */}
          <div className="mt-5 hidden items-start gap-3 rounded-2xl border border-line bg-panel/50 p-4 lg:flex">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
              <IconLightbulb className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold">{t.tipTitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{t.tipText}</p>
            </div>
          </div>
        </div>
      </div>

      {/* controlos */}
      <div className="min-w-0 space-y-5 lg:col-span-5">
        {/* 1 estilo */}
        <div className="card p-5">
          <p className="label">{t.step1}</p>
          <div className="grid grid-cols-2 gap-2">
            {simulatorStyles.map((s) => {
              const active = s.key === styleKey;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => selectStyle(s.key)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition-all duration-200 ${
                    active
                      ? "border-gold bg-gold/10 shadow-[inset_0_0_0_1px_rgba(210,171,115,0.35)]"
                      : "border-line hover:border-cream/30"
                  }`}
                >
                  <span className={`block text-sm font-bold ${active ? "text-gold" : "text-cream"}`}>
                    {t.styles[s.key].name}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-muted">{t.styles[s.key].desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2 acabamento */}
        <div className="card p-5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="label !mb-0">{t.step2}</p>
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

          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFamily("todas")}
              className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                family === "todas" ? "border-gold bg-gold text-ink" : "border-line text-muted hover:text-cream"
              }`}
            >
              {dict.common.all}
            </button>
            {availableFamilies.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFamily(f)}
                className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  family === f ? "border-gold bg-gold text-ink" : "border-line text-muted hover:text-cream"
                }`}
              >
                {dict.catalog.families[f]}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-8 gap-2 sm:grid-cols-10" role="radiogroup" aria-label={dict.common.finishes}>
            {list.map((f) => {
              const active = f.id === finish.id;
              return (
                <motion.button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={f.name[locale]}
                  title={f.name[locale]}
                  onClick={() => selectFinish(f)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  className={`group relative aspect-square overflow-hidden rounded-lg border transition-colors ${
                    active ? "border-gold ring-2 ring-gold/50 ring-offset-2 ring-offset-panel" : "border-white/10 hover:border-cream/50"
                  }`}
                >
                  <span
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundImage: `url("${f.thumb}")` }}
                  />
                  {active && (
                    <span className="absolute inset-0 grid place-items-center bg-black/30">
                      <IconCheck className="h-4 w-4 text-gold" strokeWidth={2.8} />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* 3 medidas e luz */}
        <div className="card p-5">
          <p className="label">{t.step3}</p>
          <div className="mt-4 space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted">
                  <IconRuler className="h-4 w-4 text-gold" />
                  {t.width}
                </span>
                <span className="rounded-full border border-line bg-ink-2 px-2.5 py-0.5 font-mono text-xs font-bold text-cream">
                  {formatNumber(widthM, locale, 1)} m
                </span>
              </div>
              <input
                type="range"
                min={1.6}
                max={7}
                step={0.1}
                value={widthM}
                onChange={(e) => setWidthM(Number(e.target.value))}
                aria-label={t.width}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-[#d2ab73]"
              />
              <div className="mt-1 flex justify-between text-[10px] text-muted/70">
                <span>1,6 m</span>
                <span>7,0 m</span>
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted">
                  <IconSliders className="h-4 w-4 text-gold" />
                  {t.height}
                </span>
                <span className="rounded-full border border-line bg-ink-2 px-2.5 py-0.5 font-mono text-xs font-bold text-cream">
                  {formatNumber(heightM, locale, 2)} m
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={3.2}
                step={0.05}
                value={heightM}
                onChange={(e) => setHeightM(Number(e.target.value))}
                aria-label={t.height}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-[#d2ab73]"
              />
              <div className="mt-1 flex justify-between text-[10px] text-muted/70">
                <span>2,0 m</span>
                <span>3,2 m</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted">{t.ambience}</span>
              <div className="flex rounded-full border border-line p-0.5">
                {(["quente", "neutra", "fria"] as Ambience[]).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAmbience(a)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                      ambience === a ? "bg-cream text-ink" : "text-muted hover:text-cream"
                    }`}
                  >
                    {t.ambienceOptions[a]}
                  </button>
                ))}
              </div>
            </div>
            {pattern === "tv" && (
              <button
                type="button"
                onClick={() => setLed((v) => !v)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                  led ? "border-gold/60 bg-gold/15 text-gold" : "border-line text-muted hover:text-cream"
                }`}
                aria-pressed={led}
              >
                <span className={`h-2 w-2 rounded-full ${led ? "bg-gold shadow-[0_0_10px_2px_rgba(210,171,115,0.7)]" : "bg-line-2"}`} />
                {t.led}: {led ? t.ledOn : t.ledOff}
              </button>
            )}
          </div>
        </div>

        {/* 4 resultado */}
        <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-[linear-gradient(150deg,rgba(210,171,115,0.14),rgba(21,18,15,0.9)_45%)] p-5">
          <p className="label">{t.step4}</p>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted">{t.area}</p>
              <p className="mt-1 font-display text-3xl">{formatM2(area, locale)}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted">{t.panelsNeeded}</p>
              <p className="mt-1 font-display text-3xl text-gold">
                {panels} <span className="font-sans text-xs font-medium text-muted">{panels === 1 ? dict.common.panel : dict.common.panels}</span>
              </p>
            </div>
          </div>
          <p className="mt-2 text-[11px] text-muted">
            {fill(t.panelsFormula, {
              area: formatNumber(area, locale, 2),
              panelArea: formatNumber(product.areaM2, locale, 2),
            })}{" "}
            · {product.widthCm}×{product.heightCm} cm · {formatEUR(perM2, locale)}
            {dict.common.perM2}
          </p>
          <p className="mt-1.5 text-[11px] text-muted/80">{t.panelsHint}</p>

          <div className="mt-4 flex items-end justify-between gap-4 border-t border-gold/20 pt-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted">{t.estimate}</p>
              <motion.p key={total} initial={{ opacity: 0.4, y: 3 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl text-gold">
                {formatEUR(total, locale)}
              </motion.p>
            </div>
            <div className="text-right text-[11px] leading-relaxed text-muted">
              {panels} × {formatEUR(perPanel, locale)}
              <br />
              {finish.name[locale]}
            </div>
          </div>
          <p className="mt-2 text-[10px] leading-relaxed text-muted/70">{t.estimateNote}</p>

          <motion.button
            type="button"
            onClick={handleAdd}
            whileTap={{ scale: 0.985 }}
            className="btn btn-gold mt-4 w-full py-3.5"
          >
            {added ? (
              <>
                <IconCheck className="h-5 w-5" /> {t.added}
              </>
            ) : (
              <>
                {fill(t.addToCart, { count: panels })}
                <IconArrowRight className="h-4 w-4" />
              </>
            )}
          </motion.button>
          <div className="mt-3 flex items-center justify-between gap-3 text-xs">
            <Link href={sampleHref} className="flex items-center gap-1.5 text-gold underline-offset-4 hover:underline">
              <IconSample className="h-4 w-4" />
              {t.sample}
            </Link>
            <button
              type="button"
              onClick={() => {
                setWidthM(4);
                setHeightM(2.8);
                setAmbience("quente");
                setLed(true);
              }}
              className="text-muted transition-colors hover:text-cream"
            >
              {t.reset}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
