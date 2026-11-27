import { ArrowUpRight, AtSign, Clock, MapPin, Phone } from "lucide-react";
import { SITE } from "../../data/site";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const CONTACT_ROWS = [
  {
    icon: MapPin,
    label: "Address",
    value: (
      <>
        {SITE.addressLine1}
        <br />
        {SITE.addressLine2}
      </>
    ),
    demo: true,
  },
  {
    icon: Phone,
    label: "Telephone",
    value: (
      <a href={SITE.phoneHref} className="link-underline">
        {SITE.phoneDisplay}
      </a>
    ),
    demo: true,
  },
  {
    icon: Clock,
    label: "Opening hours",
    value: (
      <>
        Tue — Fri · 10:00 — 20:00
        <br />
        Sat — Sun · 10:00 — 19:00
        <br />
        <span className="text-ink/65">Monday — closed</span>
      </>
    ),
    demo: false,
  },
  {
    icon: AtSign,
    label: "Instagram",
    value: (
      <span className="inline-flex flex-wrap items-center gap-2">
        {SITE.instagramHandle}
        <span className="border border-ink/15 px-1.5 py-0.5 text-[7px] uppercase tracking-[0.16em] text-ink/60">
          Placeholder
        </span>
      </span>
    ),
    demo: false,
  },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad bg-cream-deep/60">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                id="contact-title"
                index="07"
                label="Visit"
                title={
                  <>
                    Find us in
                    <br />
                    <em className="italic text-bronze-deep">Almaty.</em>
                  </>
                }
              />
              <p className="mt-6 max-w-sm text-[0.92rem] leading-[1.85] text-ink-soft/80">
                Tucked away from Abay Avenue, behind a quiet courtyard. Arrive a few minutes
                early — there is always tea, and never a queue.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-9">
              <dl className="border-t border-ink/12">
                {CONTACT_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="border-b border-ink/10 py-4">
                      <dt className="flex items-center gap-2 text-[8px] uppercase tracking-[0.24em] text-ink/60">
                        <Icon size={15} strokeWidth={1.25} className="shrink-0 text-bronze-deep" aria-hidden="true" />
                        {row.label}
                        {row.demo ? (
                          <span className="border border-bronze/25 px-1 py-0.5 text-[6.5px] tracking-[0.14em] text-bronze-deep/70">
                            Demo
                          </span>
                        ) : null}
                      </dt>
                      <dd className="mt-1.5 pl-7 text-[0.85rem] leading-relaxed text-ink/75">{row.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </Reveal>

            <Reveal delay={160} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#booking">
                Book an Appointment
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={SITE.phoneHref} variant="outline">
                Call the studio
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal delay={120} variant="image" className="lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/3] overflow-hidden border border-ink/12 bg-[#e8dfd0] sm:aspect-[16/11]">
              <svg
                viewBox="0 0 640 460"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label="Stylised map placeholder showing the fictional studio location in Almaty"
              >
                <rect width="640" height="460" fill="#e8dfd0" />
                <g stroke="#d5c7b4" strokeWidth="1">
                  <path d="M-20 70 H660" />
                  <path d="M-20 145 H660" />
                  <path d="M-20 228 H660" />
                  <path d="M-20 318 H660" />
                  <path d="M-20 398 H660" />
                  <path d="M85 -20 V480" />
                  <path d="M185 -20 V480" />
                  <path d="M300 -20 V480" />
                  <path d="M420 -20 V480" />
                  <path d="M540 -20 V480" />
                  <path d="M-40 400 L680 120" />
                  <path d="M-40 460 L680 210" />
                </g>
                <path
                  d="M-20 350 C 120 330, 210 390, 330 355 S 520 290, 660 320"
                  fill="none"
                  stroke="#cfc0aa"
                  strokeWidth="26"
                  opacity="0.65"
                />
                <path
                  d="M-20 350 C 120 330, 210 390, 330 355 S 520 290, 660 320"
                  fill="none"
                  stroke="#e8dfd0"
                  strokeWidth="10"
                  strokeDasharray="3 8"
                  opacity="0.9"
                />
                <rect x="238" y="158" width="118" height="88" fill="#ded1bd" opacity="0.6" />
                <rect x="392" y="196" width="152" height="64" fill="#ded1bd" opacity="0.45" />
                <g>
                  <circle cx="322" cy="214" r="42" fill="#a98562" opacity="0.12" />
                  <circle cx="322" cy="214" r="24" fill="#a98562" opacity="0.16" />
                  <circle cx="322" cy="214" r="7" fill="#191817" />
                  <circle cx="322" cy="214" r="3" fill="#f5f0e8" />
                </g>
                <g fill="#191817" fontFamily="Jost, sans-serif" fontSize="9" letterSpacing="3" opacity="0.38">
                  <text x="24" y="34">ALMATY</text>
                  <text x="512" y="438">43.2389° N</text>
                </g>
                <g stroke="#b6a48d" strokeWidth="1" opacity="0.7">
                  <path d="M250 214 H322" strokeDasharray="2 4" />
                  <path d="M322 214 V296" strokeDasharray="2 4" />
                </g>
              </svg>

              <div className="absolute left-4 top-4 border border-ink/15 bg-cream/90 px-3 py-2 backdrop-blur-sm">
                <p className="text-[7px] uppercase tracking-[0.24em] text-ink/65">ÉLAN Studio</p>
                <p className="mt-0.5 font-serif text-sm text-ink">Abay Avenue, 44</p>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-[#e8dfd0] via-[#e8dfd0]/85 to-transparent p-4 sm:p-5">
                <p className="text-[8px] uppercase leading-relaxed tracking-[0.2em] text-ink/65">
                  Map placeholder
                  <br />
                  Fictional demonstration location
                </p>
                <p className="font-serif text-lg italic text-bronze-deep">Almaty, KZ</p>
              </div>
            </div>

            <p className="mt-4 text-[8px] uppercase leading-relaxed tracking-[0.2em] text-ink/60">
              Fictional address and phone number · Not a real salon location
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
