import type { Locale } from "@/i18n/routing";
import { formatAmount, currencyA11yLabel } from "@/lib/format";
import { RiyalMark } from "@/components/brand/RiyalMark";

export function Money({
  value,
  locale,
  decimals = 0,
  prefix = "",
  className = "",
  markClassName = "",
}: {
  value: number;
  locale: Locale;
  decimals?: number;
  prefix?: string;
  className?: string;
  markClassName?: string;
}) {
  const num = formatAmount(value, locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });



  return (
    <span dir="ltr" className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      {prefix}
      <RiyalMark className={`me-[0.16em] ${markClassName}`} />
      {num}
      <span className="sr-only"> {currencyA11yLabel(locale)}</span>
    </span>
  );
}
