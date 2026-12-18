import { Simulator } from "@/components/simulator";
import { IconCheck, IconReturn, IconSample, IconShield, IconTruck } from "@/components/icons";
import { Reveal } from "@/components/motion-ui";
import type { Dict } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

const icons = [IconSample, IconTruck, IconShield, IconReturn];

export function SimulatorView({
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
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_15%_0%,rgba(210,171,115,0.14),transparent_60%),radial-gradient(50%_60%_at_95%_30%,rgba(138,90,59,0.14),transparent_60%)]" />
        <div className="wrap relative py-12 sm:py-16">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.02] sm:text-6xl">{t.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t.text}</p>
            <p className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
              <IconCheck className="h-4 w-4" />
              {t.cute}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wrap py-10 sm:py-14">
        <Simulator locale={locale} dict={dict} initialEstilo={initialEstilo} initialFinishId={initialFinishId} />
      </section>

      <section className="border-y border-line bg-ink-2/60">
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-9 lg:grid-cols-4">
          {dict.trust.map((item, i) => {
            const Icon = icons[i] ?? IconCheck;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="wrap py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{dict.faq.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl">{t.tipTitle}</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {dict.how.steps.slice(0, 3).map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08} className="card p-6">
              <span className="font-display text-4xl text-gold/80">{step.n}</span>
              <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
