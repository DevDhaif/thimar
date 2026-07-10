"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { ThimarLogo } from "@/components/brand/ThimarLogo";
import { Button } from "@/components/ui/Button";
import { LocaleSwitch } from "./LocaleSwitch";
import { Menu, Close } from "@/components/brand/icons";

const LINKS = [
  { id: "product", key: "products" },
  { id: "how", key: "how" },
  { id: "calculator", key: "calculator" },
  { id: "security", key: "security" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-glass-b bg-deep/85 backdrop-blur-xl supports-[backdrop-filter]:bg-deep/70"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#top" aria-label={t("brandAlt")} className="shrink-0">
          <ThimarLogo locale={locale} />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="text-[0.95rem] text-muted transition-colors hover:text-text"
              >
                {t(l.key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LocaleSwitch />
          <Button as="a" href="#cta" size="sm">
            {t("cta")}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text md:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-glass-b md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base text-text/90 hover:bg-white/[0.05]"
                >
                  {t(l.key)}
                </a>
              </li>
            ))}
            <li className="mt-2 flex items-center gap-3 px-1">
              <LocaleSwitch />
              <Button as="a" href="#cta" size="sm" className="flex-1" onClick={() => setOpen(false)}>
                {t("cta")}
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
