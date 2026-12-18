"use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/catalog";
import { getDict } from "@/lib/dictionaries";
import { href, legalHref } from "@/lib/i18n";
import { useLocaleFromPath } from "@/lib/use-locale";
import { IconArrowRight, IconCheck, IconClock, IconMail, IconPhone, IconPin } from "./icons";
import { Logo } from "./header";

export function Footer() {
  const locale = useLocaleFromPath();
  const dict = getDict(locale);
  const [subscribed, setSubscribed] = useState(false);

  const helpLinks = [
    { label: dict.footer.links.how, href: href(locale, "how") },
    { label: dict.footer.links.simulator, href: href(locale, "simulator") },
    { label: dict.footer.links.inspiration, href: href(locale, "inspiration") },
    { label: dict.footer.links.faq, href: href(locale, "faq") },
    { label: dict.footer.links.shipping, href: href(locale, "shipping") },
    { label: dict.footer.links.warranty, href: href(locale, "warranty") },
    { label: dict.footer.links.contact, href: href(locale, "contact") },
  ];

  const legalLinks = [
    { label: dict.legal.terms.title, href: legalHref(locale, "terms") },
    { label: dict.legal.privacy.title, href: legalHref(locale, "privacy") },
    { label: dict.legal.cookies.title, href: legalHref(locale, "cookies") },
    { label: dict.legal.complaints.title, href: legalHref(locale, "complaints") },
  ];

  return (
    <footer className="relative mt-24 border-t border-line bg-ink-2">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo locale={locale} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{dict.footer.about}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-line px-3 py-1 text-[11px] text-muted">{dict.footer.madeIn}</span>
            <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] text-gold">B-s1, d0</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">{dict.footer.shopTitle}</h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {products.map((p) => (
                <li key={p.id}>
                  <Link href={href(locale, "product", p.slug)} className="transition-colors hover:text-cream">
                    {dict.catalog.products[p.id].name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={href(locale, "shop")} className="transition-colors hover:text-cream">
                  {dict.common.viewAll}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">{dict.footer.helpTitle}</h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {helpLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">{dict.footer.contactTitle}</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex gap-2.5">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{dict.contact.infoAddress}</span>
              </li>
              <li className="flex gap-2.5">
                <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${dict.contact.infoEmail}`} className="hover:text-cream">
                  {dict.contact.infoEmail}
                </a>
              </li>
              <li className="flex gap-2.5">
                <IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href="tel:+351220000000" className="hover:text-cream">
                  {dict.contact.infoPhone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{dict.contact.infoHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h3 className="mb-3 font-display text-2xl">{dict.home.newsletter.title}</h3>
          <p className="mb-4 text-sm leading-relaxed text-muted">{dict.home.newsletter.text}</p>
          {subscribed ? (
            <p className="flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
              <IconCheck className="h-4 w-4" /> {dict.home.newsletter.ok}
            </p>
          ) : (
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <input
                type="email"
                required
                placeholder={dict.home.newsletter.placeholder}
                aria-label={dict.home.newsletter.placeholder}
                className="field !py-2.5 text-sm"
              />
              <button type="submit" className="btn btn-gold btn-sm shrink-0" aria-label={dict.home.newsletter.button}>
                <IconArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-4 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-cream">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" aria-label={dict.footer.paymentsLabel}>
            {["Visa", "Mastercard", "MB WAY", "Multibanco", "Stripe"].map((p) => (
              <span key={p} className="rounded-md border border-line bg-panel px-2.5 py-1 text-[10px] font-bold tracking-wide text-cream/80">
                {p}
              </span>
            ))}
          </div>
        </div>
        <div className="wrap flex flex-col gap-1 border-t border-line/60 py-5 text-[11px] text-muted/70 sm:flex-row sm:justify-between">
          <span>{dict.footer.rights.replace("{year}", String(new Date().getFullYear()))}</span>
          <span>{dict.footer.demoNote}</span>
        </div>
      </div>
    </footer>
  );
}
