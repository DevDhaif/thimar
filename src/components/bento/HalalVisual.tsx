
export function HalalVisual({ badge }: { badge: string }) {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 48 48" className="size-12 shrink-0" aria-hidden>
        <path
          d="M24 5 10 10v10c0 8.8 6 15.2 14 18 8-2.8 14-9.2 14-18V10L24 5Z"
          fill="color-mix(in oklab, var(--color-mint) 8%, transparent)"
          stroke="var(--color-mint)"
          strokeWidth="1.5"
          opacity="0.9"
        />
        <path
          d="m17 24 5 5 9-10"
          fill="none"
          stroke="var(--color-mint)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          data-halal-check
          pathLength={1}
        />
      </svg>
      <span className="inline-flex items-center rounded-full bg-mint/10 px-2.5 py-1 text-xs font-medium text-mint">
        {badge}
      </span>
    </div>
  );
}
