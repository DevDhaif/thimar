import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { PhoneMockup } from "@/components/brand/PhoneMockup";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { StepsScrub } from "@/components/fx/StepsScrub";
import { Parallax } from "@/components/fx/Parallax";
import { RiyalMark } from "@/components/brand/RiyalMark";
import { Nafath, Wallet, TrendUp } from "@/components/brand/icons";

const STEPS = [
  { key: "verify", icon: Nafath },
  { key: "deposit", icon: Wallet },
  { key: "grow", icon: TrendUp },
] as const;

export function HowItWorks() {
  const t = useTranslations("how");
  const tHero = useTranslations("hero");
  const locale = useLocale() as Locale;

  return (
    <section id="how" className="scroll-mt-24 border-y border-glass-b bg-deep-2/30">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 md:grid-cols-2 lg:py-24">
        <Parallax y={-38} className="flex justify-center md:justify-start">
          <PhoneMockup
            locale={locale}
            labels={{ balance: tHero("cardBalanceLabel"), portfolio: tHero("cardLabel") }}
          />
        </Parallax>

        <div>
          <SplitReveal text={t("title")} className="text-h2 font-semibold text-text" />

          <StepsScrub className="relative mt-10">
            <span
              aria-hidden
              className="absolute top-5 h-[calc(100%-2.5rem)] w-px bg-glass-b"
              style={{ insetInlineStart: "1.375rem" }}
            />
            <span
              data-steps-progress
              aria-hidden
              className="absolute top-5 h-[calc(100%-2.5rem)] w-px origin-top bg-gradient-to-b from-mint to-mint/40"
              style={{ insetInlineStart: "1.375rem" }}
            />

            <ol className="space-y-8">
              {STEPS.map((s, i) => (
                <li data-step key={s.key} className="relative flex gap-5">
                  <span
                    data-step-marker
                    className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-glass-b bg-deep text-mint"
                  >
                    <s.icon size={20} />
                  </span>
                  <div className="pt-1">
                    <div className="flex items-center gap-2.5">
                      <span className="tnum text-sm font-medium text-mint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-lg font-semibold text-text">{t(`steps.${s.key}.title`)}</h3>
                    </div>
                    <p className="mt-1.5 text-muted">
                      {s.key === "deposit"
                        ? t.rich(`steps.${s.key}.desc`, { r: () => <RiyalMark /> })
                        : t(`steps.${s.key}.desc`)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </StepsScrub>
        </div>
      </div>
    </section>
  );
}
