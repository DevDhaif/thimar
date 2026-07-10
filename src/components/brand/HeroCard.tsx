"use client";

import type { Locale } from "@/i18n/routing";
import { ThimarCard } from "@/components/brand/ThimarCard";
import { TiltCard } from "@/components/fx/TiltCard";

export function HeroCard({
  locale,
  cardLabels,
}: {
  locale: Locale;
  cardLabels: { title: string; balanceLabel: string; change: string; holder: string };
}) {
  return (
    <div className="flex justify-center md:justify-end" style={{ perspective: "1200px" }}>
      <div data-hero-item className="w-full max-w-[420px]">
        <TiltCard>
          <ThimarCard locale={locale} labels={cardLabels} />
        </TiltCard>
      </div>
    </div>
  );
}
