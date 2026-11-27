import { Info } from "lucide-react";
import { SITE } from "../../data/site";
import { BookingForm } from "../booking/BookingForm";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

interface BookingProps {
  prefill: { serviceId: string; token: number };
}

export function Booking({ prefill }: BookingProps) {
  return (
    <section id="booking" aria-labelledby="booking-title" className="section-pad bg-cream-deep/60">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="booking-title"
                index="05"
                label="Appointments"
                title={
                  <>
                    Reserve your
                    <br />
                    <em className="italic text-bronze-deep">moment.</em>
                  </>
                }
              />

              <p className="mt-6 max-w-md text-[0.92rem] leading-[1.85] text-ink-soft/80">
                Appointments at ÉLAN are private and unhurried. Share a preferred date and
                we will compose a request around the service and specialist you choose.
              </p>

              <div className="mt-8 border border-bronze/35 bg-bronze/[0.07] p-5">
                <div className="flex items-start gap-3">
                  <Info size={16} strokeWidth={1.25} className="mt-0.5 shrink-0 text-bronze-deep" aria-hidden="true" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-bronze-deep">
                      Demonstration only
                    </p>
                    <p className="mt-2 text-[0.76rem] leading-relaxed text-ink-soft/75">
                      This form is a simulated booking experience. No appointment is created,
                      no message is sent, and no personal data is stored or transmitted.
                    </p>
                  </div>
                </div>
              </div>

              <dl className="mt-8 border-t border-ink/12">
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3.5">
                  <dt className="text-[8px] uppercase tracking-[0.24em] text-ink/65">Studio</dt>
                  <dd className="text-right text-[0.82rem] text-ink/75">
                    {SITE.addressLine1}, {SITE.city}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3.5">
                  <dt className="text-[8px] uppercase tracking-[0.24em] text-ink/65">Hours</dt>
                  <dd className="text-right text-[0.82rem] text-ink/75">Tue — Sun · 10:00 — 20:00</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3.5">
                  <dt className="text-[8px] uppercase tracking-[0.24em] text-ink/65">Telephone</dt>
                  <dd className="text-right text-[0.82rem] text-ink/75">
                    <a href={SITE.phoneHref} className="link-underline">
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3.5">
                  <dt className="text-[8px] uppercase tracking-[0.24em] text-ink/65">Payment</dt>
                  <dd className="text-right text-[0.82rem] text-ink/75">Not requested</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <BookingForm prefill={prefill} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
