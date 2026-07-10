import type { SVGProps } from "react";

export function LogoMark({ size = 32, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5 23c3.4 0 6-.4 8.3-1.8C16.7 19.1 19 15.6 20.5 10.5"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="10.5" cy="20.5" r="2.4" fill="var(--color-mint-dim)" />
      <circle cx="17" cy="15.5" r="2.7" fill="color-mix(in oklab, var(--color-mint) 70%, var(--color-mint-dim))" />
      <circle cx="24" cy="8.5" r="3.1" fill="var(--color-mint)" />
    </svg>
  );
}

export function ThimarLogo({
  locale,
  className,
  markSize = 30,
}: {
  locale: "ar" | "en";
  className?: string;
  markSize?: number;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark size={markSize} className="text-text" />
      {locale === "ar" ? (
        <span className="text-[1.5rem] font-semibold leading-none tracking-tight text-text">
          ثمار
        </span>
      ) : (
        <span className="text-[1.35rem] font-semibold lowercase leading-none tracking-tight text-text">
          thimar
          <span className="text-mint">.</span>
        </span>
      )}
    </span>
  );
}
