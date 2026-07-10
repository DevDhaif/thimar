import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { BentoGridStage } from "@/components/fx/BentoGridStage";
import { RiyalMark } from "@/components/brand/RiyalMark";
import { BentoTile } from "@/components/bento/BentoTile";
import { PortfolioVisual } from "@/components/bento/PortfolioVisual";
import { AutoInvestVisual } from "@/components/bento/AutoInvestVisual";
import { DistributionsVisual } from "@/components/bento/DistributionsVisual";
import { HalalVisual } from "@/components/bento/HalalVisual";
import { SukukVisual } from "@/components/bento/SukukVisual";
import { RoundUpsVisual } from "@/components/bento/RoundUpsVisual";
import { TrendUp, Coins, Payout, CrescentCheck, PieFraction, Wallet } from "@/components/brand/icons";

export function BentoGrid() {
  const t = useTranslations("bento");
  const locale = useLocale() as Locale;

  return (
    <section id="product" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-6 lg:py-24">
      <header className="max-w-2xl">
        <p className="eyebrow text-mint">{t("sectionEyebrow")}</p>
        <SplitReveal
          text={t("sectionTitle")}
          className="mt-3 text-h2 font-semibold text-text"
        />
        <p className="mt-4 text-lg text-muted">{t("sectionSubtitle")}</p>
      </header>

      <BentoGridStage className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(190px,1fr)] bg-deep/90">
        <BentoTile
          id="portfolio"
          icon={TrendUp}
          title={t("portfolio.title")}
          desc={t("portfolio.desc")}
          className="sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[320px]"
        >
          <div data-dock-target className="h-full">
            <PortfolioVisual locale={locale} valueLabel={t("portfolio.value")} />
          </div>
        </BentoTile>

        <BentoTile
          icon={Coins}
          title={t("autoInvest.title")}
          desc={t("autoInvest.desc")}
          className="sm:col-span-2"
        >
          <AutoInvestVisual locale={locale} />
        </BentoTile>

        <BentoTile icon={Payout} title={t("distributions.title")} desc={t("distributions.desc")}>
          <DistributionsVisual locale={locale} label={t("distributions.notification")} />
        </BentoTile>

        <BentoTile icon={CrescentCheck} title={t("halal.title")} desc={t("halal.desc")}>
          <HalalVisual badge={t("halal.badge")} />
        </BentoTile>

        <BentoTile
          icon={PieFraction}
          title={t("sukuk.title")}
          desc={t.rich("sukuk.desc", { r: () => <RiyalMark /> })}
          className="sm:col-span-2"
        >
          <SukukVisual />
        </BentoTile>

        <BentoTile
          icon={Wallet}
          title={t("roundups.title")}
          desc={t("roundups.desc")}
          className="sm:col-span-2"
        >
          <RoundUpsVisual locale={locale} />
        </BentoTile>
      </BentoGridStage>
    </section>
  );
}
