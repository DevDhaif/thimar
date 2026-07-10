import type { Locale } from "@/i18n/routing";
import { Money } from "@/components/ui/Money";
import { Payout } from "@/components/brand/icons";

export function DistributionsVisual({
  locale,
  label,
  amount = 340,
}: {
  locale: Locale;
  label: string;
  amount?: number;
}) {
  return (
    <div className="relative">
      <div className="absolute inset-x-3 -top-2 h-10 rounded-xl border border-glass-b bg-white/[0.02]" />
      <div className="absolute inset-x-1.5 -top-1 h-10 rounded-xl border border-glass-b bg-white/[0.03]" />
      <div className="relative flex items-center gap-3 rounded-xl border border-glass-b bg-deep-2/70 px-3 py-2.5" data-payout-card>
        <span className="flex size-8 items-center justify-center rounded-lg bg-mint/12 text-mint">
          <Payout size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted">{label}</p>
          <p className="tnum text-sm font-semibold text-mint">
            <Money value={amount} locale={locale} prefix="+" />
          </p>
        </div>
      </div>
    </div>
  );
}
