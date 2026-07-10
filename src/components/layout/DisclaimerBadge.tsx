"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";
import { Sparkle, Close, GithubLogo } from "@/components/brand/icons";

export function DisclaimerBadge() {
  const t = useTranslations("disclaimer");
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[80] flex justify-center sm:inset-x-auto sm:bottom-5 sm:start-5 sm:justify-start">
      <div className="glass flex max-w-md items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl shadow-black/50">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-mint/12 text-mint">
          <Sparkle size={18} weight="fill" />
        </span>
        <p className="text-xs leading-snug text-muted">
          <span className="font-semibold text-text">{t("title")}.</span> {t("body")}{" "}
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-mint hover:underline"
          >
            <GithubLogo size={13} weight="fill" />
            {t("cta")}
          </a>
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Dismiss"
          className="shrink-0 self-start text-muted transition-colors hover:text-text"
        >
          <Close size={16} />
        </button>
      </div>
    </div>
  );
}
