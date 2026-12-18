"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart-provider";
import { getDict, fill } from "@/lib/dictionaries";
import { cartAreaM2, formatEUR, formatM2 } from "@/lib/commerce";
import { href } from "@/lib/i18n";
import { useLocaleFromPath } from "@/lib/use-locale";
import { IconArrowRight, IconCheck, IconLock, IconMinus, IconPlus, IconReturn, IconSample, IconTrash, IconTruck } from "./icons";

export function CartView() {
  const locale = useLocaleFromPath();
  const dict = getDict(locale);
  const { lines, count, totals, coupon, couponValid, applyCoupon, removeCoupon, setQty, removeItem, hydrated } = useCart();
  const [code, setCode] = useState("");
  const [couponMessage, setCouponMessage] = useState<"ok" | "error" | null>(null);

  const progress = Math.min(100, Math.round((totals.subtotalCents / totals.freeShippingThresholdCents) * 100));

  return (
    <section className="wrap py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{dict.nav.cart}</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">{dict.cart.title}</h1>
        </div>
        {hydrated && count > 0 && (
          <p className="text-sm text-muted">
            {count} {count === 1 ? dict.common.panel : dict.common.panels} · {formatM2(cartAreaM2(lines), locale)}
          </p>
        )}
      </div>

      {!hydrated ? (
        <div className="mt-10 h-64 animate-pulse rounded-2xl border border-line bg-panel/40" />
      ) : count === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-[1.75rem] border border-dashed border-line px-6 py-20 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border border-line text-gold">
            <IconSample className="h-7 w-7" />
          </span>
          <h2 className="font-display text-3xl">{dict.cart.empty}</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">{dict.cart.emptyText}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Link href={href(locale, "shop")} className="btn btn-gold">
              {dict.common.shopNow}
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href={href(locale, "simulator")} className="btn btn-outline">
              {dict.common.trySimulator}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* linhas */}
          <div className="space-y-4 lg:col-span-8">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <motion.article
                  key={`${line.productId}:${line.finishId}`}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: "hidden" }}
                  className="card flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <Link
                    href={href(locale, "product", line.product.slug)}
                    className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-ink sm:h-32 sm:w-28"
                  >
                    <Image
                      src={line.finish.thumb}
                      alt={line.finish.name[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, 112px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-2xl leading-tight">
                          <Link href={href(locale, "product", line.product.slug)} className="transition-colors hover:text-gold">
                            {dict.catalog.products[line.productId].name}
                          </Link>
                        </h2>
                        <p className="mt-0.5 text-sm text-muted">
                          {line.finish.name[locale]} · {line.product.widthCm}×{line.product.heightCm} cm ·{" "}
                          {line.product.areaM2.toFixed(2).replace(".", locale === "pt" ? "," : ".")} m²
                        </p>
                        <p className="mt-1 text-xs text-muted/80">
                          {formatEUR(line.unitCents, locale)} {dict.common.perPanel} · {formatEUR(line.unitPerM2Cents, locale)}
                          {dict.common.perM2}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.productId, line.finishId)}
                        className="rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-danger"
                        aria-label={`${dict.common.remove} ${line.finish.name[locale]}`}
                      >
                        <IconTrash className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center rounded-full border border-line bg-ink-2">
                        <button
                          type="button"
                          onClick={() => setQty(line.productId, line.finishId, line.qty - 1)}
                          className="grid h-10 w-10 place-items-center text-muted transition-colors hover:text-gold"
                          aria-label={locale === "pt" ? "Diminuir quantidade" : "Decrease quantity"}
                        >
                          <IconMinus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(line.productId, line.finishId, line.qty + 1)}
                          className="grid h-10 w-10 place-items-center text-muted transition-colors hover:text-gold"
                          aria-label={locale === "pt" ? "Aumentar quantidade" : "Increase quantity"}
                        >
                          <IconPlus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="font-display text-2xl text-gold">{formatEUR(line.lineCents, locale)}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Link href={href(locale, "shop")} className="btn btn-outline btn-sm">
                <IconArrowRight className="h-4 w-4 rotate-180" />
                {dict.cart.continueShopping}
              </Link>
              <Link href={href(locale, "simulator")} className="text-sm font-semibold text-gold underline-offset-4 hover:underline">
                {dict.cart.addAnother}
              </Link>
            </div>
          </div>

          {/* resumo */}
          <aside className="lg:col-span-4">
            <div className="card space-y-5 p-6 lg:sticky lg:top-28">
              <h2 className="font-display text-2xl">{dict.cart.summary}</h2>

              <div>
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
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {coupon && couponValid ? (
                <div className="flex items-center justify-between rounded-xl border border-success/30 bg-success/10 px-3.5 py-2.5 text-xs text-success">
                  <span className="flex items-center gap-2">
                    <IconCheck className="h-4 w-4" />
                    {fill(dict.cart.couponApplied, { code: totals.couponCode ?? coupon })}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setCouponMessage(null);
                    }}
                    className="underline underline-offset-2 hover:text-cream"
                  >
                    {dict.common.remove}
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCouponMessage(applyCoupon(code) ? "ok" : "error");
                  }}
                >
                  <label htmlFor="cart-coupon" className="label">
                    {dict.cart.coupon}
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="cart-coupon"
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value);
                        setCouponMessage(null);
                      }}
                      placeholder={dict.cart.couponPlaceholder}
                      className="field uppercase"
                    />
                    <button type="submit" className="btn btn-soft btn-sm shrink-0">
                      {dict.cart.apply}
                    </button>
                  </div>
                  {couponMessage === "error" && <p className="text-xs text-danger">{dict.cart.couponError}</p>}
                </form>
              )}

              <dl className="space-y-2 text-sm">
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
                <div className="flex items-baseline justify-between border-t border-line pt-3 text-base font-bold">
                  <dt>{dict.common.total}</dt>
                  <dd className="font-display text-3xl font-normal text-gold">{formatEUR(totals.totalCents, locale)}</dd>
                </div>
              </dl>
              <p className="text-[11px] text-muted/80">{dict.common.ivaIncluded}</p>

              <Link href={href(locale, "checkout")} className="btn btn-gold w-full py-4">
                {dict.cart.checkout}
                <IconArrowRight className="h-4 w-4" />
              </Link>

              <div className="space-y-2 border-t border-line pt-4 text-xs text-muted">
                <p className="flex items-center gap-2">
                  <IconLock className="h-4 w-4 text-gold" /> {dict.cart.secure}
                </p>
                <p className="flex items-center gap-2">
                  <IconTruck className="h-4 w-4 text-gold" /> {dict.trust[1].title} · {dict.trust[1].text}
                </p>
                <p className="flex items-center gap-2">
                  <IconReturn className="h-4 w-4 text-gold" /> {dict.trust[3].title}
                </p>
              </div>
              <p className="text-[11px] leading-relaxed text-muted/70">{dict.cart.demoNote}</p>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
