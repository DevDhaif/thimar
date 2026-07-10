import type { Locale } from "@/i18n/routing";

const numberingSystem = "latn";

function localeTag(locale: Locale): string {
  return locale === "ar" ? "ar-SA" : "en-SA";
}

export function formatAmount(
  value: number,
  locale: Locale,
  opts: Intl.NumberFormatOptions = {},
): string {
  return new Intl.NumberFormat(localeTag(locale), {
    numberingSystem,
    maximumFractionDigits: 0,
    ...opts,
  }).format(value);
}

export function currencyA11yLabel(locale: Locale): string {
  return locale === "ar" ? "ريال سعودي" : "Saudi Riyal";
}

export function formatNumber(
  value: number,
  locale: Locale,
  opts: Intl.NumberFormatOptions = {},
): string {
  return new Intl.NumberFormat(localeTag(locale), {
    numberingSystem,
    ...opts,
  }).format(value);
}

export function formatCompact(value: number, locale: Locale): string {
  return new Intl.NumberFormat(localeTag(locale), {
    numberingSystem,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
