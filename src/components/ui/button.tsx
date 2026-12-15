import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep";

const variantStyles: Record<Variant, string> = {
  primary: "bg-rose-deep text-white shadow-sm hover:bg-rose-darker hover:shadow-lg",
  secondary:
    "bg-card text-plum ring-1 ring-border shadow-sm hover:text-rose-deep hover:ring-rose/40",
  ghost: "text-rose-deep hover:bg-blush-tint",
};

const sizeStyles: Record<Size, string> = {
  md: "h-11 px-6 text-base", // 44px tall — comfortable tap target
  lg: "h-14 px-8 text-lg",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  type,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variantStyles[variant], sizeStyles[size], className);

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} className={classes} {...rest}>
      {children}
    </button>
  );
}
