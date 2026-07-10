import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { HeroCard } from "@/components/brand/HeroCard";
import { HeroStage } from "@/components/fx/HeroStage";
import { RiyalMark } from "@/components/brand/RiyalMark";
import { BadgeCheck, ArrowUpRight } from "@/components/brand/icons";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale() as Locale;

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -z-0 h-[42rem] w-[42rem] rounded-full opacity-60 blur-[100px]"
        style={{
          insetInlineEnd: "-6rem",
          top: "-6rem",
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-mint) 22%, transparent), transparent 65%)",
        }}
      />

      <HeroStage className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-6 md:min-h-[84vh] md:grid-cols-2 md:gap-10 md:pt-24 lg:pb-20">
        <div className="max-w-xl">
          <span
            data-hero-item
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-text/90"
          >
            <BadgeCheck size={16} className="text-mint" />
            {t("eyebrow")}
          </span>

          <h1 data-hero-item className="display mt-6 text-balance text-text">
            {t.rich("title", { r: () => <RiyalMark heightEm={0.62} className="mx-[0.05em] text-mint" /> })}
          </h1>

          <p data-hero-item className="mt-6 max-w-md text-lg leading-relaxed text-muted text-pretty">
            {t("subtitle")}
          </p>

          <div data-hero-item className="mt-9 flex flex-wrap items-center gap-3">
            <Button as="a" href="#cta" size="lg">
              {t("ctaPrimary")}
              <ArrowUpRight size={18} className="dir-flip" />
            </Button>
            <Button as="a" href="#how" size="lg" variant="glass">
              {t("ctaSecondary")}
            </Button>
          </div>
        </div>

        <HeroCard
          locale={locale}
          cardLabels={{
            title: t("cardLabel"),
            balanceLabel: t("cardBalanceLabel"),
            change: t("cardChange"),
            holder: t("cardHolder"),
          }}
        />
      </HeroStage>
    </section>
  );
}
