import type { Locale } from "@/i18n/routing";
import { sparkPath } from "@/lib/spark";
import { Money } from "@/components/ui/Money";
import { LogoMark } from "./ThimarLogo";

const SERIES = [22, 26, 24, 30, 28, 35, 40, 38, 46, 52];

export function PhoneMockup({
  locale,
  labels,
  screen = "portfolio",
  className = "",
}: {
  locale: Locale;
  labels: { balance: string; portfolio: string };
  screen?: "verify" | "deposit" | "portfolio";
  className?: string;
}) {
  const { line, area, last } = sparkPath(SERIES, 240, 90, 4);

  return (
    <div
      data-phone
      className={`relative aspect-[9/19] w-[260px] rounded-[2.75rem] border border-glass-b bg-deep-2 p-2.5 shadow-2xl shadow-black/50 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-gradient-to-b from-deep-2 to-deep">
        <div className="absolute inset-x-0 top-0 z-10 flex justify-center pt-2">
          <div className="h-5 w-24 rounded-full bg-black/60" />
        </div>

        <div className="flex h-full flex-col gap-4 px-5 pb-6 pt-10" data-screen={screen}>
          <div className="flex items-center justify-between">
            <LogoMark size={22} className="text-text" />
            <span className="size-7 rounded-full bg-white/[0.06]" />
          </div>

          <div>
            <p className="text-[0.65rem] uppercase tracking-wide text-muted">{labels.balance}</p>
            <p className="tnum mt-1 text-2xl font-semibold text-text">
              <Money value={128540} locale={locale} />
            </p>
            <p className="tnum mt-0.5 text-xs text-mint">▲ 18.4%</p>
          </div>

          <svg viewBox="0 0 240 90" className="h-20 w-full" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="phone-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={area} fill="url(#phone-fill)" />
            <path d={line} fill="none" stroke="var(--color-mint)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={last[0]} cy={last[1]} r={3} fill="var(--color-mint)" />
          </svg>

          <div className="mt-auto space-y-2.5">
            {[
              { n: locale === "ar" ? "صكوك حكومية" : "Gov. Sukuk", v: 62 },
              { n: locale === "ar" ? "صندوق مرابحة" : "Murabaha Fund", v: 24 },
              { n: locale === "ar" ? "صكوك شركات" : "Corp. Sukuk", v: 14 },
            ].map((h) => (
              <div key={h.n} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-muted">
                  <span className="size-2 rounded-full bg-mint/70" />
                  {h.n}
                </span>
                <span className="tnum text-text/80">{h.v}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
