"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { formatAmount, currencyA11yLabel } from "@/lib/format";
import { projectFutureValue, sampleCurve, CALC_DEFAULTS } from "@/lib/projection";
import { useAnimatedNumber } from "@/lib/hooks";
import { Money } from "@/components/ui/Money";
import { SplitReveal } from "@/components/fx/SplitReveal";

const { min, max, step, amount: DEFAULT_AMOUNT, durations, defaultDuration, annualRate } = CALC_DEFAULTS;

export function Calculator() {
  const t = useTranslations("calculator");
  const locale = useLocale() as Locale;
  const sliderId = useId();

  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [years, setYears] = useState<number>(defaultDuration);

  const { fv, contributions, returns } = useMemo(
    () => projectFutureValue(amount, years, annualRate),
    [amount, years],
  );
  const curve = useMemo(() => sampleCurve(amount, years, annualRate), [amount, years]);


  const animFv = useAnimatedNumber(fv);
  const animContrib = useAnimatedNumber(contributions);
  const animReturns = useAnimatedNumber(returns);

  const pct = ((amount - min) / (max - min)) * 100;
  const returnsShare = fv > 0 ? (returns / fv) * 100 : 0;

  return (
    <section id="calculator" className="relative scroll-mt-24 ">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-24 ">
        <header className="mx-auto max-w-2xl text-center">
          <SplitReveal text={t("title")} className="text-h2 font-semibold text-text" />
        </header>

        <div className="bg-deep-2/90 mt-12 grid gap-10 rounded-card-lg p-6 sm:p-9 md:grid-cols-2 md:gap-14 ">
          <div className="flex flex-col justify-center gap-9">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor={sliderId} className="text-sm text-muted">
                  {t("amountLabel")}
                </label>
                <span className="tnum text-xl font-semibold text-text">
                  <Money value={amount} locale={locale} />
                </span>
              </div>

              <div className="relative mt-4 h-6">
                <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/10" />
                <div
                  className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-mint"
                  style={{ insetInlineStart: 0, width: `${pct}%` }}
                />
                <div
                  aria-hidden
                  className="absolute top-1/2 size-5 -translate-y-1/2 rounded-full border-2 border-deep bg-mint shadow-md shadow-mint/30"
                  style={{ insetInlineStart: `calc(${pct}% - 10px)` }}
                />
                <input
                  id={sliderId}
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  aria-valuetext={`${formatAmount(amount, locale)} ${currencyA11yLabel(locale)}`}
                  className="absolute inset-0 w-full cursor-pointer opacity-0"
                />
              </div>
              <div className="tnum mt-2 flex justify-between text-xs text-faint">
                <span>
                  <Money value={min} locale={locale} />
                </span>
                <span>
                  <Money value={max} locale={locale} />
                </span>
              </div>
            </div>

            <div>
              <span className="text-sm text-muted">{t("durationLabel")}</span>
              <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label={t("durationLabel")}>
                {durations.map((d) => {
                  const active = d === years;
                  return (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setYears(d)}
                      className={`tnum h-11 rounded-xl border text-sm font-medium transition-colors ${
                        active
                          ? "border-mint/50 bg-mint/15 text-mint"
                          : "border-glass-b text-muted hover:border-mint/30 hover:text-text"
                      }`}
                    >
                      {d} {d === 1 ? t("yearss") : t("yearsss") } 
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-glass-b pt-8 md:border-s md:border-t-0 md:ps-14 md:pt-0">
            <div>
              <p className="eyebrow text-muted">{t("resultLabel")}</p>
              <p
                className="tnum mt-2 text-5xl font-semibold text-text sm:text-[3.5rem]"
                data-calc-result
              >
                <Money value={Math.round(animFv)} locale={locale} />
              </p>

              <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-mint-dim to-mint transition-[width] duration-500 ease-[var(--ease-out)]"
                  style={{ width: `${100 - returnsShare}%` }}
                />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted">{t("contributionsLabel")}</dt>
                  <dd className="tnum mt-0.5 font-semibold text-text">
                    <Money value={Math.round(animContrib)} locale={locale} />
                  </dd>
                </div>
                <div className="text-end">
                  <dt className="text-muted">{t("returnsLabel")}</dt>
                  <dd className="tnum mt-0.5 font-semibold text-mint">
                    <Money value={Math.round(animReturns)} locale={locale} prefix="+" />
                  </dd>
                </div>
              </dl>
            </div>

            <CalcChart target={curve} />

            <div>
              <p className="text-xs text-muted">{t("assumption")}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{t("disclaimer")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CalcChart({ target }: { target: number[] }) {
  const w = 320;
  const h = 96;
  const pad = 2;

  const [displayed, setDisplayed] = useState<number[]>(target);
  const fromRef = useRef<number[]>(target);
  const rafRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = fromRef.current;
    if (reduced || from.length !== target.length) {
      fromRef.current = target;
      setDisplayed(target);
      return;
    }
    let start = 0;
    const dur = 550;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayed(from.map((v, i) => v + (target[i] - v) * eased));
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
      else fromRef.current = target;
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target]);


  const maxV = Math.max(...displayed, ...target, 1);
  const stepX = (w - pad * 2) / (displayed.length - 1);
  const pts = displayed.map((v, i) => {
    const x = pad + i * stepX;
    const y = pad + (h - pad * 2) * (1 - Math.min(v / maxV, 1));
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${h} L${pts[0][0].toFixed(1)} ${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="calc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#calc-fill)" data-calc-area />
      <path
        d={line}
        fill="none"
        stroke="var(--color-mint)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        data-calc-line
      />
    </svg>
  );
}
