"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";

export function SplitReveal({
  text,
  className = "",
  start = "top 84%",
}: {
  text: string;
  className?: string;
  start?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 0.9,
            ease: "power4.out",
            stagger: 0.12,
            scrollTrigger: { trigger: el, start, once: true },
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <h2 ref={ref} className={className}>
      {text}
    </h2>
  );
}
