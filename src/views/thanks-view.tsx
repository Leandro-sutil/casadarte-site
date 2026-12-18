import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconCheck, IconMail, IconPhone, IconPin, IconTruck } from "@/components/icons";
import { formatEUR } from "@/lib/commerce";
import type { Dict } from "@/lib/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import type { Order } from "@/lib/commerce";
import type { StripeSessionSummary } from "@/lib/stripe";

function CheckBadge() {
  return (
    <span className="relative grid h-20 w-20 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
      <span className="absolute inset-0 rounded-full border border-gold/30 animate-ping opacity-30" />
      <IconCheck className="h-9 w-9" strokeWidth={2} />
    </span>
  );
}

export function ThanksView({
  locale,
  dict,
  order,
  session,
}: {
  locale: Locale;
  dict: Dict;
  order: Order | null;
  session?: StripeSessionSummary | null;
}) {
  const t = dict.thanks;

  if (!order && session) {
    return (
      <section className="wrap py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <CheckBadge />
          </div>
          <p className="eyebrow mt-6 justify-center">{t.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">
            {session.name ? t.title.replace("{name}", session.name.split(" ")[0]) : t.eyebrow}
          </h1>
          {session.email && <p className="mt-4 text-muted">{t.text.replace("{email}", session.email)}</p>}
          <div className="card mx-auto mt-8 max-w-md p-6 text-left">
            <div className="flex justify-between py-2 text-sm">
              <span className="text-muted">{t.orderNumber}</span>
              <span className="font-mono font-bold">{session.id.slice(0, 18)}…</span>
            </div>
            <div className="flex justify-between border-t border-line py-2 text-sm">
              <span className="text-muted">{t.payment}</span>
              <span className="font-semibold text-success">
                {session.paid ? t.paid : t.pending}
              </span>
            </div>
            {session.amountTotal != null && (
              <div className="flex justify-between border-t border-line py-2 text-sm">
                <span className="text-muted">{t.totals}</span>
                <span className="font-display text-2xl text-gold">
                  {formatEUR(session.amountTotal, locale)}
                </span>
              </div>
            )}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={href(locale, "shop")} className="btn btn-gold">
              {t.continue}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="wrap py-20 sm:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h1 className="font-display text-4xl">{t.notFoundTitle}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t.notFoundText}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href={href(locale, "home")} className="btn btn-gold">
              {dict.common.backToHome}
            </Link>
            <Link href={href(locale, "contact")} className="btn btn-outline">
              {dict.nav.contact}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const firstName = order.customer.name.split(" ")[0];
  const date = new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-GB", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(order.createdAt));
  const statusLabel =
    order.status === "paid_demo" ? t.paidDemo : order.status === "paid" ? t.paid : t.pending;
  const shippingLabel =
    order.shipping.method === "pickup" ? t.pickupLabel : t.standardLabel;
  const paymentLabel = dict.checkout.paymentOptions[order.payment.method].name;

  return (
    <section className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <CheckBadge />
        </div>
        <p className="eyebrow mt-6 justify-center">{t.eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.05] sm:text-5xl">{t.title.replace("{name}", firstName)}</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
          {t.text.replace("{email}", order.customer.email)}
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted">{t.orderNumber}</p>
                <p className="font-mono text-lg font-bold text-cream">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-muted">{t.date}</p>
                <p className="text-sm text-cream">{date}</p>
              </div>
              <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
                {statusLabel}
              </span>
            </div>

            <ul className="divide-y divide-line px-5 sm:px-6">
              {order.lines.map((line) => (
                <li key={`${line.productId}:${line.finishId}`} className="flex items-center gap-4 py-4">
                  <span className="relative h-20 w-14 shrink-0 overflow-hidden rounded-lg bg-ink ring-1 ring-white/10">
                    <Image src={line.image} alt={line.finishName} fill sizes="56px" className="object-cover" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-cream">{line.productName}</p>
                    <p className="text-xs text-muted">{line.finishName}</p>
                    <p className="mt-0.5 text-[11px] text-muted/80">
                      {line.qty} × {formatEUR(line.unitCents, locale)}
                    </p>
                  </div>
                  <span className="text-sm font-bold">{formatEUR(line.lineCents, locale)}</span>
                </li>
              ))}
            </ul>

            <dl className="space-y-2 border-t border-line px-5 py-5 text-sm sm:px-6">
              <div className="flex justify-between text-muted">
                <dt>{dict.common.subtotal}</dt>
                <dd className="text-cream">{formatEUR(order.totals.subtotalCents, locale)}</dd>
              </div>
              {order.totals.discountCents > 0 && (
                <div className="flex justify-between text-success">
                  <dt>{dict.common.discount} ({order.totals.couponCode})</dt>
                  <dd>−{formatEUR(order.totals.discountCents, locale)}</dd>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <dt>{dict.common.shipping}</dt>
                <dd>{order.totals.shippingCents === 0 ? dict.common.free : formatEUR(order.totals.shippingCents, locale)}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-3 text-base font-bold">
                <dt>{dict.common.total}</dt>
                <dd className="font-display text-3xl font-normal text-gold">{formatEUR(order.totals.totalCents, locale)}</dd>
              </div>
              <p className="text-[11px] text-muted/80">{dict.common.ivaIncluded}</p>
            </dl>
          </div>

          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-2xl">{t.nextTitle}</h2>
            <ol className="mt-4 space-y-3">
              {t.nextSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3.5 text-sm leading-relaxed text-cream/85">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/15 font-bold text-gold">
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="card space-y-4 p-5 sm:p-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold">{t.customer}</p>
              <p className="mt-1 text-sm font-semibold text-cream">{order.customer.name}</p>
              <p className="text-xs text-muted">{order.customer.email}</p>
              <p className="text-xs text-muted">{order.customer.phone}</p>
              {order.customer.nif && <p className="text-xs text-muted">NIF: {order.customer.nif}</p>}
            </div>
            <div className="border-t border-line pt-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold">{t.address}</p>
              {order.shipping.method === "pickup" ? (
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {dict.contact.infoAddress} <br /> ({t.pickupLabel})
                </p>
              ) : (
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {order.customer.address}
                  <br />
                  {order.customer.postal} {order.customer.city}
                  <br />
                  {dict.checkout.countries[order.customer.country as keyof typeof dict.checkout.countries] ?? order.customer.country}
                </p>
              )}
              {order.customer.notes && <p className="mt-2 text-xs text-muted/80">“{order.customer.notes}”</p>}
            </div>
            <div className="grid gap-3 border-t border-line pt-4 text-sm">
              <p className="flex items-center gap-2.5">
                <IconTruck className="h-4 w-4 text-gold" />
                <span className="text-muted">{t.shippingMethod}:</span> <span className="font-semibold">{shippingLabel}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  <span className="text-muted">{t.payment}:</span> <span className="font-semibold">{paymentLabel}</span>
                  <span className="mt-0.5 block font-mono text-xs text-muted">{order.payment.reference}</span>
                </span>
              </p>
            </div>
            {order.payment.demo && (
              <p className="rounded-xl border border-gold/25 bg-gold/[0.06] px-3.5 py-2.5 text-[11px] leading-relaxed text-gold/85">
                {t.paymentNote}
              </p>
            )}
          </div>

          <div className="card p-5 sm:p-6">
            <h3 className="font-display text-xl">{t.help}</h3>
            <p className="mt-1 text-xs text-muted">{t.helpText}</p>
            <div className="mt-4 space-y-2 text-sm">
              <a href={`mailto:${dict.contact.infoEmail}`} className="flex items-center gap-2.5 text-cream transition-colors hover:text-gold">
                <IconMail className="h-4 w-4 text-gold" /> {dict.contact.infoEmail}
              </a>
              <a href="tel:+351220000000" className="flex items-center gap-2.5 text-cream transition-colors hover:text-gold">
                <IconPhone className="h-4 w-4 text-gold" /> {dict.contact.infoPhone}
              </a>
              <p className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {dict.contact.infoAddress}
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            <Link href={href(locale, "shop")} className="btn btn-gold w-full">
              {t.continue}
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href={href(locale, "simulator")} className="btn btn-outline w-full">
              {t.simulator}
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
