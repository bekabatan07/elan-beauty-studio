import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Check, ChevronDown, Info } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES, PRICE_FORMATTER } from "../../data/services";
import { SPECIALISTS } from "../../data/team";
import { TIME_SLOTS, getUnavailableSlots } from "../../data/site";
import type { BookingSuccess } from "../../types";
import {
  addDays,
  formatDateLong,
  formatPhone,
  isClosedDay,
  KZ_PHONE_PATTERN,
  toLocalISODate,
  validateBooking,
  type BookingErrors,
  type BookingValues,
} from "../../lib/booking";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";

interface BookingFormProps {
  prefill: { serviceId: string; token: number };
}

type FieldKey = keyof BookingValues;

const EMPTY: BookingValues = {
  name: "",
  phone: "",
  serviceId: "",
  specialistId: "any",
  date: "",
  time: "",
};

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

function Field({ label, htmlFor, error, hint, required, className, children }: FieldProps) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="text-[8.5px] uppercase tracking-[0.24em] text-ink/65"
        >
          {label}
          {required ? (
            <span className="ml-1 text-bronze-deep" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {hint ? <span className="text-[8px] tracking-[0.08em] text-ink/60">{hint}</span> : null}
      </div>
      <div className="mt-2.5">{children}</div>
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-2 text-[0.7rem] leading-relaxed text-[#8f3a2c]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BookingForm({ prefill }: BookingFormProps) {
  const [values, setValues] = useState<BookingValues>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [success, setSuccess] = useState<BookingSuccess | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const today = useMemo(() => new Date(), []);
  const todayISO = useMemo(() => toLocalISODate(today), [today]);
  const maxISO = useMemo(() => toLocalISODate(addDays(today, 90)), [today]);
  const errors: BookingErrors = validateBooking(values);

  const selectedService = SERVICES.find((service) => service.id === values.serviceId);
  const bookedSlots = getUnavailableSlots(values.date);
  const dateIsClosed = values.date ? isClosedDay(values.date) : false;
  const timesDisabled = !values.date || dateIsClosed;

  useEffect(() => {
    if (!prefill.token || !prefill.serviceId) return;
    setValues((current) => ({ ...current, serviceId: prefill.serviceId, time: "" }));
    setSuccess(null);
    setAttempted(false);
  }, [prefill.token, prefill.serviceId]);

  const setField = (field: FieldKey, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
      ...(field === "date" ? { time: "" } : {}),
    }));
  };

  const markTouched = (field: FieldKey) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const showError = (field: FieldKey) => (touched[field] || attempted ? errors[field] : undefined);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);

    if (Object.keys(errors).length > 0) {
      window.setTimeout(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      }, 40);
      return;
    }

    setSuccess({
      name: values.name.trim(),
      serviceName: selectedService?.name ?? "Service",
      specialistName:
        values.specialistId === "any"
          ? "No preference"
          : (SPECIALISTS.find((member) => member.id === values.specialistId)?.name ?? "No preference"),
      date: formatDateLong(values.date),
      time: values.time,
    });
    window.setTimeout(() => {
      const panel = document.getElementById("booking-form-panel");
      panel?.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("booking-success-title")?.focus({ preventScroll: true });
    }, 30);
  };

  const reset = () => {
    setValues(EMPTY);
    setTouched({});
    setAttempted(false);
    setSuccess(null);
  };

  if (success) {
    return (
      <div id="booking-form-panel" className="animate-fade scroll-mt-28 border border-ink/12 bg-paper p-6 sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-bronze/40 bg-bronze/10">
          <Check size={22} strokeWidth={1.25} className="text-bronze-deep" aria-hidden="true" />
        </div>
        <p className="mt-6 text-[8.5px] uppercase tracking-[0.26em] text-bronze-deep">Demo request composed</p>
        <h3
          id="booking-success-title"
          role="status"
          tabIndex={-1}
          className="mt-3 scroll-mt-28 font-serif text-[2.2rem] leading-[1.05] text-ink focus:outline-none"
        >
          Thank you, {success.name.split(" ")[0]}.
        </h3>
        <p className="mt-4 max-w-md text-[0.88rem] leading-relaxed text-ink-soft/75">
          Your appointment request has been composed in this browser. This is a demonstration:
          nothing has been sent to a salon and no booking has been made.
        </p>

        <dl className="mt-8 border-t border-ink/12">
          {[
            ["Service", success.serviceName],
            ["Specialist", success.specialistName],
            ["Date", success.date],
            ["Time", success.time],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 py-3.5">
              <dt className="text-[8px] uppercase tracking-[0.24em] text-ink/65">{label}</dt>
              <dd className="text-[0.88rem] text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button onClick={reset} variant="outline">
            Make another request
          </Button>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-2 py-4 text-[9px] uppercase tracking-[0.24em] text-ink/65 transition-colors hover:text-ink"
          >
            Back to services
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      id="booking-form-panel"
      noValidate
      onSubmit={handleSubmit}
      className="scroll-mt-28 border border-ink/12 bg-paper p-6 sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6">
        <div>
          <p className="text-[8px] uppercase tracking-[0.26em] text-bronze-deep">Appointment request</p>
          <h3 className="mt-2 font-serif text-[1.9rem] leading-none text-ink sm:text-[2.15rem]">
            Tell us a little about you.
          </h3>
        </div>
        <p className="text-[8px] uppercase tracking-[0.14em] text-ink/60">* Required</p>
      </div>

      <div className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="booking-name" required error={showError("name")}>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Aigerim Sadykova"
            className="field-input"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            onBlur={() => markTouched("name")}
            aria-invalid={Boolean(showError("name"))}
            aria-describedby={showError("name") ? "booking-name-error" : undefined}
          />
        </Field>

        <Field label="Phone number" htmlFor="booking-phone" required error={showError("phone")}>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (701) 234-56-78"
            className="field-input tracking-[0.04em]"
            value={values.phone}
            onChange={(event) => setField("phone", formatPhone(event.target.value))}
            onBlur={() => {
              markTouched("phone");
              if (values.phone && KZ_PHONE_PATTERN.test(values.phone)) {
                setField("phone", values.phone.trim());
              }
            }}
            aria-invalid={Boolean(showError("phone"))}
            aria-describedby={showError("phone") ? "booking-phone-error" : undefined}
          />
        </Field>

        <Field
          label="Service"
          htmlFor="booking-service"
          required
          error={showError("serviceId")}
          className="sm:col-span-2"
          hint={
            selectedService
              ? `${selectedService.durationMinutes} min · ${PRICE_FORMATTER.format(selectedService.price)} ₸`
              : undefined
          }
        >
          <div className="relative">
            <select
              id="booking-service"
              name="service"
              className="field-input appearance-none pr-10"
              value={values.serviceId}
              onChange={(event) => setField("serviceId", event.target.value)}
              onBlur={() => markTouched("serviceId")}
              aria-invalid={Boolean(showError("serviceId"))}
              aria-describedby={showError("serviceId") ? "booking-service-error" : undefined}
            >
              <option value="">Select a service</option>
              {SERVICE_CATEGORIES.map((category) => (
                <optgroup key={category} label={category}>
                  {SERVICES.filter((service) => service.category === category).map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} — {PRICE_FORMATTER.format(service.price)} ₸
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown
              size={15}
              strokeWidth={1.25}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/65"
              aria-hidden="true"
            />
          </div>
        </Field>

        <Field
          label="Specialist"
          htmlFor="booking-specialist"
          error={showError("specialistId")}
          hint="Optional"
        >
          <div className="relative">
            <select
              id="booking-specialist"
              name="specialist"
              className="field-input appearance-none pr-10"
              value={values.specialistId}
              onChange={(event) => setField("specialistId", event.target.value)}
            >
              <option value="any">No preference</option>
              {SPECIALISTS.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} — {member.role}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              strokeWidth={1.25}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/65"
              aria-hidden="true"
            />
          </div>
        </Field>

        <Field
          label="Preferred date"
          htmlFor="booking-date"
          required
          error={showError("date")}
          hint="Closed Mondays"
        >
          <input
            id="booking-date"
            name="date"
            type="date"
            className="field-input [color-scheme:light]"
            min={todayISO}
            max={maxISO}
            value={values.date}
            onChange={(event) => setField("date", event.target.value)}
            onBlur={() => markTouched("date")}
            aria-invalid={Boolean(showError("date"))}
            aria-describedby={showError("date") ? "booking-date-error" : undefined}
          />
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className="text-[8.5px] uppercase tracking-[0.24em] text-ink/65">
            Preferred time
            <span className="ml-1 text-bronze-deep" aria-hidden="true">
              *
            </span>
          </legend>

          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {TIME_SLOTS.map((slot) => {
              const isBooked = bookedSlots.includes(slot);
              const disabled = timesDisabled || isBooked;
              const selected = values.time === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={disabled}
                  aria-pressed={selected}
                  onClick={() => setField("time", slot)}
                  className={cn(
                    "border py-3 text-[10px] tracking-[0.12em] transition-colors duration-300",
                    selected
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/15 text-ink/65 hover:border-ink/45 hover:text-ink",
                    disabled && "cursor-not-allowed border-ink/8 text-ink/25 hover:border-ink/8",
                    disabled && isBooked && "line-through",
                  )}
                >
                  {slot}
                  {isBooked ? <span className="sr-only"> — unavailable</span> : null}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[8px] uppercase tracking-[0.16em] text-ink/60">
              {!values.date
                ? "Select a date to view availability"
                : dateIsClosed
                  ? "Monday — studio closed"
                  : "Some times are marked booked for this demo"}
            </p>
            {showError("time") ? (
              <p id="booking-time-error" role="alert" className="text-[0.7rem] text-[#8f3a2c]">
                {showError("time")}
              </p>
            ) : null}
          </div>
        </fieldset>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-ink/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex max-w-xs items-start gap-2 text-[0.68rem] leading-relaxed text-ink/65">
          <Info size={13} strokeWidth={1.25} className="mt-0.5 shrink-0" aria-hidden="true" />
          Simulated form. Your details never leave this page.
        </p>
        <Button type="submit" className="w-full sm:w-auto">
          Request Appointment
        </Button>
      </div>
    </form>
  );
}
