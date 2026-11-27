import { TEAM } from "../../data/team";
import { asset } from "../../lib/asset";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="section-pad relative overflow-hidden bg-ink text-cream">
      <div className="container-lux">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              id="team-title"
              dark
              index="03"
              label="The Artists"
              title={
                <>
                  The hands behind
                  <br />
                  the <em className="italic text-beige">art.</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.92rem] leading-[1.85] text-cream/70">
              A small resident team, chosen for their restraint as much as their skill.
              You will always know who is looking after you.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
          {TEAM.map((member, index) => (
            <Reveal key={member.id} delay={index * 90} as="div">
              <article className="group">
                <div className="relative overflow-hidden bg-ink-soft/40">
                  <img
                    src={asset(member.image)}
                    alt={member.alt}
                    width={1100}
                    height={1400}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover grayscale transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:grayscale-[0.65]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent"
                  />
                  <span className="absolute left-3 top-3 text-[8px] tabular-nums tracking-[0.2em] text-cream/75 [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]">
                    0{index + 1}
                  </span>
                  <span className="absolute bottom-3 left-3 text-[8px] uppercase tracking-[0.22em] text-cream/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]">
                    {member.experience} years
                  </span>
                </div>

                <div className="mt-4 border-t border-cream/12 pt-3">
                  <h3 className="font-serif text-[1.35rem] leading-tight text-cream sm:text-[1.5rem]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[8px] uppercase leading-relaxed tracking-[0.2em] text-beige/70">
                    {member.role}
                  </p>
                  <p className="mt-3 hidden text-[0.78rem] leading-relaxed text-cream/60 sm:block">
                    {member.note}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-14 flex flex-col gap-3 border-t border-cream/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[8px] uppercase tracking-[0.24em] text-cream/70">
            All team profiles are fictional portfolio content
          </p>
          <a
            href="#booking"
            className="link-underline self-start text-[8.5px] uppercase tracking-[0.24em] text-cream/70 transition-colors hover:text-cream sm:self-auto"
          >
            Request a specialist
          </a>
        </Reveal>
      </div>
    </section>
  );
}
