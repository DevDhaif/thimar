"use client";

import { useRef } from "react";
import type { Locale } from "@/i18n/routing";
import { sparkPath } from "@/lib/spark";
import { useInView } from "@/lib/hooks";
import { CountUp } from "@/components/ui/CountUp";

const SERIES = [20, 24, 22, 28, 26, 33, 31, 30, 38, 42, 40, 48, 52, 58];

export function PortfolioVisual({
  locale,
  valueLabel,
  value = 128540,
}: {
  locale: Locale;
  valueLabel: string;
  value?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const w = 520;
  const h = 150;
  const { line, area, last } = sparkPath(SERIES, w, h, 4);

  return (
    <div className="flex h-full flex-col justify-end">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-muted">{valueLabel}</p>
          <p className="tnum mt-1 text-3xl font-semibold text-text sm:text-4xl">
            <CountUp value={value} locale={locale} currency />
          </p>
        </div>
        <span className="tnum inline-flex items-center gap-1 rounded-full bg-mint/10 px-2.5 py-1 text-sm font-medium text-mint">
          ▲ 18.4%
        </span>
      </div>

      <svg
        ref={ref}
        viewBox={`0 0 ${w} ${h}`}
        className="h-28 w-full sm:h-36"
        preserveAspectRatio="none"
        role="img"
        aria-label={valueLabel}
      >
        <defs>
          <linearGradient id="portfolio-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#portfolio-fill)" opacity={inView ? 1 : 0} style={{ transition: "opacity 1.2s var(--ease-out)" }} />
        <path
          d={line}
          fill="none"
          stroke="var(--color-mint)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          data-spark-line
          className={inView ? "is-drawn" : ""}
        />
        <circle cx={last[0]} cy={last[1]} r={4} fill="var(--color-mint)" opacity={inView ? 1 : 0} style={{ transition: "opacity .3s 1.2s" }} />
        <circle cx={last[0]} cy={last[1]} r={4} fill="none" stroke="var(--color-mint)" strokeWidth={1.5} className="thimar-pulse" opacity={inView ? 1 : 0} />
      </svg>
    </div>
  );
}
