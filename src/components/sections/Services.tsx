import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PRICE_FORMATTER, SERVICES, SERVICE_CATEGORIES } from "../../data/services";
import type { ServiceCategory } from "../../types";
import { asset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type Filter = "All" | ServiceCategory;

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(
    () => (active === "All" ? SERVICES : SERVICES.filter((service) => service.category === active)),
    [active],
  );

  const filters: Filter[] = ["All", ...SERVICE_CATEGORIES];

  const handleBook = (serviceId: string) => {
    onSelectService(serviceId);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="services" aria-labelledby="services-title" className="section-pad bg-cream">
      <div className="container-lux">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              id="services-title"
              index="01"
              label="The Menu"
              title={
                <>
                  Services,
                  <br />
                  <em className="italic text-bronze-deep">considered.</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.95rem] leading-[1.85] text-ink-soft/85">
              A focused menu rather than a long one. Each service begins with a
              conversation and ends with something that feels entirely your own.
            </p>
            <p className="mt-5 border-t border-ink/10 pt-4 text-[8.5px] uppercase tracking-[0.22em] text-ink/60">
              Demo price list · KZT · Not a real offer
            </p>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-ink/12 pt-6">
          <div
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter services by category"
          >
            {filters.map((filter) => {
              const isActive = active === filter;
              const count =
                filter === "All"
                  ? SERVICES.length
                  : SERVICES.filter((service) => service.category === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActive(filter)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex shrink-0 items-center gap-2 border px-4 py-2.5 text-[9px] uppercase tracking-[0.18em] transition-colors duration-400",
                    isActive
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/15 text-ink/65 hover:border-ink/45 hover:text-ink",
                  )}
                >
                  {filter}
                  <span className={cn("text-[8px] tabular-nums", isActive ? "text-cream/70" : "text-ink/65")}>
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="sr-only" aria-live="polite">
            {filtered.length} services shown in {active}.
          </p>

          <div key={active} className="animate-fade mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:gap-x-16 lg:gap-y-11">
            {filtered.map((service, index) => (
              <article
                key={service.id}
                className="group border-t border-ink/12 pt-5"
                style={{ animationDelay: `${index * 20}ms` }}
              >
                <div className="flex gap-5 sm:gap-6">
                  <div className="w-[104px] shrink-0 overflow-hidden bg-cream-deep sm:w-[132px]">
                    <img
                      src={asset(service.image)}
                      alt={service.imageAlt}
                      width={1200}
                      height={1500}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[8px] uppercase leading-relaxed tracking-[0.22em] text-bronze-deep">
                        {service.category}
                      </p>
                      <p className="shrink-0 text-[9px] tracking-[0.14em] text-ink/65">
                        {service.durationMinutes} min
                      </p>
                    </div>

                    <h3 className="mt-2 font-serif text-[1.55rem] leading-[1.1] tracking-[-0.01em] text-ink sm:text-[1.8rem]">
                      {service.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.8rem] leading-relaxed text-ink-soft/90 sm:text-[0.85rem]">
                      {service.description}
                    </p>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                      <p className="font-serif text-[1.35rem] leading-none text-ink">
                        {PRICE_FORMATTER.format(service.price)}
                        <span className="ml-1 font-sans text-[10px] tracking-[0.1em] text-ink/60">₸</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => handleBook(service.id)}
                        className="group/btn flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[8.5px] uppercase tracking-[0.2em] text-ink/65 transition-colors hover:border-bronze hover:text-bronze-deep"
                        aria-label={`Book ${service.name}`}
                      >
                        Book
                        <ArrowUpRight
                          size={11}
                          strokeWidth={1.5}
                          className="transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
