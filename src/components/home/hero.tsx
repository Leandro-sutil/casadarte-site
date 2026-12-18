"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { getFinish, getProduct, panelPriceCents } from "@/lib/catalog";
import { formatEUR } from "@/lib/commerce";
import type { Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { IconArrowRight, IconCheck, IconSample, IconStar } from "../icons";
import { ripadoOverlay, textureStyle, planoOverlay } from "../wall-scene";

export function Hero({ locale, dict }: { locale: Locale; dict: Dict }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const layerA = useTransform(sx, [-1, 1], [14, -14]);
  const layerB = useTransform(sx, [-1, 1], [-22, 22]);
  const layerC = useTransform(sx, [-1, 1], [26, -26]);
  const tiltA = useTransform(sy, [-1, 1], [10, -10]);
  const tiltB = useTransform(sy, [-1, 1], [-8, 8]);
  const tiltC = useTransform(sy, [-1, 1], [14, -14]);

  const amber = getFinish("amber-oak")!;
  const nero = getFinish("nero-marquina")!;
  const travertine = getFinish("raw-travertine")!;
  const gold = getFinish("brushed-gold")!;
  const amberFrom = formatEUR(panelPriceCents(getProduct("painel-ripado")!, amber), locale);

  const words = [dict.hero.titleA, dict.hero.titleAccent, dict.hero.titleEnd];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-line/70"
      onPointerMove={(e) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
        my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
      }}
    >
      {/* fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_78%_20%,rgba(210,171,115,0.16),transparent_55%),radial-gradient(60%_60%_at_10%_90%,rgba(138,90,59,0.14),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#090807_0%,#0c0a08_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(244,238,229,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(244,238,229,0.6)_1px,transparent_1px)] [background-size:80px_80px]" />

      <div className="wrap relative grid items-center gap-12 pb-16 pt-12 lg:min-h-[calc(100svh-118px)] lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-10">
        {/* texto */}
        <div className="relative z-10 lg:col-span-6 xl:col-span-6">
          <motion.p
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {dict.hero.eyebrow}
          </motion.p>

          <h1 className="mt-6 font-display text-[2.9rem] leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]">
            {words.map((word, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? "italic text-gold" : "text-cream"}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
          >
            <Link href={href(locale, "shop")} className="btn btn-gold group px-7 py-4 text-[0.95rem]">
              {dict.hero.cta1}
              <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href={href(locale, "simulator")} className="btn btn-outline px-7 py-4 text-[0.95rem]">
              {dict.hero.cta2}
            </Link>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
          >
            <span className="flex items-center gap-1.5">
              <span className="flex text-gold">
                {[0, 1, 2, 3, 4].map((i) => (
                  <IconStar key={i} className="h-3.5 w-3.5" />
                ))}
              </span>
              <strong className="font-semibold text-cream">4,9/5</strong>
              <span>· 2.400+ paredes</span>
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            {dict.hero.note.split(" · ").map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <IconCheck className="h-3.5 w-3.5 text-gold" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* composição visual */}
        <motion.div style={{ y: scrollY }} className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto aspect-[5/5.1] w-full max-w-[600px] [perspective:1400px] sm:aspect-[5/4.5] lg:aspect-[5/5.6]">
            {/* halo */}
            <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(210,171,115,0.28),transparent)] blur-3xl" />

            {/* chão refletor */}
            <div className="absolute inset-x-[6%] bottom-[3%] h-[16%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(210,171,115,0.20),transparent)] blur-xl" />
            <div className="absolute inset-x-[12%] bottom-[7%] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

            {/* painel esquerdo — Nero Marquina liso */}
            <motion.div
              style={{ x: layerA, rotateY: tiltA, z: -80 }}
              initial={reduce ? false : { opacity: 0, y: 60, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: -5 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[3%] top-[19%] h-[62%] w-[30%] origin-bottom overflow-hidden rounded-md shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
            >
              <div className="absolute inset-0" style={textureStyle(nero)} />
              <div className="absolute inset-0" style={planoOverlay} />
              <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.18)_0%,transparent_30%,transparent_75%,rgba(0,0,0,0.45)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>

            {/* painel direito — Travertino */}
            <motion.div
              style={{ x: layerC, rotateY: tiltC }}
              initial={reduce ? false : { opacity: 0, y: 70, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: 6 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-[2%] top-[24%] h-[60%] w-[31%] origin-bottom overflow-hidden rounded-md shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
            >
              <div className="absolute inset-0" style={textureStyle(travertine)} />
              <div className="absolute inset-0" style={ripadoOverlay} />
              <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.22)_0%,transparent_35%,transparent_70%,rgba(0,0,0,0.35)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 to-transparent" />
            </motion.div>

            {/* painel central — Carvalho Âmbar ripado */}
            <motion.div
              style={{ x: layerB, rotateY: tiltB }}
              initial={reduce ? false : { opacity: 0, y: 80, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 2 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-[7%] z-10 h-[80%] w-[42%] -translate-x-1/2 origin-bottom overflow-hidden rounded-lg shadow-[0_60px_90px_-25px_rgba(0,0,0,0.95)] ring-1 ring-white/15"
            >
              <div className="absolute inset-0" style={textureStyle(amber)} />
              <div className="absolute inset-0" style={ripadoOverlay} />
              {/* luz quente vinda de cima à direita */}
              <div className="absolute inset-0 bg-[radial-gradient(85%_60%_at_88%_0%,rgba(255,214,150,0.42),transparent_60%),linear-gradient(105deg,rgba(255,255,255,0.16)_0%,transparent_32%,transparent_72%,rgba(0,0,0,0.42)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
            </motion.div>

            {/* chips flutuantes */}
            <motion.div
              className="absolute left-[1%] top-[9%] z-20 flex items-center gap-2 rounded-full border border-line bg-ink/80 px-3 py-2 text-[11px] font-semibold text-cream shadow-xl backdrop-blur animate-float"
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: nero.hex }} />
              Nero Marquina
            </motion.div>

            <motion.div
              className="absolute right-[0%] top-[15%] z-20 flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-2 text-[11px] font-bold text-gold shadow-xl backdrop-blur animate-float [animation-delay:1.2s]"
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.05, duration: 0.5 }}
            >
              <IconSample className="h-4 w-4" />
              {dict.common.freeSample}
            </motion.div>

            <motion.div
              className="absolute bottom-[1%] left-1/2 z-20 w-[86%] -translate-x-1/2 rounded-2xl border border-line bg-ink/80 p-3 shadow-2xl backdrop-blur-xl sm:w-auto"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl ring-1 ring-white/15">
                  <span className="h-full w-full" style={textureStyle(amber)} />
                </span>
                <div className="min-w-0 flex-1 pr-2">
                  <p className="truncate text-xs font-bold text-cream">{dict.hero.imageCaption}</p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {dict.common.from} <span className="font-semibold text-gold">{amberFrom}</span> {dict.common.perPanel}
                  </p>
                </div>
                <Link
                  href={href(locale, "product", "painel-ripado")}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform hover:scale-105"
                  aria-label={dict.common.viewProduct}
                >
                  <IconArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* mini amostra dourada */}
            <motion.div
              style={{ x: layerC }}
              className="absolute bottom-[20%] right-[4%] z-20 hidden h-16 w-16 rotate-6 overflow-hidden rounded-2xl border border-gold/40 shadow-2xl sm:block"
              aria-hidden
            >
              <span className="absolute inset-0" style={textureStyle(gold)} />
              <span className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.35),transparent_50%)]" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="wrap relative hidden pb-6 lg:block">
        <motion.div
          className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <span className="relative flex h-8 w-5 justify-center rounded-full border border-line pt-1.5">
            <span className="h-1.5 w-1 rounded-full bg-gold animate-scroll-dot" />
          </span>
          {dict.hero.scroll}
        </motion.div>
      </div>
    </section>
  );
}
