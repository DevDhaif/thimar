import type { ComponentType, SVGProps } from "react";

export function BentoTile({
  id,
  icon: Icon,
  title,
  desc,
  className = "",
  visualClassName = "",
  children,
}: {
  id?: string;
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;
  title: string;
  desc: React.ReactNode;
  className?: string;
  visualClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <article
      id={id}
      data-bento-tile
      data-spotlight
      className={`glass spotlight group relative flex flex-col overflow-hidden rounded-card-lg p-6 ${className}`}
    >
      <div className="relative z-10">
        <div className="flex size-11 items-center justify-center rounded-xl border border-glass-b bg-white/[0.03] text-mint">
          <Icon size={22} />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-text">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>
      </div>

      {children && (
        <div className={`relative z-10 mt-auto pt-5 ${visualClassName}`}>{children}</div>
      )}
    </article>
  );
}
