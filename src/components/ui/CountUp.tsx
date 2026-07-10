"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/routing";
import { formatNumber, formatAmount, currencyA11yLabel } from "@/lib/format";
import { RiyalMark } from "@/components/brand/RiyalMark";
import { useInView, useReducedMotion } from "@/lib/hooks";

export function CountUp({
  value,
  locale,
  decimals = 0,
  prefix = "",
  suffix = "",
  currency = false,
  duration = 1200,
}: {
  value: number;
  locale: Locale;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  currency?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {


    if (!inView || reduced) return;
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min((now - start) / duration, 1);

      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value, duration]);

  const fmt = (n: number) =>
    currency
      ? formatAmount(n, locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : formatNumber(n, locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });


  const shown = reduced ? value : display;

  return (
    <span ref={ref}>
      <span
        aria-hidden="true"
        dir={currency ? "ltr" : undefined}
        className={currency ? "inline-flex items-baseline whitespace-nowrap" : undefined}
      >
        {prefix}
        {currency ? <RiyalMark className="me-[0.16em]" /> : null}
        {fmt(shown)}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {fmt(value)}
        {currency ? ` ${currencyA11yLabel(locale)}` : ""}
        {suffix}
      </span>
    </span>
  );
}
