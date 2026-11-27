import type { ReactNode } from "react";
import { useReveal } from "../../hooks/useReveal";
import { cn } from "../../lib/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "image";
  as?: "div" | "figure" | "li";
  threshold?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  as = "div",
  threshold = 0.15,
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>(threshold);
  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={cn(variant === "image" ? "reveal-img" : "reveal", isVisible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
