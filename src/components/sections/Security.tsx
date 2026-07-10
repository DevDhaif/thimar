import { useTranslations } from "next-intl";
import { Reveal } from "@/components/fx/Reveal";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { DataResidency, ShieldCheck, Fingerprint } from "@/components/brand/icons";

const COLS = [
  { key: "residency", icon: DataResidency },
  { key: "custody", icon: ShieldCheck },
  { key: "biometric", icon: Fingerprint },
] as const;

export function Security() {
  const t = useTranslations("security");
  return (
    <section id="security" className="relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-24 ">
        <header className="max-w-2xl">
          <SplitReveal text={t("title")} className="text-h2 font-semibold text-text" />
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-3 bg-deep ">
          {COLS.map((c, i) => (
            <Reveal key={c.key} delay={i * 80} className="h-full">
              <article
                data-spotlight
                className="glass spotlight flex h-full flex-col rounded-card-lg p-7"
              >
                <span className="flex size-12 items-center justify-center rounded-xl border border-glass-b bg-white/[0.03] text-mint">
                  <c.icon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-text">{t(`${c.key}.title`)}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t(`${c.key}.desc`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
