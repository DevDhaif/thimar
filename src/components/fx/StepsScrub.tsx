"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";

export function StepsScrub({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const root = ref.current;
      if (!root) return;

      const line = root.querySelector("[data-steps-progress]");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top 62%", end: "bottom 78%", scrub: true },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        const marker = step.querySelector("[data-step-marker]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: step, start: "top 80%", toggleActions: "play none none reverse" },
        });
        tl.from(step, { autoAlpha: 0, y: 24, duration: 0.6, ease: "power3.out" });
        if (marker) {

          tl.fromTo(
            marker,
            { borderColor: "rgba(255,255,255,0.10)", color: "#8A93A8" },
            { borderColor: "#3DF5A6", color: "#3DF5A6", duration: 0.4 },
            "-=0.3",
          );
        }
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
