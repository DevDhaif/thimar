"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, Link } from "@/i18n/navigation";
import { Globe } from "@/components/brand/icons";

export function LocaleSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const other = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      aria-label={t("toggleLocale")}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-glass-b px-3 text-sm text-text/90 transition-colors hover:border-mint/40 hover:text-text ${className ?? ""}`}
    >
      <Globe size={16} className="text-muted" />
      {t("toggleLocale")}
    </Link>
  );
}
