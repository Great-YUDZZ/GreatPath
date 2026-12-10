import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success" | "gold";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "tactile bg-cta text-white hover:bg-cta-hover focus-visible:ring-cyan-bright",
  secondary:
    "bg-elevated text-text-primary border border-border-primary hover:border-strong hover:bg-graphite",
  ghost: "text-secondary hover:text-text-primary hover:bg-elevated",
  danger:
    "bg-danger-bg text-danger border border-danger/30 hover:bg-danger/15",
  success:
    "bg-success-bg text-success border border-success/30 hover:bg-success/15",
  gold: "bg-xp-gold/15 text-xp-gold border border-xp-gold/30 hover:bg-xp-gold/20",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-xs gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-[50px] px-7 text-base gap-2.5",
};

export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center rounded-button font-display font-bold transition-colors select-none",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    />
  );
}

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  size?: Size;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}
