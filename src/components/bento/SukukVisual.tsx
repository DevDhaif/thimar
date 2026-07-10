"use client";

import { useRef } from "react";
import { useInView } from "@/lib/hooks";

const SEGMENTS = [
  { pct: 32, color: "var(--color-mint)" },
  { pct: 24, color: "color-mix(in oklab, var(--color-mint) 70%, var(--color-violet))" },
  { pct: 18, color: "var(--color-violet)" },
  { pct: 15, color: "color-mix(in oklab, var(--color-violet) 60%, var(--color-mint-dim))" },
  { pct: 11, color: "var(--color-mint-dim)" },
];

const R = 34;
const C = 2 * Math.PI * R;

export function SukukVisual({ centerLabel = "100%" }: { centerLabel?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);


  const arcs = SEGMENTS.reduce<{ len: number; start: number; color: string }[]>((acc, s) => {
    const len = (s.pct / 100) * C;
    const start = acc.length ? acc[acc.length - 1].start + acc[acc.length - 1].len : 0;
    acc.push({ len, start, color: s.color });
    return acc;
  }, []);

  return (
    <div className="flex items-center gap-4">
      <svg ref={ref} viewBox="0 0 90 90" className="size-24 -rotate-90" aria-hidden>
        <circle cx="45" cy="45" r={R} fill="none" stroke="var(--color-glass-b)" strokeWidth="9" />
        {arcs.map((a, i) => (
          <circle
            key={i}
            cx="45"
            cy="45"
            r={R}
            fill="none"
            stroke={a.color}
            strokeWidth="9"

            strokeDasharray={inView ? `${a.len} ${C - a.len}` : `0 ${C}`}
            strokeDashoffset={-a.start}
            strokeLinecap="butt"
            data-sukuk-seg
            style={{ transitionDelay: `${i * 120}ms` }}
          />
        ))}
      </svg>
      <div>
        <p className="tnum text-2xl font-semibold text-text">{centerLabel}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SEGMENTS.map((s, i) => (
            <span key={i} className="size-2 rounded-full" style={{ background: s.color }} />
          ))}
        </div>
      </div>
    </div>
  );
}
