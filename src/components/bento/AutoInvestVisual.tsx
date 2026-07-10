import type { Locale } from "@/i18n/routing";
import { Money } from "@/components/ui/Money";

export function AutoInvestVisual({ locale, amount = 500 }: { locale: Locale; amount?: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="tnum text-sm text-muted">
        <span className="text-text">
          <Money value={amount} locale={locale} />
        </span>
        <span className="mx-1">/</span>
        <span>{locale === "ar" ? "شهريًا" : "mo"}</span>
      </div>

      <svg viewBox="0 0 80 72" className="h-20 w-20" aria-hidden>
        <circle cx="40" cy="12" r="6" fill="var(--color-mint)" data-coin opacity="0.9" />
        <path
          d="M22 30h36l-3 30a6 6 0 0 1-6 5H31a6 6 0 0 1-6-5l-3-30Z"
          fill="color-mix(in oklab, var(--color-mint) 8%, transparent)"
          stroke="var(--color-glass-b)"
          strokeWidth="1.5"
        />
        <rect x="19" y="26" width="42" height="6" rx="3" fill="var(--color-glass-b)" />
        <ellipse cx="40" cy="58" rx="13" ry="4" fill="var(--color-mint-dim)" opacity="0.8" />
        <ellipse cx="40" cy="53" rx="13" ry="4" fill="var(--color-mint-dim)" opacity="0.6" />
      </svg>
    </div>
  );
}
