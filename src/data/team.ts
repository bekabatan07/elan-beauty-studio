import type { TeamMember } from "../types";

/** Fictional team profiles created for this portfolio demonstration. */
export const TEAM: TeamMember[] = [
  {
    id: "anel",
    name: "Anel Sadykova",
    role: "Founder & Creative Director",
    experience: 14,
    image: "/images/team-anel.webp",
    alt: "Portrait of Anel Sadykova, founder of ÉLAN Beauty Studio",
    note: "Shape, restraint and the belief that beauty should feel like you.",
  },
  {
    id: "dana",
    name: "Dana Iskakova",
    role: "Lead Nail Artist",
    experience: 8,
    image: "/images/team-dana.webp",
    alt: "Portrait of Dana Iskakova, lead nail artist",
    note: "Known for a clean silhouette and the quietest possible detail.",
  },
  {
    id: "mira",
    name: "Mira Tolegen",
    role: "Senior Aesthetician",
    experience: 11,
    image: "/images/team-mira.webp",
    alt: "Portrait of Mira Tolegen, senior aesthetician",
    note: "Skin health first; results that show up slowly and stay.",
  },
  {
    id: "aisha",
    name: "Aisha Nurlan",
    role: "Hair Stylist & Colourist",
    experience: 7,
    image: "/images/team-aisha.webp",
    alt: "Portrait of Aisha Nurlan, hair stylist and colourist",
    note: "Colour with warmth, movement and an easy grow-out.",
  },
];

export const SPECIALISTS = TEAM.map((member) => ({
  id: member.id,
  name: member.name,
  role: member.role,
}));
