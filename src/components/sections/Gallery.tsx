import { useState } from "react";
import { Plus } from "lucide-react";
import { GALLERY } from "../../data/gallery";
import { asset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Lightbox } from "../ui/Lightbox";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-pad bg-cream">
      <div className="container-lux">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              id="gallery-title"
              index="04"
              label="The Archive"
              title={
                <>
                  A study in
                  <br />
                  <em className="italic text-bronze-deep">detail.</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.92rem] leading-[1.85] text-ink-soft/80">
              Interiors, finishes and quiet moments from the studio. Select an image to
              enter the full archive.
            </p>
            <p className="mt-4 text-[8px] uppercase tracking-[0.24em] text-ink/60">
              Demo gallery · Hover to reveal, click to expand
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-12 md:gap-5">
          {GALLERY.map((item, index) => (
            <Reveal
              key={item.id}
              delay={(index % 3) * 70}
              variant="image"
              className={cn(item.span, item.aspect, "group relative")}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="absolute inset-0 h-full w-full overflow-hidden bg-cream-deep text-left"
                aria-label={`Open image: ${item.title} (${item.category})`}
              >
                <img
                  src={asset(item.image)}
                  alt={item.alt}
                  width={1400}
                  height={1050}
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover saturate-[0.92] transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-ink/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-cream/50 bg-ink/20 text-cream backdrop-blur-sm transition-all duration-500 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <Plus size={14} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="block text-[7.5px] uppercase tracking-[0.26em] text-cream/65">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-serif text-lg leading-tight text-cream sm:text-xl">
                    {item.title}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={GALLERY}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
