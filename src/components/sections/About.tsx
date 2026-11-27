import { asset } from "../../lib/asset";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const PRINCIPLES = [
  {
    index: "01",
    title: "Considered",
    text: "Fewer appointments, longer sessions. We leave room for the details that make a result feel effortless.",
  },
  {
    index: "02",
    title: "Personal",
    text: "Every ritual begins with a conversation about your skin, your hair, your routine — never a template.",
  },
  {
    index: "03",
    title: "Honest",
    text: "We recommend only what you actually need, and we are equally comfortable suggesting less.",
  },
];

const STATS = [
  { value: "2018", label: "Atelier founded" },
  { value: "05", label: "Private rooms" },
  { value: "04", label: "Resident artists" },
  { value: "06", label: "Days a week" },
];

export function About() {
  return (
    <section id="studio" aria-labelledby="about-title" className="section-pad relative overflow-hidden bg-cream-deep/55">
      <div className="container-lux">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="relative">
              <Reveal variant="image" className="w-full lg:w-[88%]">
                <img
                  src={asset("/images/about-interior.webp")}
                  alt="Private treatment suite with warm plaster walls, an illuminated arch and a single treatment bed"
                  width={1400}
                  height={1750}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </Reveal>

              <Reveal
                delay={180}
                variant="image"
                className="relative z-10 -mt-10 ml-auto w-[62%] lg:absolute lg:-right-2 lg:bottom-6 lg:mt-0 lg:w-[46%]"
              >
                <img
                  src={asset("/images/about-detail.webp")}
                  alt="Beige studio console with an organic-shaped mirror, ceramic vase and dried flowers"
                  width={1200}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full border-[8px] border-cream object-cover lg:border-[10px]"
                />
              </Reveal>
            </div>

            <p className="mt-6 max-w-xs text-[8px] uppercase leading-relaxed tracking-[0.26em] text-ink/65">
              The Atelier · 44 Abay Avenue, Almaty
              <br />
              Visual references — demo project
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-4">
            <Reveal>
              <SectionHeading
                id="about-title"
                index="02"
                label="Our Studio"
                title={
                  <>
                    Your beauty,
                    <br />
                    our <em className="italic text-bronze-deep">passion.</em>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={120} className="mt-7 space-y-5 text-[0.92rem] leading-[1.9] text-ink-soft/80">
              <p>
                ÉLAN was imagined as a retreat from the noise of the city — a place where
                appointments are a little longer than they need to be, and nothing is rushed.
              </p>
              <p>
                We believe beauty is not a correction. It is a point of view: something you
                recognise in yourself when the light, the craft and the mood are exactly right.
              </p>
              <p className="text-ink/60">
                From the limestone underfoot to the linen at the basin, every part of the
                studio was chosen to help you slow down.
              </p>
            </Reveal>

            <Reveal delay={180} className="mt-10">
              <dl className="border-t border-ink/15">
                {PRINCIPLES.map((principle) => (
                  <div key={principle.index} className="group border-b border-ink/12 py-5">
                    <dt className="flex items-baseline gap-4">
                      <span className="text-[8px] tabular-nums tracking-[0.16em] text-bronze-deep">
                        {principle.index}
                      </span>
                      <span className="font-serif text-[1.35rem] leading-none text-ink transition-colors group-hover:text-bronze-deep">
                        {principle.title}
                      </span>
                    </dt>
                    <dd className="mt-2 pl-8 text-[0.8rem] leading-relaxed text-ink-soft/85">
                      {principle.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={240} className="mt-8 flex items-end justify-between gap-6">
              <div>
                <p className="font-serif text-[1.7rem] italic leading-none text-ink">Anel Sadykova</p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.26em] text-ink/65">
                  Founder & Creative Director
                </p>
              </div>
              <span className="hidden h-px w-16 bg-bronze/60 sm:block" aria-hidden="true" />
            </Reveal>
          </div>
        </div>

        <Reveal delay={100} className="mt-16 lg:mt-4">
          <dl className="grid grid-cols-2 gap-y-8 border-t border-ink/15 pt-8 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-l border-ink/10 px-4 first:border-l-0 first:pl-0 sm:px-6">
                <dd className="font-serif text-[2.4rem] leading-none text-ink sm:text-[2.8rem]">{stat.value}</dd>
                <dt className="mt-2 text-[8px] uppercase tracking-[0.24em] text-ink/65">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
