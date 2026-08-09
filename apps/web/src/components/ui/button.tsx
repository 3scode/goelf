import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";

const variantClass: Record<Variant, string> = {
  primary: "bg-primary text-primary-on hover:bg-primary-hover",
  secondary: "bg-secondary text-white hover:opacity-90",
  outline: "border border-border bg-surface text-foreground hover:bg-background",
  ghost: "text-foreground hover:bg-background",
  danger: "bg-error text-white hover:opacity-90",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  loading?: boolean;
};

export function Button({ variant = "primary", loading, className, children, disabled, ...rest }: Props) {
  return (
    <button
      className={cn(
        "inline-flex h-13 min-h-13 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors",
        "disabled:pointer-events-none disabled:opacity-50",
        variantClass[variant],
        className
      )}
      disabled={disabled ?? loading}
      {...rest}
    >
      {loading && <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  );
}