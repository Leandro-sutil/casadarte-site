"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart-provider";
import { getDict, fill } from "@/lib/dictionaries";
import { computeTotals, formatEUR, type PaymentMethod, type ShippingMethod } from "@/lib/commerce";
import { href, legalHref } from "@/lib/i18n";
import { useLocaleFromPath } from "@/lib/use-locale";
import { IconArrowRight, IconCheck, IconLock, IconShield, IconTruck } from "./icons";

const paymentMethods: PaymentMethod[] = ["card", "mbway", "multibanco"];
const countryKeys = ["PT", "ES", "FR", "DE", "NL", "BE", "IT", "IE", "LU", "AT"] as const;

export function CheckoutForm({ stripeEnabled }: { stripeEnabled: boolean }) {
  const locale = useLocaleFromPath();
  const dict = getDict(locale);
  const c = dict.checkout;
  const { lines, count, totals: cartTotals, coupon, couponValid, hydrated, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    nif: "",
    address: "",
    city: "",
    postal: "",
    country: "PT",
    notes: "",
    method: "standard" as ShippingMethod,
    payment: "card" as PaymentMethod,
    terms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const totals = useMemo(
    () =>
      computeTotals(lines, {
        couponCode: couponValid ? coupon : null,
        country: form.country,
        method: form.method,
      }),
    [lines, coupon, couponValid, form.country, form.method],
  );

  const isPickup = totals.shippingMethod === "pickup";
  const stripeActive = stripeEnabled && form.payment === "card";

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "country" && value !== "PT" && next.method === "pickup") next.method = "standard";
      return next;
    });
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
    setSubmitError(null);
  }

  function validate() {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = dict.common.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = c.errors.email;
    if (form.phone.replace(/\D/g, "").length < 7) next.phone = c.errors.phone;
    if (!isPickup) {
      if (form.address.trim().length < 4) next.address = dict.common.required;
      if (form.city.trim().length < 2) next.city = dict.common.required;
      if (form.postal.trim().length < 4) next.postal = dict.common.required;
    }
    if (!form.terms) next.terms = c.termsError;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          items: lines.map((l) => ({ productId: l.productId, finishId: l.finishId, qty: l.qty })),
          couponCode: couponValid ? coupon : null,
          customer: {
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            nif: form.nif.trim() || undefined,
            address: form.address.trim(),
            city: form.city.trim(),
            postal: form.postal.trim(),
            country: form.country,
            notes: form.notes.trim() || undefined,
          },
          method: totals.shippingMethod,
          paymentMethod: form.payment,
        }),
      });
      const data = (await res.json().catch(() => null)) as { redirectUrl?: string; error?: string } | null;
      if (!res.ok || !data?.redirectUrl) {
        setSubmitError(data?.error || c.errors.generic);
        setSubmitting(false);
        return;
      }
      clearCart();
      await new Promise((r) => setTimeout(r, 120));
      window.location.assign(data.redirectUrl);
    } catch {
      setSubmitError(c.errors.generic);
      setSubmitting(false);
    }
  }

  if (!hydrated) {
    return (
      <div className="wrap py-14">
        <div className="h-72 animate-pulse rounded-2xl border border-line bg-panel/40" />
      </div>
    );
  }

  if (count === 0) {
    return (
      <section className="wrap py-16 sm:py-24">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-[1.75rem] border border-dashed border-line px-6 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border border-line text-gold">
            <IconTruck className="h-7 w-7" />
          </span>
          <h1 className="font-display text-3xl">{dict.cart.empty}</h1>
          <p className="text-sm leading-relaxed text-muted">{dict.cart.emptyText}</p>
          <Link href={href(locale, "shop")} className="btn btn-gold mt-2">
            {dict.common.shopNow}
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="wrap py-10 sm:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow">{dict.brand.tagline}</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">{c.title}</h1>
        <p className="mt-3 text-base text-muted">{c.text}</p>
      </div>

      {!stripeEnabled && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.07] px-4 py-3.5 text-sm text-gold/90">
          <IconShield className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{c.demoBanner}</p>
        </div>
      )}

      <form onSubmit={submit} noValidate className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {/* contacto */}
          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-2xl">{c.steps.contact}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="co-name" className="label">{c.fields.name} *</label>
                <input id="co-name" autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} className="field" aria-invalid={Boolean(errors.name)} placeholder={locale === "pt" ? "Nome e apelido" : "First and last name"} />
                {errors.name && <p className="mt-1.5 text-xs text-danger">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="co-email" className="label">{c.fields.email} *</label>
                <input id="co-email" type="email" autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="field" aria-invalid={Boolean(errors.email)} placeholder="nome@email.com" />
                {errors.email && <p className="mt-1.5 text-xs text-danger">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="co-phone" className="label">{c.fields.phone} *</label>
                <input id="co-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="field" aria-invalid={Boolean(errors.phone)} placeholder="+351 9XX XXX XXX" />
                {errors.phone && <p className="mt-1.5 text-xs text-danger">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* entrega */}
          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-2xl">{c.steps.address}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-6">
              <div className="sm:col-span-4">
                <label htmlFor="co-address" className="label">{c.fields.address} {!isPickup && "*"}</label>
                <input id="co-address" autoComplete="street-address" value={form.address} onChange={(e) => update("address", e.target.value)} className="field" aria-invalid={Boolean(errors.address)} placeholder={locale === "pt" ? "Rua, número, andar" : "Street, number, floor"} />
                {errors.address && <p className="mt-1.5 text-xs text-danger">{errors.address}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="co-postal" className="label">{c.fields.postal} {!isPickup && "*"}</label>
                <input id="co-postal" autoComplete="postal-code" value={form.postal} onChange={(e) => update("postal", e.target.value)} className="field" aria-invalid={Boolean(errors.postal)} placeholder="4000-123" />
                {errors.postal && <p className="mt-1.5 text-xs text-danger">{errors.postal}</p>}
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="co-city" className="label">{c.fields.city} {!isPickup && "*"}</label>
                <input id="co-city" autoComplete="address-level2" value={form.city} onChange={(e) => update("city", e.target.value)} className="field" aria-invalid={Boolean(errors.city)} placeholder="Porto" />
                {errors.city && <p className="mt-1.5 text-xs text-danger">{errors.city}</p>}
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="co-country" className="label">{c.fields.country}</label>
                <select id="co-country" autoComplete="country" value={form.country} onChange={(e) => update("country", e.target.value)} className="field">
                  {countryKeys.map((key) => (
                    <option key={key} value={key} className="bg-ink text-cream">
                      {c.countries[key]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-6">
                <label htmlFor="co-nif" className="label">{c.fields.nif} <span className="normal-case tracking-normal">({dict.common.optional})</span></label>
                <input id="co-nif" value={form.nif} onChange={(e) => update("nif", e.target.value)} className="field" placeholder="123 456 789" inputMode="numeric" />
              </div>
              <div className="sm:col-span-6">
                <label htmlFor="co-notes" className="label">{c.fields.notes} <span className="normal-case tracking-normal">({dict.common.optional})</span></label>
                <textarea id="co-notes" rows={2} value={form.notes} onChange={(e) => update("notes", e.target.value)} className="field resize-y" placeholder={c.fields.notesPlaceholder} />
              </div>
            </div>
          </div>

          {/* envio */}
          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-2xl">{c.steps.shipping}</h2>
            <p className="mt-1 text-xs text-muted">{c.shippingTitle}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => update("method", "standard")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                  totals.shippingMethod === "standard" ? "border-gold bg-gold/[0.07]" : "border-line hover:border-cream/30"
                }`}
                aria-pressed={totals.shippingMethod === "standard"}
              >
                <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${totals.shippingMethod === "standard" ? "border-gold" : "border-line-2"}`}>
                  {totals.shippingMethod === "standard" && <span className="h-2.5 w-2.5 rounded-full bg-gold" />}
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2 text-sm font-bold">
                    {c.shippingOptions.standard.name}
                    <span className="text-gold">
                      {totals.shippingZone === "pt"
                        ? totals.subtotalCents >= 34900 ? c.freeShipping : formatEUR(2990, locale)
                        : totals.subtotalCents >= 69900 ? c.freeShipping : formatEUR(5990, locale)}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs text-muted">{c.shippingOptions.standard.desc}</span>
                </span>
              </button>
              <button
                type="button"
                disabled={form.country !== "PT"}
                onClick={() => update("method", "pickup")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  totals.shippingMethod === "pickup" ? "border-gold bg-gold/[0.07]" : "border-line hover:border-cream/30"
                }`}
                aria-pressed={totals.shippingMethod === "pickup"}
              >
                <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${totals.shippingMethod === "pickup" ? "border-gold" : "border-line-2"}`}>
                  {totals.shippingMethod === "pickup" && <span className="h-2.5 w-2.5 rounded-full bg-gold" />}
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2 text-sm font-bold">
                    {c.shippingOptions.pickup.name}
                    <span className="text-success">{c.freeShipping}</span>
                  </span>
                  <span className="mt-1 block text-xs text-muted">{c.shippingOptions.pickup.desc}</span>
                </span>
              </button>
            </div>
            {isPickup && (
              <p className="mt-3 rounded-xl border border-line bg-ink-2/70 px-4 py-3 text-xs leading-relaxed text-muted">
                {dict.contact.infoAddress} · {dict.contact.infoHours}
              </p>
            )}
          </div>

          {/* pagamento */}
          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-2xl">{c.steps.payment}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {paymentMethods.map((m) => {
                const active = form.payment === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => update("payment", m)}
                    aria-pressed={active}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      active ? "border-gold bg-gold/[0.07]" : "border-line hover:border-cream/30"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className={`text-sm font-bold ${active ? "text-gold" : "text-cream"}`}>{c.paymentOptions[m].name}</span>
                      <span className={`grid h-5 w-5 place-items-center rounded-full border ${active ? "border-gold bg-gold text-ink" : "border-line-2"}`}>
                        {active && <IconCheck className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </span>
                    <span className="mt-1.5 block text-xs leading-snug text-muted">{c.paymentOptions[m].desc}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-ink-2/60 px-4 py-3 text-xs leading-relaxed text-muted">
              <IconLock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {stripeActive ? c.paymentStripeNote : c.paymentDemoNote}
            </p>
          </div>

          {/* termos + submit */}
          <div className="space-y-4">
            <label className="flex items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => update("terms", e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#d2ab73]"
                aria-invalid={Boolean(errors.terms)}
              />
              <span>
                {c.termsBefore}
                <Link href={legalHref(locale, "terms")} target="_blank" className="text-gold underline underline-offset-2">
                  {c.termsLink}
                </Link>
                {c.termsAfter}
              </span>
            </label>
            {errors.terms && <p className="text-xs text-danger">{errors.terms}</p>}
            {submitError && (
              <p className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">{submitError}</p>
            )}
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link href={href(locale, "cart")} className="text-sm text-muted underline-offset-4 hover:text-gold hover:underline">
                ← {c.backToCart}
              </Link>
              <motion.button type="submit" disabled={submitting} whileTap={{ scale: 0.985 }} className="btn btn-gold px-8 py-4 text-base">
                {submitting ? (
                  c.processing
                ) : (
                  <>
                    <IconLock className="h-4 w-4" />
                    {fill(c.payButton, { total: formatEUR(totals.totalCents, locale) })}
                  </>
                )}
              </motion.button>
            </div>
            <p className="flex items-center gap-2 text-xs text-muted sm:justify-end">
              <IconShield className="h-4 w-4 text-gold" /> {c.secure}
            </p>
          </div>
        </div>

        {/* resumo */}
        <aside className="lg:col-span-5">
          <div className="card p-5 sm:p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl">{c.summaryTitle}</h2>
            <ul className="mt-5 space-y-4">
              {lines.map((line) => (
                <li key={`${line.productId}:${line.finishId}`} className="flex gap-3.5">
                  <span className="relative h-20 w-14 shrink-0 overflow-hidden rounded-lg bg-ink ring-1 ring-white/10">
                    <Image src={line.finish.thumb} alt={line.finish.name[locale]} fill sizes="56px" className="object-cover" />
                    <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-bl-lg bg-ink/85 px-1 text-[10px] font-bold text-cream">
                      {line.qty}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-cream">{dict.catalog.products[line.productId].name}</p>
                    <p className="text-xs text-muted">{line.finish.name[locale]}</p>
                    <p className="mt-0.5 text-[11px] text-muted/80">
                      {line.qty} × {formatEUR(line.unitCents, locale)}
                    </p>
                  </div>
                  <span className="text-sm font-bold">{formatEUR(line.lineCents, locale)}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between text-muted">
                <dt>{dict.common.subtotal}</dt>
                <dd className="text-cream">{formatEUR(totals.subtotalCents, locale)}</dd>
              </div>
              {totals.discountCents > 0 && (
                <div className="flex justify-between text-success">
                  <dt>
                    {dict.common.discount} <span className="text-xs">({totals.couponCode})</span>
                  </dt>
                  <dd>−{formatEUR(totals.discountCents, locale)}</dd>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <dt>{dict.common.shipping}</dt>
                <dd className={totals.shippingCents === 0 ? "font-semibold text-success" : "text-cream"}>
                  {totals.shippingCents === 0
                    ? isPickup
                      ? c.shippingOptions.pickup.name
                      : c.freeShipping
                    : formatEUR(totals.shippingCents, locale)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-3 font-bold">
                <dt>{dict.common.total}</dt>
                <dd className="font-display text-3xl font-normal text-gold">{formatEUR(totals.totalCents, locale)}</dd>
              </div>
            </dl>
            <p className="mt-1.5 text-[11px] text-muted/80">
              {dict.common.ivaIncluded} ({formatEUR(totals.vatIncludedCents, locale)})
            </p>

            <div className="mt-5 space-y-2 rounded-xl border border-line bg-ink-2/60 p-4 text-xs text-muted">
              <p className="flex items-center gap-2">
                <IconTruck className="h-4 w-4 text-gold" /> {dict.trust[1].title} · {dict.trust[1].text}
              </p>
              <p className="flex items-center gap-2">
                <IconShield className="h-4 w-4 text-gold" /> {dict.trust[2].title}
              </p>
              <p className="flex items-center gap-2">
                <IconLock className="h-4 w-4 text-gold" /> {c.secure}
              </p>
            </div>
            <AnimatePresence>
              {!stripeEnabled && (
                <p className="mt-4 text-[11px] leading-relaxed text-muted/70">{dict.cart.demoNote}</p>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </form>
    </section>
  );
}
