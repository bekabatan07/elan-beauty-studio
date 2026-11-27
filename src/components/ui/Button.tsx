import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "solid" | "outline" | "light" | "quiet";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-3 whitespace-nowrap border px-7 py-4 text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "border-ink bg-ink text-cream hover:border-bronze-deep hover:bg-bronze-deep",
  outline: "border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-cream",
  light: "border-cream/30 bg-transparent text-cream hover:border-cream hover:bg-cream hover:text-ink",
  quiet: "border-transparent bg-transparent px-0 py-0 text-ink hover:text-bronze-deep",
};

const sizes: Record<Size, string> = {
  md: "",
  sm: "px-5 py-3 text-[9px] tracking-[0.22em]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children">;
type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function ButtonLink({
  variant = "solid",
  size = "md",
  children,
  className,
  ...props
}: LinkProps) {
  return (
    <a className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </a>
  );
}

export function Button({
  variant = "solid",
  size = "md",
  children,
  className,
  type = "button",
  ...props
}: NativeButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
