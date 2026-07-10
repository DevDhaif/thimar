import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { SITE } from "@/lib/site";
import { ThimarLogo } from "@/components/brand/ThimarLogo";
import { GithubLogo, LinkedinLogo } from "@/components/brand/icons";

const COLUMNS = [
  { key: "product", links: ["products", "calculator", "security"] },
  { key: "company", links: ["about", "careers", "contact"] },
  { key: "legal", links: ["terms", "privacy", "risk", "license"] },
] as const;

const SOCIALS = [
  { href: SITE.socials.github, label: "GitHub", Icon: GithubLogo },
  { href: SITE.socials.linkedin, label: "LinkedIn", Icon: LinkedinLogo },
];

export function SiteFooter() {
  const t = useTranslations("footer");
  const locale = useLocale() as Locale;
  const year = 2026;

  return (
    <footer className="relative border-t border-glass-b bg-deep">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <ThimarLogo locale={locale} />
            <p className="mt-4 text-sm text-muted">{t("tagline")}</p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-glass-b text-muted transition-colors hover:border-mint/40 hover:text-mint"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.key} aria-label={t(`cols.${col.key}`)}>
              <h3 className="text-xs font-medium uppercase tracking-wider text-faint">
                {t(`cols.${col.key}`)}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-text"
                    >
                      {t(`links.${l}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 space-y-4 border-t border-glass-b pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-muted">{t("risk")}</p>
          <div className="flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>{t("licenseNote")}</p>
            <p className="tnum">© {year} Thimar · {t("rights")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
