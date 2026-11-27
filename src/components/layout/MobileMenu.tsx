import { useEffect, useRef } from "react";
import { X, ArrowUpRight, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "../../data/site";
import { Logo } from "../ui/Logo";
import { useScrollLock } from "../../hooks/useScrollLock";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      restoreFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="animate-fade fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-ink text-cream"
    >
      <div className="container-lux flex h-[74px] shrink-0 items-center justify-between border-b border-cream/10">
        <a href="#home" onClick={onClose} aria-label="ÉLAN Beauty Studio — home">
          <Logo dark />
        </a>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center border border-cream/20 transition-colors hover:bg-cream hover:text-ink"
          aria-label="Close menu"
        >
          <X size={20} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile navigation" className="container-lux flex-1 py-10">
        <ul>
          {NAV_LINKS.map((link, index) => (
            <li key={link.href} className="border-b border-cream/10">
              <a
                href={link.href}
                onClick={onClose}
                className="animate-rise group flex items-baseline justify-between py-4"
                style={{ animationDelay: `${80 + index * 70}ms` }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-[9px] tabular-nums tracking-[0.2em] text-beige/50">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-[2.4rem] leading-none transition-colors group-hover:text-beige">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1}
                  className="text-beige/50 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#booking"
          onClick={onClose}
          className="mt-10 inline-flex w-full items-center justify-center border border-cream/30 px-6 py-4 text-[10px] uppercase tracking-[0.26em] transition-colors hover:bg-cream hover:text-ink"
        >
          Book an appointment
        </a>
      </nav>

      <div className="container-lux shrink-0 border-t border-cream/10 py-7">
        <div className="flex flex-col gap-4 text-sm text-cream/60 sm:flex-row sm:justify-between">
          <a href={SITE.phoneHref} className="inline-flex items-center gap-3 transition-colors hover:text-cream">
            <Phone size={14} strokeWidth={1.25} aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
          <p>
            {SITE.addressLine1}, {SITE.city}
          </p>
        </div>
        <p className="mt-3 text-[9px] uppercase tracking-[0.22em] text-cream/60">
          Demo website · Fictional contact details
        </p>
      </div>
    </div>
  );
}
