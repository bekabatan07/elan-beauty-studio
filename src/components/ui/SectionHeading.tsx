import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface SectionHeadingProps {
  id?: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  id,
  index,
  label,
  title,
  intro,
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <div
        className={cn(
          "flex items-center gap-4 text-[10px] font-normal uppercase tracking-[0.3em]",
          dark ? "text-beige" : "text-bronze-deep",
        )}
      >
        <span className="tabular-nums">{index}</span>
        <span aria-hidden="true" className={cn("h-px w-8", dark ? "bg-beige/50" : "bg-bronze/60")} />
        <span>{label}</span>
      </div>
      <h2
        id={id}
        className={cn(
          "mt-6 font-serif text-[2.6rem] leading-[0.98] tracking-[-0.02em] text-balance sm:text-5xl lg:text-[4rem]",
          dark ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-6 max-w-xl text-[0.95rem] leading-relaxed",
            dark ? "text-cream/60" : "text-ink-soft/85",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
