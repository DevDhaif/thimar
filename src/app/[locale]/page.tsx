import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { JsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { PageAtmosphere } from "@/components/fx/PageAtmosphere";
import { SpotlightProvider } from "@/components/fx/SpotlightProvider";
import { DisclaimerBadge } from "@/components/layout/DisclaimerBadge";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { BentoGrid } from "@/components/sections/BentoGrid";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Calculator } from "@/components/sections/Calculator";
import { Faq } from "@/components/sections/Faq";
import { Security } from "@/components/sections/Security";
import { FinalCta } from "@/components/sections/FinalCta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const tMeta = await getTranslations("meta");
  const tFaq = await getTranslations("faq");
  const faqItems = tFaq.raw("items") as { q: string; a: string }[];

  return (
    <>
      <JsonLd locale={locale as Locale} description={tMeta("description")} />
      <FaqJsonLd items={faqItems} />
      <PageAtmosphere />
      <SpotlightProvider />
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-deep"
      >
        {t("skipToContent")}
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <BentoGrid />
        <HowItWorks />
        <Calculator />
        <Faq />
        <Security />
        <FinalCta />
      </main>
      <SiteFooter />
      <DisclaimerBadge />
    </>
  );
}
