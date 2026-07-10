import type { Locale } from "@/i18n/routing";
import { sparkPath } from "@/lib/spark";
import { Money } from "@/components/ui/Money";
import { LogoMark } from "./ThimarLogo";

const SERIES = [6, 11, 9, 17, 22, 20, 30, 37, 34, 46, 54, 64];

export function ThimarCard({
  locale,
  balance = 128540,
  changePct = 18.4,
  labels,
  className,
}: {
  locale: Locale;
  balance?: number;
  changePct?: number;
  labels: { title: string; balanceLabel: string; change: string; holder: string };
  className?: string;
}) {
  const w = 300;
  const h = 84;
  const { line, area, last } = sparkPath(SERIES, w, h, 2);

  return (
    <div
      data-thimar-card
      className={`glass relative aspect-[1.58/1] w-full max-w-[420px] overflow-hidden rounded-card-lg p-6 shadow-2xl shadow-black/50 ${className ?? ""}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, var(--color-violet) 20%, transparent), transparent 58%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-card-lg"
        style={{
          padding: "1px",
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--color-mint) 55%, transparent), transparent 40%, color-mix(in oklab, var(--color-violet) 45%, transparent))",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <LogoMark size={26} className="text-text" />
            <span className="text-sm font-medium text-text/90">{labels.title}</span>
          </div>
          <div
            aria-hidden
            className="h-6 w-9 rounded-md border border-glass-b bg-gradient-to-br from-mint/30 to-violet/20"
          />
        </div>

        <div>
          <p className="eyebrow text-muted">{labels.balanceLabel}</p>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="tnum text-3xl font-semibold text-text">
              <Money value={balance} locale={locale} />
            </span>
            <span className="tnum inline-flex items-center gap-1 text-sm font-medium text-mint">
              ▲ {changePct}%
            </span>
          </div>
          <p className="mt-0.5 text-xs text-muted">{labels.change}</p>
        </div>

        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="mt-2 h-16 w-full sm:h-14"
          role="img"
          aria-label={labels.title}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="thimar-card-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.42" />
              <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#thimar-card-fill)" />
          <path
            d={line}
            fill="none"
            stroke="var(--color-mint)"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            data-card-spark
            style={{ filter: "drop-shadow(0 0 3px rgba(61,245,166,0.5))" }}
          />
          <circle cx={last[0]} cy={last[1]} r={3.5} fill="var(--color-mint)" />
          <circle cx={last[0]} cy={last[1]} r={3.5} fill="none" stroke="var(--color-mint)" strokeWidth={1.5} className="thimar-pulse" />
        </svg>

        <p className="text-[0.7rem] uppercase tracking-wider text-faint">{labels.holder}</p>
      </div>
    </div>
  );
}
