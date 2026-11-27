import { useState } from "react";
import { Menu } from "lucide-react";
import { NAV_LINKS, SITE } from "../../data/site";
import { useScrolled } from "../../hooks/useScrolled";
import { cn } from "../../lib/cn";
import { Logo } from "../ui/Logo";
import { ButtonLink } from "../ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(30);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-ink/10 bg-cream/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-lux flex h-[74px] items-center justify-between lg:h-[86px]">
          <a
            href="#home"
            aria-label="ÉLAN Beauty Studio — home"
            className="relative z-10 shrink-0 py-2"
          >
            <Logo />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline text-[9.5px] uppercase tracking-[0.26em] text-ink/70 transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a
              href={SITE.phoneHref}
              className="link-underline hidden text-[10px] tracking-[0.14em] text-ink/65 transition-colors hover:text-ink xl:block"
            >
              {SITE.phoneDisplay}
            </a>
            <div className="hidden md:block">
              <ButtonLink href="#booking" size="sm">
                Book a visit
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ink lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} strokeWidth={1.25} aria-hidden="true" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
