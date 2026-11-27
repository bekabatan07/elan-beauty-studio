export interface BookingValues {
  name: string;
  phone: string;
  serviceId: string;
  specialistId: string;
  date: string;
  time: string;
}

export type BookingErrors = Partial<Record<keyof BookingValues, string>>;

export const KZ_PHONE_PATTERN = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

/** Formats a Kazakhstani number as +7 (701) 234-56-78 while typing. */
export function formatPhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  const rest = digits.slice(1);
  let output = "+7";
  if (rest.length > 0) output += ` (${rest.slice(0, 3)}`;
  if (rest.length >= 3) output += ")";
  if (rest.length > 3) output += ` ${rest.slice(3, 6)}`;
  if (rest.length > 6) output += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) output += `-${rest.slice(8, 10)}`;
  return output;
}

/** Local (not UTC) ISO date, safe for <input type="date" />. */
export function toLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function parseLocalDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function isClosedDay(value: string): boolean {
  const date = parseLocalDate(value);
  return date ? date.getDay() === 1 : false;
}

export function formatDateLong(value: string): string {
  const date = parseLocalDate(value);
  if (!date) return value;
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function validateBooking(values: BookingValues): BookingErrors {
  const errors: BookingErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your full name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Please enter at least two characters.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!KZ_PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = "Use a full number in the format +7 (701) 234-56-78.";
  }

  if (!values.serviceId) {
    errors.serviceId = "Please choose a service.";
  }

  if (!values.date) {
    errors.date = "Please choose a preferred date.";
  } else if (isClosedDay(values.date)) {
    errors.date = "The studio is closed on Mondays. Please choose another day.";
  }

  if (!values.time) {
    errors.time = "Please select an available time.";
  }

  return errors;
}
