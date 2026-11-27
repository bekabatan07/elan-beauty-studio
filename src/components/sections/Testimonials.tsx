import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "../../data/testimonials";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = TESTIMONIALS[index];

  const next = () => setIndex((current) => (current + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section-pad bg-cream">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              id="testimonials-title"
              index="06"
              label="Words"
              title={
                <>
                  In their
                  <br />
                  <em className="italic text-bronze-deep">words.</em>
                </>
              }
            />
            <p className="mt-7 max-w-xs text-[0.8rem] leading-relaxed text-ink-soft/85">
              Sample reviews written for this portfolio demonstration. They do not represent
              real clients or real experiences.
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
            <div className="relative border-t border-ink/15 pt-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-0 font-serif text-[7rem] leading-none text-bronze/25 sm:text-[9rem]"
              >
                ”
              </span>

              <div aria-live="polite" className="relative min-h-[15rem] sm:min-h-[13rem]">
                <blockquote key={active.id} className="animate-fade">
                  <p className="max-w-2xl font-serif text-[1.7rem] leading-[1.32] text-ink sm:text-[2.15rem] lg:text-[2.4rem]">
                    “{active.quote}”
                  </p>
                  <footer className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <cite className="text-[9px] uppercase not-italic tracking-[0.24em] text-ink/70">
                      {active.name}
                    </cite>
                    <span aria-hidden="true" className="h-3 w-px bg-ink/20" />
                    <span className="text-[8px] uppercase tracking-[0.2em] text-ink/60">
                      {active.service}
                    </span>
                    <span className="border border-bronze/30 px-2 py-1 text-[7px] uppercase tracking-[0.18em] text-bronze-deep">
                      Sample
                    </span>
                  </footer>
                </blockquote>
              </div>

              <div className="mt-8 flex items-center justify-between gap-6 border-t border-ink/12 pt-5">
                <p className="text-[9px] tabular-nums tracking-[0.26em] text-ink/60">
                  {String(index + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous sample testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                  >
                    <ArrowLeft size={16} strokeWidth={1.25} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next sample testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                  >
                    <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
