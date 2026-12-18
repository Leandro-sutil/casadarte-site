"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart-provider";
import { getDict } from "@/lib/dictionaries";
import { href, switchLocaleHref, type Locale } from "@/lib/i18n";
import { useLocaleFromPath } from "@/lib/use-locale";
import { IconArrowRight, IconCart, IconMenu, IconSparkle, IconX } from "./icons";

export function Logo({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  return (
    <Link href={href(locale, "home")} className="group flex items-center gap-2.5" aria-label="CasaDarte">
      <span className="flex h-9 w-9 items-center justify-center gap-[3px] rounded-lg border border-gold/40 bg-gold/10 transition-colors group-hover:bg-gold/20">
        <span className="h-4 w-[3px] rounded-full bg-gold" />
        <span className="h-5 w-[3px] rounded-full bg-gold" />
        <span className="h-4 w-[3px] rounded-full bg-gold" />
        <span className="h-5 w-[3px] rounded-full bg-gold" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] tracking-[-0.02em] text-cream">
          Casa<span className="text-gold">Darte</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.28em] text-muted">
            Wall panels
          </span>
        )}
      </span>
    </Link>
  );
}

export function Header() {
  const locale = useLocaleFromPath();
  const dict = getDict(locale);
  const pathname = usePathname() || "/";
  const { count, openCart, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const otherLocale: Locale = locale === "pt" ? "en" : "pt";
  const nav = [
    { key: "shop" as const, label: dict.nav.shop },
    { key: "simulator" as const, label: dict.nav.simulator, accent: true },
    { key: "inspiration" as const, label: dict.nav.inspiration },
    { key: "how" as const, label: dict.nav.how },
    { key: "contact" as const, label: dict.nav.contact },
  ];

  const isActive = (key: (typeof nav)[number]["key"]) => {
    const target = href(locale, key);
    return pathname === target || (key === "shop" && (pathname.startsWith(href(locale, "product")) || pathname.startsWith(href(locale, "shop"))));
  };

  return (
    <>
      <div className="relative z-40 overflow-hidden border-b border-line/70 bg-ink-2 py-2 text-[11px] font-medium tracking-wide text-muted">
        <div className="flex w-max animate-marquee gap-0 whitespace-nowrap will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {[0, 1, 2].map((rep) =>
                dict.announce.map((text, i) => (
                  <span key={`${rep}-${i}`} className="flex items-center gap-8 px-8">
                    <span className="h-1 w-1 rounded-full bg-gold/70" />
                    <span>{text}</span>
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass border-b border-line/80 py-2.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]" : "border-b border-transparent bg-ink/80 py-4 backdrop-blur-md"
        }`}
      >
        <div className="wrap flex items-center justify-between gap-4">
          <Logo locale={locale} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label={dict.common.menu}>
            {nav.map((item) => (
              <Link
                key={item.key}
                href={href(locale, item.key)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(item.key) ? "text-gold" : "text-cream/80 hover:text-cream"
                }`}
              >
                {item.label}
                {item.accent && <IconSparkle className="ml-1 inline h-3.5 w-3.5 text-gold" />}
                {isActive(item.key) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-4 -bottom-0.5 h-px bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center rounded-full border border-line p-0.5 text-[11px] font-bold tracking-wider sm:flex">
              <Link
                href={switchLocaleHref(pathname, "pt")}
                className={`rounded-full px-2.5 py-1.5 transition-colors ${locale === "pt" ? "bg-cream text-ink" : "text-muted hover:text-cream"}`}
                aria-label="Português"
              >
                PT
              </Link>
              <Link
                href={switchLocaleHref(pathname, "en")}
                className={`rounded-full px-2.5 py-1.5 transition-colors ${locale === "en" ? "bg-cream text-ink" : "text-muted hover:text-cream"}`}
                aria-label="English"
              >
                EN
              </Link>
            </div>

            <motion.button
              type="button"
              onClick={openCart}
              whileTap={{ scale: 0.94 }}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line bg-panel/60 text-cream transition-colors hover:border-gold hover:text-gold"
              aria-label={`${dict.nav.cart}${count ? ` (${count})` : ""}`}
            >
              <IconCart className="h-5 w-5" />
              {hydrated && count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-extrabold text-ink"
                >
                  {count}
                </motion.span>
              )}
            </motion.button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-panel/60 text-cream transition-colors hover:border-gold hover:text-gold lg:hidden"
              aria-label={dict.nav.openMenu}
            >
              <IconMenu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-ink lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo locale={locale} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-cream hover:border-gold hover:text-gold"
                aria-label={dict.nav.closeMenu}
              >
                <IconX />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 py-8">
              {nav.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.045 }}
                >
                  <Link
                    href={href(locale, item.key)}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-line/70 py-4 font-display text-3xl text-cream transition-colors hover:text-gold"
                  >
                    {item.label}
                    <IconArrowRight className="h-5 w-5 text-gold" />
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={href(locale, "faq")} onClick={() => setMenuOpen(false)} className="btn btn-soft btn-sm">
                  {dict.nav.faq}
                </Link>
                <Link href={href(locale, "shipping")} onClick={() => setMenuOpen(false)} className="btn btn-soft btn-sm">
                  {dict.nav.shipping}
                </Link>
                <Link href={href(locale, "warranty")} onClick={() => setMenuOpen(false)} className="btn btn-soft btn-sm">
                  {dict.nav.warranty}
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-2 text-sm">
                <span className="text-muted">Idioma / Language:</span>
                <Link
                  href={switchLocaleHref(pathname, "pt")}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-full px-3 py-1 font-bold ${locale === "pt" ? "bg-cream text-ink" : "border border-line text-muted"}`}
                >
                  PT
                </Link>
                <Link
                  href={switchLocaleHref(pathname, "en")}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-full px-3 py-1 font-bold ${locale === "en" ? "bg-cream text-ink" : "border border-line text-muted"}`}
                >
                  EN
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
