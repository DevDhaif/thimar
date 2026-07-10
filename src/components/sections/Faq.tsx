"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Plus, Minus } from "@/components/brand/icons";
import { SplitReveal } from "@/components/fx/SplitReveal";

export function Faq() {
  const t = useTranslations("faq");
  const items = t.raw("items") as { q: string; a: string }[];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6 lg:py-20 bg-deep">
        <SplitReveal text={t("title")} className="text-h2 font-semibold text-text" />
        <p className="mt-3 text-lg text-muted">{t("subtitle")}</p>

        <div className="mt-10 border-t border-glass-b">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-glass-b">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-5 py-5 text-start"
                  >
                    <span className="text-lg font-medium text-text">{item.q}</span>
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen ? "border-mint/40 text-mint" : "border-glass-b text-muted"
                      }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[62ch] pb-6 leading-relaxed text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
