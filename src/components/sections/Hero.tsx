import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { asset } from "../../lib/asset";
import { ButtonLink } from "../ui/Button";
import { Marquee } from "../layout/Marquee";

const MARQUEE_ITEMS = [
  "Manicure & Pedicure",
  "Facial Treatments",
  "Hair Care",
  "Makeup",
  "Brows & Lashes",
  "By appointment only",
];

const CURRENT_YEAR = new Date().getFullYear();

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-cream pt-[74px] lg:pt-[86px]">
      <div className="container-lux">
        <div className="grid items-center gap-12 pb-8 pt-9 lg:min-h-[calc(100svh-8.5rem)] lg:grid-cols-12 lg:gap-8 lg:pb-14 lg:pt-4">
          <div className="relative z-10 lg:col-span-7 lg:pr-4 xl:pr-14">
            <div className="animate-rise flex items-center gap-4 text-[9.5px] uppercase tracking-[0.32em] text-bronze-deep">
              <span aria-hidden="true" className="h-px w-10 bg-bronze" />
              Almaty · Beauty Atelier
            </div>

            <h1
              id="hero-title"
              className="mt-7 font-serif text-[clamp(3.9rem,11.5vw,8.6rem)] font-light leading-[0.83] tracking-[-0.035em] text-ink"
            >
              <span className="block animate-rise" style={{ animationDelay: "90ms" }}>
                Beauty is
              </span>
              <span
                className="block animate-rise italic text-bronze-deep"
                style={{ animationDelay: "190ms" }}
              >
                an art.
              </span>
            </h1>

            <p
              className="animate-rise mt-8 max-w-sm text-[0.95rem] leading-[1.9] text-ink-soft/85 sm:text-base"
              style={{ animationDelay: "300ms" }}
            >
              Discover your own definition of beauty. A quiet atelier for considered
              nails, luminous skin, expressive hair and makeup — in the heart of Almaty.
            </p>

            <div
              className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              style={{ animationDelay: "410ms" }}
            >
              <ButtonLink href="#booking">
                Book an Appointment
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
              <ButtonLink href="#services" variant="outline">
                Explore Services
                <ArrowDownRight
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>

            <dl
              className="animate-rise mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-ink/15 pt-5 sm:gap-10"
              style={{ animationDelay: "520ms" }}
            >
              <div>
                <dt className="text-[8.5px] uppercase tracking-[0.28em] text-ink/65">Studio hours</dt>
                <dd className="mt-2 font-serif text-lg text-ink">Tue — Sun, 10—20</dd>
              </div>
              <div>
                <dt className="text-[8.5px] uppercase tracking-[0.28em] text-ink/65">The experience</dt>
                <dd className="mt-2 font-serif text-lg text-ink">Private, unhurried</dd>
              </div>
            </dl>
          </div>

          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 border border-bronze/35 sm:translate-x-4 sm:translate-y-4"
            />
            <figure className="animate-clip relative overflow-hidden bg-cream-deep">
              <img
                src={asset("/images/hero.webp")}
                alt="Editorial beauty portrait of a woman with luminous skin and a sculpted brow, against a soft cream backdrop"
                width={1600}
                height={2000}
                fetchPriority="high"
                className="h-[58svh] min-h-[420px] w-full object-cover object-[50%_28%] sm:min-h-[520px] lg:h-[calc(100svh-11rem)] lg:max-h-[800px] lg:min-h-[520px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-0 left-0 flex items-center gap-4 bg-cream/95 px-5 py-3.5 backdrop-blur-sm sm:px-6">
                <span className="font-serif text-xl italic text-bronze-deep">01</span>
                <span className="h-8 w-px bg-ink/15" aria-hidden="true" />
                <span className="text-[8.5px] uppercase leading-relaxed tracking-[0.24em] text-ink/65">
                  The editorial portrait
                  <br />
                  Almaty, {CURRENT_YEAR}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <Marquee items={MARQUEE_ITEMS} />
    </section>
  );
}
