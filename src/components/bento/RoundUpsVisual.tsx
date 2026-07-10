"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/routing";
import { Money } from "@/components/ui/Money";
import { useInView, useReducedMotion } from "@/lib/hooks";
import { ArrowUpRight } from "@/components/brand/icons";

const PAIRS = [
  [4.5, 5],
  [12.3, 13],
  [37.8, 38],
  [89.75, 90],
] as const;

export function RoundUpsVisual({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false });
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return;
    const id = setInterval(() => setI((v) => (v + 1) % PAIRS.length), 2600);
    return () => clearInterval(id);
  }, [reduced, inView]);

  const [spent, rounded] = PAIRS[i];
  const diff = rounded - spent;

  return (
    <div ref={ref} className="flex items-center gap-3">
      <div
        key={i}
        className="tnum flex items-center gap-2 rounded-xl border border-glass-b bg-white/[0.02] px-3 py-2 [animation:roundup-in_.5s_var(--ease-out)]"
        dir="ltr"
      >
        <span className="text-muted line-through decoration-muted/50">
          <Money value={spent} locale={locale} decimals={2} />
        </span>
        <ArrowUpRight size={16} className="text-mint dir-flip" />
        <span className="font-semibold text-text">
          <Money value={rounded} locale={locale} decimals={2} />
        </span>
      </div>
      <span className="tnum rounded-full bg-mint/10 px-2.5 py-1 text-xs font-medium text-mint">
        <Money value={diff} locale={locale} decimals={2} prefix="+" />
      </span>
    </div>
  );
}
