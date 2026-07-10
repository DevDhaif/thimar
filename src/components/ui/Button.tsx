import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "glass" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[transform,background-color,box-shadow,border-color] duration-200 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep disabled:opacity-50 active:scale-[0.98]";

const variants: Record<Variant, string> = {

  primary:
    "bg-mint text-deep hover:bg-[color-mix(in_oklab,var(--color-mint)_88%,white)] shadow-lg shadow-mint/20",

  glass: "glass text-text hover:border-mint/40 hover:bg-white/[0.07]",
  ghost: "text-text hover:bg-white/[0.06]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

type Common = { variant?: Variant; size?: Size };
type ButtonProps =
  | (Common & { as?: "button" } & ComponentPropsWithoutRef<"button">)
  | (Common & { as: "a" } & ComponentPropsWithoutRef<"a">);

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", as = "button", ...rest } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  return as === "a" ? (
    <a className={cls} {...(rest as ComponentPropsWithoutRef<"a">)} />
  ) : (
    <button className={cls} {...(rest as ComponentPropsWithoutRef<"button">)} />
  );
}
