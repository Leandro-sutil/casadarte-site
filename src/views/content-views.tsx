import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconLock,
  IconMail,
  IconPhone,
  IconReturn,
  IconSample,
  IconShield,
  IconSparkle,
  IconTruck,
} from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-ui";
import { getFinish } from "@/lib/catalog";
import type { Dict } from "@/lib/dictionaries";
import { href, legalHref, type LegalDoc, type Locale } from "@/lib/i18n";
import { textureStyle } from "@/components/wall-scene";

function PageHeader({
  eyebrow,
  title,
  text,
  locale,
}: {
  eyebrow: string;
  title: string;
  text: string;
  locale: Locale;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 bg-[radial-gradient(75%_70%_at_82%_0%,rgba(210,171,115,0.13),transparent_60%)]" />
      <div className="wrap relative py-14 sm:py-20">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function HowView({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = dict.how;
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} text={t.text} locale={locale} />

      <section className="wrap py-16 sm:py-20">
        <Stagger className="grid gap-5 md:grid-cols-2">
          {t.steps.map((step, i) => (
            <StaggerItem key={step.n} className="card relative overflow-hidden p-7 sm:p-8">
              <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] leading-none text-gold/[0.08]">
                {step.n}
              </span>
              <span className="eyebrow eyebrow-plain">{step.n}</span>
              <h2 className="mt-3 font-display text-3xl">{step.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{step.text}</p>
              {i === 0 && (
                <Link href={`${href(locale, "contact")}?assunto=amostra`} className="btn btn-outline btn-sm mt-5">
                  <IconSample className="h-4 w-4" />
                  {dict.common.freeSample}
                </Link>
              )}
              {i === 1 && (
                <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold text-muted">
                  {["Visa", "Mastercard", "MB WAY", "Multibanco"].map((p) => (
                    <span key={p} className="rounded-md border border-line px-2.5 py-1">
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* guia de instalação */}
      <section className="border-y border-line bg-ink-2/60 py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line">
              <div className="absolute inset-0" style={textureStyle(getFinish("amber-oak")!)} />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 1.1%, rgba(0,0,0,0) 2.5%, rgba(0,0,0,0.68) 3.25%, rgba(0,0,0,0.68) 3.85%, rgba(255,255,255,0.12) 4%)",
                }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.1),rgba(0,0,0,0.75))]" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-ink/70 text-gold backdrop-blur">
                  <IconSparkle className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-display text-3xl">{t.videoTitle}</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/75">{t.videoText}</p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">{dict.product.tabs.install}</p>
              <h2 className="mt-3 font-display text-4xl">{locale === "pt" ? "Guia passo a passo" : "Step-by-step guide"}</h2>
            </Reveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {dict.product.installSteps.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.07} className="rounded-2xl border border-line bg-panel/60 p-5">
                  <p className="text-sm font-bold text-gold">{step.title}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-6 flex flex-wrap gap-3">
              <Link href={href(locale, "simulator")} className="btn btn-gold">
                {dict.common.trySimulator}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href={href(locale, "contact")} className="btn btn-outline">
                {t.ctaSecondary}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="wrap py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">{dict.faq.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl">{t.faqTitle}</h2>
            <Link href={href(locale, "shop")} className="btn btn-outline mt-6">
              {t.cta}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={dict.faq.items.slice(0, 4)} defaultOpen={0} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function FaqView({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = dict.faq;
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} text={t.text} locale={locale} />
      <section className="wrap py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FaqAccordion items={t.items} defaultOpen={0} />
          </div>
          <aside className="lg:col-span-4">
            <div className="card space-y-5 p-6 lg:sticky lg:top-28">
              <div>
                <p className="eyebrow eyebrow-plain">{t.eyebrow}</p>
                <h2 className="mt-2 font-display text-3xl">{t.stillTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t.stillText}</p>
              </div>
              <div className="space-y-2.5 text-sm">
                <a href={`mailto:${dict.contact.infoEmail}`} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-gold/50">
                  <IconMail className="h-4 w-4 text-gold" />
                  {dict.contact.infoEmail}
                </a>
                <a href="tel:+351220000000" className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-gold/50">
                  <IconPhone className="h-4 w-4 text-gold" />
                  {dict.contact.infoPhone}
                </a>
                <p className="flex items-center gap-3 px-1 text-xs text-muted">
                  <IconClock className="h-4 w-4 text-gold" />
                  {dict.contact.infoHours}
                </p>
              </div>
              <Link href={href(locale, "contact")} className="btn btn-gold w-full">
                {t.contactCta}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href={href(locale, "simulator")} className="btn btn-outline w-full">
                {dict.common.trySimulator}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export function ShippingView({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = dict.shipping;
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} text={t.text} locale={locale} />
      <section className="wrap py-14 sm:py-20">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl">{t.zonesTitle}</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-panel-2 text-[11px] uppercase tracking-[0.16em] text-gold">
                <tr>
                  <th className="px-5 py-4 font-bold">{t.zoneHeaders.zone}</th>
                  <th className="px-5 py-4 font-bold">{t.zoneHeaders.time}</th>
                  <th className="px-5 py-4 font-bold">{t.zoneHeaders.cost}</th>
                  <th className="px-5 py-4 font-bold">{t.zoneHeaders.free}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-panel/40">
                {t.zones.map((z) => (
                  <tr key={z.zone}>
                    <td className="px-5 py-4 font-semibold text-cream">{z.zone}</td>
                    <td className="px-5 py-4 text-muted">{z.time}</td>
                    <td className="px-5 py-4 text-muted">{z.cost}</td>
                    <td className="px-5 py-4 font-semibold text-gold">{z.free}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Reveal className="card flex items-start gap-4 p-6 sm:p-7">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <IconTruck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-2xl">{t.noteTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.noteText}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="card flex items-start gap-4 p-6 sm:p-7">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <IconShield className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-2xl">{t.damagedTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.damagedText}</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <IconReturn className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-4xl">{t.returnsTitle}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.returnsText}</p>
            <Link href={href(locale, "contact")} className="btn btn-gold mt-6">
              {t.cta}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ol className="space-y-4">
              {t.returnsSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4 rounded-2xl border border-line bg-panel/50 p-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold font-bold text-ink">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-cream/85">{step}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function WarrantyView({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = dict.warranty;
  const cards = [IconShield, IconCheck, IconSparkle, IconLock];
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} text={t.text} locale={locale} />
      <section className="wrap py-14 sm:py-20">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.cards.map((card, i) => {
            const Icon = cards[i] ?? IconShield;
            return (
              <StaggerItem key={card.title} className="card p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-2xl">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <Reveal className="card p-7 sm:p-8">
            <h2 className="font-display text-3xl">{t.processTitle}</h2>
            <ol className="mt-6 space-y-4">
              {t.processSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold font-bold text-ink">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-cream/85">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`${href(locale, "contact")}?assunto=apoio`} className="btn btn-gold">
                {t.cta}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href={legalHref(locale, "terms")} className="btn btn-outline">
                {t.ctaSecondary}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="card p-7 sm:p-8">
            <h2 className="font-display text-3xl">{t.exclusionsTitle}</h2>
            <ul className="mt-6 space-y-4">
              {t.exclusions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function LegalView({ locale, dict, doc }: { locale: Locale; dict: Dict; doc: LegalDoc }) {
  const content = dict.legal[doc];
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 sm:py-16">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">{dict.footer.brandTitle}</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.04] sm:text-5xl">{content.title}</h1>
            <p className="mt-4 text-sm text-muted">{dict.legal.common.updated}</p>
            <p className="mt-4 rounded-xl border border-gold/30 bg-gold/[0.07] px-4 py-3 text-xs leading-relaxed text-gold/90">
              {dict.legal.common.demo}
            </p>
          </Reveal>
        </div>
      </section>
      <section className="wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-12">
        <div className="space-y-9 lg:col-span-8">
          {content.sections.map((section) => (
            <Reveal key={section.title}>
              <h2 className="font-display text-2xl text-cream sm:text-3xl">{section.title}</h2>
              {section.body.map((p) => (
                <p key={p} className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {p}
                </p>
              ))}
            </Reveal>
          ))}
        </div>
        <aside className="lg:col-span-4">
          <div className="card space-y-1 p-5 lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-gold">{locale === "pt" ? "Documentos" : "Documents"}</p>
            {(["terms", "privacy", "cookies", "complaints"] as LegalDoc[]).map((d) => (
              <Link
                key={d}
                href={legalHref(locale, d)}
                className={`block rounded-xl px-4 py-3 text-sm transition-colors ${
                  d === doc ? "bg-gold/10 font-semibold text-gold" : "text-muted hover:bg-white/5 hover:text-cream"
                }`}
              >
                {dict.legal[d].title}
              </Link>
            ))}
            <div className="!mt-4 border-t border-line pt-4">
              <p className="text-xs leading-relaxed text-muted">
                {dict.contact.infoEmail} · {dict.contact.infoPhone}
              </p>
              <Link href={href(locale, "contact")} className="btn btn-outline btn-sm mt-3 w-full">
                {dict.nav.contact}
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
