export const SITE = {
  name: "ÉLAN Beauty Studio",
  shortName: "ÉLAN",
  city: "Almaty",
  country: "Kazakhstan",
  tagline: "Beauty is an art.",
  description:
    "A quiet beauty atelier in Almaty. Manicure, skin, hair, makeup and brow artistry — by appointment only.",
  established: "2018",
  phoneDisplay: "+7 727 000 00 00",
  phoneHref: "tel:+77270000000",
  addressLine1: "44 Abay Avenue",
  addressLine2: "Almaty 050000, Kazakhstan",
  instagramHandle: "@elan.studio.almaty",
  email: "studio@elan-demo.kz",
  hours: [
    { days: "Tuesday — Friday", time: "10:00 — 20:00" },
    { days: "Saturday — Sunday", time: "10:00 — 19:00" },
    { days: "Monday", time: "Closed" },
  ],
  bookingNote:
    "This is a demonstration website. Appointment requests are simulated in the browser only — nothing is sent, stored or received by a real salon.",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Team", href: "#team" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export const TIME_SLOTS = [
  "10:00",
  "11:30",
  "13:00",
  "14:30",
  "16:00",
  "17:30",
  "19:00",
] as const;

export type TimeSlot = (typeof TIME_SLOTS)[number];

/** Deterministic "already booked" slots so the demo feels alive without a backend. */
export function getUnavailableSlots(date: string | null): string[] {
  if (!date) return [];
  let hash = 0;
  for (let i = 0; i < date.length; i += 1) {
    hash = (hash * 31 + date.charCodeAt(i)) % 9973;
  }
  const first = TIME_SLOTS[hash % TIME_SLOTS.length];
  const second = TIME_SLOTS[(hash + 3) % TIME_SLOTS.length];
  return Array.from(new Set([first, second]));
}
