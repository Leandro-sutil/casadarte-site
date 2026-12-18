import { ContactForm } from "@/components/contact-form";
import { IconClock, IconMail, IconPhone, IconPin, IconWhatsapp } from "@/components/icons";
import { Reveal } from "@/components/motion-ui";
import { getFinish } from "@/lib/catalog";
import type { Dict } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

const subjectKeys = ["orcamento", "amostra", "encomenda", "apoio", "outro"] as const;

export function ContactView({
  locale,
  dict,
  subject,
  finishId,
}: {
  locale: Locale;
  dict: Dict;
  subject?: string;
  finishId?: string;
}) {
  const t = dict.contact;
  const defaultSubject = subjectKeys.includes(subject as (typeof subjectKeys)[number])
    ? (subject as (typeof subjectKeys)[number])
    : "orcamento";
  const finish = finishId ? getFinish(finishId) : undefined;
  const defaultMessage = finish
    ? locale === "pt"
      ? `Olá! Gostaria de pedir uma amostra grátis do acabamento ${finish.name.pt}. Obrigado.`
      : `Hello! I would like to request a free sample of the ${finish.name.en} finish. Thank you.`
    : "";

  const waText = encodeURIComponent(
    locale === "pt" ? "Olá CasaDarte! Gostaria de saber mais sobre os vossos painéis de parede." : "Hello CasaDarte! I would like to know more about your wall panels.",
  );

  const info = [
    { Icon: IconPin, label: t.infoAddressLabel, value: t.infoAddress, href: undefined },
    { Icon: IconMail, label: t.infoEmailLabel, value: t.infoEmail, href: `mailto:${t.infoEmail}` },
    { Icon: IconPhone, label: t.infoPhoneLabel, value: t.infoPhone, href: "tel:+351220000000" },
    { Icon: IconClock, label: t.infoHoursLabel, value: t.infoHours, href: undefined },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-[radial-gradient(75%_70%_at_80%_0%,rgba(210,171,115,0.13),transparent_60%)]" />
        <div className="wrap relative py-14 sm:py-20">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.02] sm:text-6xl">{t.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t.text}</p>
          </Reveal>
        </div>
      </section>

      <section className="wrap grid gap-8 py-14 sm:py-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="card p-6 sm:p-8">
            <ContactForm locale={locale} dict={dict} defaultSubject={defaultSubject} defaultMessage={defaultMessage} />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="space-y-5">
            <div className="card p-6 sm:p-7">
              <h2 className="font-display text-3xl">{t.infoTitle}</h2>
              <ul className="mt-5 space-y-4">
                {info.map(({ Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-cream transition-colors hover:text-gold">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-cream">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/351910000000?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold mt-6 w-full"
              >
                <IconWhatsapp className="h-5 w-5" />
                {t.whatsappCta}
              </a>
            </div>

            {/* mapa ilustrativo */}
            <div className="relative h-52 overflow-hidden rounded-2xl border border-line bg-ink-2">
              <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(244,238,229,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(244,238,229,0.5)_1px,transparent_1px)] [background-size:36px_36px]" />
              <div className="absolute left-[28%] top-0 h-full w-2 rotate-[24deg] bg-gold/20" />
              <div className="absolute left-0 top-[58%] h-1.5 w-full -rotate-[8deg] bg-gold/15" />
              <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_55%_45%,rgba(210,171,115,0.22),transparent_70%)]" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold bg-ink/80 text-gold shadow-[0_0_0_8px_rgba(210,171,115,0.12)]">
                  <IconPin className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-bold text-cream">Porto · Portugal</p>
                <p className="text-xs text-muted">{t.infoAddress}</p>
              </div>
            </div>
            <p className="text-center text-[11px] leading-relaxed text-muted/70">{t.demoNote}</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
