"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart-provider";
import { getDict, fill } from "@/lib/dictionaries";
import { formatEUR, formatM2, cartAreaM2 } from "@/lib/commerce";
import { href } from "@/lib/i18n";
import { useLocaleFromPath } from "@/lib/use-locale";
import { IconArrowRight, IconCheck, IconMinus, IconPlus, IconTrash, IconX } from "./icons";

export function CartDrawer() {
  const locale = useLocaleFromPath();
  const dict = getDict(locale);
  const { isOpen, closeCart, lines, count, totals, coupon, applyCoupon, removeCoupon, setQty, removeItem, hydrated } =
    useCart();
  const [code, setCode] = useState("");
  const [couponMessage, setCouponMessage] = useState<"ok" | "error" | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, closeCart]);

  const progress = Math.min(100, Math.round((totals.subtotalCents / totals.freeShippingThresholdCents) * 100));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={dict.cart.title}
        >
          <button
            type="button"
            aria-label={dict.common.close}
            onClick={closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-ink-2 shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
              <div>
                <h2 className="font-display text-2xl">{dict.cart.title}</h2>
                {hydrated && count > 0 && (
                  <p className="text-xs text-muted">
                    {count} {count === 1 ? dict.common.panel : dict.common.panels} · {formatM2(cartAreaM2(lines), locale)}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-cream transition-colors hover:border-gold hover:text-gold"
                aria-label={dict.common.close}
              >
                <IconX />
              </button>
            </header>

            {count === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full border border-line text-gold">
                  <IconTrash className="h-6 w-6" />
                </div>
                <p className="font-display text-2xl">{dict.cart.empty}</p>
                <p className="max-w-xs text-sm text-muted">{dict.cart.emptyText}</p>
                <Link href={href(locale, "shop")} onClick={closeCart} className="btn btn-gold mt-2">
                  {dict.common.shopNow}
                  <IconArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <div className="border-b border-line px-5 py-4 sm:px-6">
                  <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                    <span className={totals.freeShipping ? "font-semibold text-success" : "text-muted"}>
                      {totals.freeShipping
                        ? dict.cart.freeShippingReached
                        : fill(dict.cart.freeShippingLeft, { amount: formatEUR(totals.amountToFreeShippingCents, locale) })}
                    </span>
                    <span className="shrink-0 font-semibold text-gold">{progress}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-line">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-gold-2 to-gold"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <motion.article
                        key={`${line.productId}:${line.finishId}`}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        className="flex gap-4 rounded-2xl border border-line bg-panel/60 p-3"
                      >
                        <Link
                          href={href(locale, "product", line.product.slug)}
                          onClick={closeCart}
                          className="relative h-24 w-16 shrink-0 overflow-hidden rounded-xl bg-ink"
                        >
                          <Image
                            src={line.finish.thumb}
                            alt={line.finish.name[locale]}
                            fill
                            sizes="64px"
                            className="object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-cream">
                                {dict.catalog.products[line.productId].name}
                              </p>
                              <p className="truncate text-xs text-muted">{line.finish.name[locale]}</p>
                              <p className="mt-0.5 text-[11px] text-muted/80">
                                {line.product.widthCm}×{line.product.heightCm} cm · {formatEUR(line.unitCents, locale)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(line.productId, line.finishId)}
                              className="rounded-full p-1.5 text-muted transition-colors hover:bg-white/5 hover:text-danger"
                              aria-label={`${dict.common.remove} ${line.finish.name[locale]}`}
                            >
                              <IconTrash className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full border border-line">
                              <button
                                type="button"
                                onClick={() => setQty(line.productId, line.finishId, line.qty - 1)}
                                className="grid h-8 w-8 place-items-center text-muted transition-colors hover:text-gold"
                                aria-label={dict.common.remove}
                              >
                                <IconMinus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-sm font-semibold">{line.qty}</span>
                              <button
                                type="button"
                                onClick={() => setQty(line.productId, line.finishId, line.qty + 1)}
                                className="grid h-8 w-8 place-items-center text-muted transition-colors hover:text-gold"
                                aria-label={dict.common.addToCart}
                              >
                                <IconPlus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-bold text-cream">{formatEUR(line.lineCents, locale)}</span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>

                <footer className="space-y-3 border-t border-line bg-panel/40 px-5 py-5 sm:px-6">
                  {coupon && totals.couponValid ? (
                    <div className="flex items-center justify-between rounded-xl border border-success/30 bg-success/10 px-3 py-2 text-xs text-success">
                      <span className="flex items-center gap-2">
                        <IconCheck className="h-4 w-4" />
                        {fill(dict.cart.couponApplied, { code: totals.couponCode ?? coupon })}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removeCoupon();
                          setCode("");
                          setCouponMessage(null);
                        }}
                        className="underline underline-offset-2 hover:text-cream"
                      >
                        {dict.common.remove}
                      </button>
                    </div>
                  ) : (
                    <form
                      className="flex gap-2"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const ok = applyCoupon(code);
                        setCouponMessage(ok ? "ok" : "error");
                      }}
                    >
                      <input
                        value={code}
                        onChange={(e) => {
                          setCode(e.target.value);
                          setCouponMessage(null);
                        }}
                        placeholder={dict.cart.couponPlaceholder}
                        className="field !py-2.5 text-xs uppercase"
                        aria-label={dict.cart.coupon}
                      />
                      <button type="submit" className="btn btn-soft btn-sm shrink-0">
                        {dict.cart.apply}
                      </button>
                    </form>
                  )}
                  {couponMessage === "error" && <p className="text-xs text-danger">{dict.cart.couponError}</p>}

                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-muted">
                      <dt>{dict.common.subtotal}</dt>
                      <dd className="text-cream">{formatEUR(totals.subtotalCents, locale)}</dd>
                    </div>
                    {totals.discountCents > 0 && (
                      <div className="flex justify-between text-success">
                        <dt>{dict.common.discount}</dt>
                        <dd>−{formatEUR(totals.discountCents, locale)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between text-muted">
                      <dt>{dict.common.shipping}</dt>
                      <dd>{totals.freeShipping ? dict.common.free : dict.cart.shippingNote}</dd>
                    </div>
                    <div className="flex justify-between border-t border-line pt-2 text-base font-bold">
                      <dt>{dict.common.total}</dt>
                      <dd className="text-gold">{formatEUR(totals.totalCents, locale)}</dd>
                    </div>
                  </dl>
                  <p className="text-[11px] text-muted/80">{dict.common.ivaIncluded}</p>
                  <Link href={href(locale, "checkout")} onClick={closeCart} className="btn btn-gold w-full">
                    {dict.cart.checkout}
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={href(locale, "cart")}
                    onClick={closeCart}
                    className="block text-center text-xs text-muted underline-offset-4 transition-colors hover:text-gold hover:underline"
                  >
                    {dict.cart.title}
                  </Link>
                  <p className="text-center text-[11px] leading-relaxed text-muted/70">{dict.cart.demoNote}</p>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
