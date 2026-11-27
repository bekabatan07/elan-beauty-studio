import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "../../data/site";
import { SERVICE_CATEGORIES } from "../../data/services";
import { Logo } from "../ui/Logo";

const SOCIALS = [
  { label: "Instagram", handle: "@elan.studio.almaty" },
  { label: "Pinterest", handle: "ÉLAN Archive" },
  { label: "Telegram", handle: "Coming soon" },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="container-lux relative z-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href="#home" aria-label="ÉLAN Beauty Studio — back to top">
              <Logo dark />
            </a>
            <p className="mt-6 max-w-xs font-serif text-2xl italic leading-snug text-beige/85">
              Beauty is an art — and you are the point of view.
            </p>
            <p className="mt-6 max-w-xs text-[0.78rem] leading-relaxed text-cream/60">
              A fictional beauty atelier created as a front-end portfolio project.
              Almaty, Kazakhstan.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className="text-[8px] uppercase tracking-[0.28em] text-cream/60">Explore</h2>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline text-[0.82rem] text-cream/65 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[8px] uppercase tracking-[0.28em] text-cream/60">Services</h2>
            <ul className="mt-5 space-y-3">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#services"
                    className="link-underline text-[0.82rem] text-cream/65 transition-colors hover:text-cream"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[8px] uppercase tracking-[0.28em] text-cream/60">Visit</h2>
            <address className="mt-5 space-y-3 not-italic text-[0.82rem] leading-relaxed text-cream/60">
              <p>
                {SITE.addressLine1}
                <br />
                {SITE.addressLine2}
              </p>
              <p>
                <a href={SITE.phoneHref} className="link-underline hover:text-cream">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="text-cream/60">
                Tue — Sun · 10:00 — 20:00
                <br />
                Monday closed
              </p>
            </address>

            <ul className="mt-6 space-y-2">
              {SOCIALS.map((social) => (
                <li key={social.label} className="flex items-baseline gap-2 text-[0.75rem] text-cream/65">
                  <span className="min-w-[4.5rem] uppercase tracking-[0.16em] text-[7px] text-cream/60">
                    {social.label}
                  </span>
                  <span>{social.handle}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[7px] uppercase tracking-[0.18em] text-cream/55">Social handles are placeholders</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/12 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[8px] uppercase tracking-[0.22em] text-cream/60">
            © {CURRENT_YEAR} ÉLAN Beauty Studio · Portfolio demo
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <p className="text-[8px] tracking-[0.08em] text-cream/60">
              Demo imagery via Pexels. All names, prices and contact details are fictional.
            </p>
            <a
              href="#home"
              className="group inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.22em] text-cream/65 transition-colors hover:text-cream"
            >
              Top
              <ArrowUp
                size={12}
                strokeWidth={1.25}
                className="transition-transform duration-500 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative flex select-none justify-center overflow-hidden">
        <span className="footer-wordmark" />
      </div>
    </footer>
  );
}
