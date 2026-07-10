"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";

const RING = "rgba(232,235,242,0.055)";

const CHART =
  "M0 862 L150 812 L300 828 L440 726 L580 752 L720 648 L860 672 L1000 548 L1140 570 L1280 432 L1440 250";

export function PageAtmosphere() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const pageScrub = {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.4,
        invalidateOnRefresh: true,
      } as const;

      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.to(el, { y: Number(el.dataset.drift), ease: "none", scrollTrigger: pageScrub });
      });
      gsap.utils.toArray<HTMLElement>("[data-spin]").forEach((el) => {
        gsap.to(el, {
          rotation: Number(el.dataset.spin),
          transformOrigin: "50% 50%",
          ease: "none",
          scrollTrigger: pageScrub,
        });
      });



      gsap.fromTo(
        "[data-chart]",
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: () => {
              const cta = document.getElementById("cta");
              return cta
                ? cta.offsetTop - window.innerHeight * 0.5
                : ScrollTrigger.maxScroll(window) * 0.85;
            },
            scrub: 1,
            invalidateOnRefresh: true,
          },
        },
      );

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-deep">
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(232,235,242,0.045) 1px, transparent 1.4px)",
          backgroundSize: "42px 42px",
          maskImage: "radial-gradient(135% 105% at 50% 15%, #000 42%, transparent 92%)",
          WebkitMaskImage: "radial-gradient(135% 105% at 50% 15%, #000 42%, transparent 92%)",
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          data-chart
          d={CHART}
          stroke="rgba(61,245,166,0.5)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 7px rgba(61,245,166,0.4))" }}
        />
      </svg>

      <svg data-drift="-70" data-spin="34" className="absolute -left-[15rem] top-[10%] h-[42rem] w-[42rem] will-change-transform" viewBox="0 0 600 600" fill="none">
        {[110, 190, 270].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} stroke={RING} strokeWidth="1" />
        ))}
      </svg>
      <svg data-drift="110" data-spin="-40" className="absolute -right-[18rem] top-[66%] h-[48rem] w-[48rem] will-change-transform" viewBox="0 0 600 600" fill="none">
        {[140, 230].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} stroke={RING} strokeWidth="1" />
        ))}
      </svg>
    </div>
  );
}
