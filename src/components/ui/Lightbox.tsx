import { useCallback, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { GalleryItem } from "../../types";
import { asset } from "../../lib/asset";
import { useScrollLock } from "../../hooks/useScrollLock";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useScrollLock(isOpen);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      window.clearTimeout(timer);
      restoreFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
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
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, goNext, goPrev]);

  if (activeIndex === null) return null;
  const item = items[activeIndex];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery: ${item.title}`}
      className="animate-fade fixed inset-0 z-[100] flex flex-col bg-ink/97 text-cream backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-cream/65">
          {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center border border-cream/20 text-cream transition-colors hover:border-cream/60 hover:bg-cream hover:text-ink"
          aria-label="Close gallery"
        >
          <X size={18} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex flex-1 items-center justify-center px-4 pb-2 sm:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="mr-3 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-cream/60 hover:bg-cream/10 sm:flex lg:mr-8"
        >
          <ArrowLeft size={18} strokeWidth={1.25} aria-hidden="true" />
        </button>

        <figure className="flex max-h-full min-w-0 flex-col items-center">
          <img
            key={item.image}
            src={asset(item.image)}
            alt={item.alt}
            className="max-h-[68svh] w-auto max-w-full object-contain"
          />
          <figcaption className="mt-5 flex w-full max-w-3xl flex-wrap items-baseline justify-between gap-2 border-t border-cream/15 pt-4">
            <div>
              <span className="text-[9px] uppercase tracking-[0.3em] text-beige/70">{item.category}</span>
              <p className="mt-1 font-serif text-2xl text-cream">{item.title}</p>
            </div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-cream/60">ÉLAN Archive</p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="ml-3 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-cream/60 hover:bg-cream/10 sm:flex lg:ml-8"
        >
          <ArrowRight size={18} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex items-center justify-center gap-6 pb-6 sm:hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20"
        >
          <ArrowLeft size={18} strokeWidth={1.25} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20"
        >
          <ArrowRight size={18} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
