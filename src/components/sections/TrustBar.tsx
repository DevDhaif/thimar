import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { CountUp } from "@/components/ui/CountUp";
import { RiyalMark } from "@/components/brand/RiyalMark";
import { BadgeCheck, CrescentCheck, ShieldCheck, Star } from "@/components/brand/icons";

const PARTNERS = ["Amanah Custody", "Rakāz Capital", "Sanam Trust", "Wathiq Bank"];

export function TrustBar() {
  const t = useTranslations("trust");
  const locale = useLocale() as Locale;

  const badges = [
    { icon: BadgeCheck, label: t("license") },
    { icon: ShieldCheck, label: t("custody") },
    { icon: CrescentCheck, label: t("shariah") },
  ];

  return (
    <section aria-label={t("shariah")} className="relative border-y border-glass-b bg-deep-2/40">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
          {badges.map((b) => (
            <span key={b.label} className="inline-flex items-center gap-2">
              <b.icon size={17} className="text-mint" />
              {b.label}
            </span>
          ))}
          <span className="inline-flex items-center gap-2">
            <span className="inline-flex gap-0.5 text-mint">
                <Star  size={14} weight="fill" />
            </span>
            <span className="tnum text-text">4.8</span>
            <span>{t("rating")}</span>
          </span>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Stat
            value={<CountUp value={52000} locale={locale} prefix="+" />}
            label={t("stats.investors.label")}
          />
          <Stat
            value={<CountUp value={1.2} locale={locale} decimals={1} />}
            label={t.rich("stats.aum.label", { r: () => <RiyalMark className="text-muted" /> })}
          />
          <Stat
            value={<CountUp value={87} locale={locale} />}
            label={t.rich("stats.distributions.label", { r: () => <RiyalMark className="text-muted" /> })}
          />
        </dl>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
          <span className="eyebrow text-faint">{t("partnersLabel")}</span>
          {PARTNERS.map((p) => (
            <span key={p} className="text-[0.95rem] font-medium tracking-tight text-muted" dir="ltr">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: React.ReactNode }) {
  return (
    <div className="text-center">
      <dd className="tnum text-4xl font-semibold text-text sm:text-[2.75rem]">{value}</dd>
      <dt className="mt-1.5 text-sm text-muted">{label}</dt>
    </div>
  );
}
