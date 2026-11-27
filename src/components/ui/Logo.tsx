import { cn } from "../../lib/cn";

interface LogoProps {
  dark?: boolean;
  className?: string;
}

export function Logo({ dark = false, className }: LogoProps) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-serif text-[1.65rem] tracking-[0.22em] sm:text-[1.8rem]",
          dark ? "text-cream" : "text-ink",
        )}
      >
        ÉLAN
      </span>
      <span
        className={cn(
          "mt-[0.3rem] text-[0.42rem] uppercase tracking-[0.48em] sm:text-[0.47rem]",
          dark ? "text-cream/65" : "text-ink/65",
        )}
      >
        Beauty Studio
      </span>
    </span>
  );
}
