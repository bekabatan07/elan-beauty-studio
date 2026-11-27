import type { Service, ServiceCategory } from "../types";

/**
 * Demo content. Prices are illustrative and not a real price list.
 * Photography sourced from Pexels (free-to-use stock) for portfolio purposes.
 */

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Manicure & Pedicure",
  "Facial Treatments",
  "Hair Care",
  "Makeup",
  "Brows & Lashes",
];

export const SERVICES: Service[] = [
  {
    id: "signature-manicure",
    name: "Signature Manicure",
    category: "Manicure & Pedicure",
    description:
      "A precise, unhurried manicure: shaping, cuticle work, a warm oil massage and a flawless finish in the shade you choose.",
    price: 9500,
    durationMinutes: 60,
    image: "/images/svc-manicure.webp",
    imageAlt: "Close-up of softly polished nude nails resting against cream fabric",
    featured: true,
  },
  {
    id: "spa-pedicure",
    name: "Spa Pedicure",
    category: "Manicure & Pedicure",
    description:
      "A restorative foot ritual with a mineral soak, gentle exfoliation, callus care and a long, warming massage.",
    price: 14500,
    durationMinutes: 75,
    image: "/images/svc-pedicure.webp",
    imageAlt: "Pedicure treatment being carried out with a warm towel and precision tools",
  },
  {
    id: "gel-extension",
    name: "Gel Extension & Nail Art",
    category: "Manicure & Pedicure",
    description:
      "Sculpted extensions built for a natural silhouette, finished with a bespoke, minimal design from our studio archive.",
    price: 22000,
    durationMinutes: 120,
    image: "/images/svc-gel.webp",
    imageAlt: "Hand holding a bottle of gel polish over a soft beige coat",
  },
  {
    id: "signature-facial",
    name: "Signature Facial",
    category: "Facial Treatments",
    description:
      "A diagnostic-led facial that balances hydration and texture through double cleansing, enzymatic exfoliation and massage.",
    price: 18000,
    durationMinutes: 60,
    image: "/images/svc-facial.webp",
    imageAlt: "Relaxed guest receiving a facial massage with white cotton gloves",
    featured: true,
  },
  {
    id: "hydra-glow",
    name: "Hydra Glow Ritual",
    category: "Facial Treatments",
    description:
      "Our deepest hydration treatment: layered serums, lymphatic massage and a cooling finish for immediate luminosity.",
    price: 26000,
    durationMinutes: 75,
    image: "/images/svc-hydra.webp",
    imageAlt: "Aesthetician performing a sculpting facial massage in warm light",
  },
  {
    id: "signature-blowout",
    name: "Signature Blowout & Style",
    category: "Hair Care",
    description:
      "A considered wash, scalp ritual and blow-dry shaped to the way you actually wear your hair, with a finish made to last.",
    price: 12000,
    durationMinutes: 45,
    image: "/images/svc-blowout.webp",
    imageAlt: "Hair stylist arranging a soft blonde chignon",
  },
  {
    id: "balayage-gloss",
    name: "Balayage & Gloss",
    category: "Hair Care",
    description:
      "Hand-painted dimension and a translucent gloss, developed with our colourist to grow out beautifully over months.",
    price: 38000,
    durationMinutes: 180,
    image: "/images/svc-balayage.webp",
    imageAlt: "Colourist applying hair colour in a softly lit salon",
    featured: true,
  },
  {
    id: "occasion-styling",
    name: "Occasion Styling",
    category: "Hair Care",
    description:
      "Editorial, event-ready hair — from a low chignon to a clean wave — designed around your outfit and the evening ahead.",
    price: 15000,
    durationMinutes: 60,
    image: "/images/svc-occasion.webp",
    imageAlt: "Back view of an elegant low chignon with soft face-framing strands",
  },
  {
    id: "evening-makeup",
    name: "Evening Makeup",
    category: "Makeup",
    description:
      "Skin-first makeup with quiet definition: a warm complexion, sculpted eyes and a lip chosen to suit the light.",
    price: 16000,
    durationMinutes: 60,
    image: "/images/svc-makeup.webp",
    imageAlt: "Makeup artist applying lip colour in warm studio light",
  },
  {
    id: "bridal-makeup",
    name: "Bridal & Editorial Makeup",
    category: "Makeup",
    description:
      "A private trial, a considered palette and a long-wearing finish — created for photographs as much as for the room.",
    price: 28000,
    durationMinutes: 90,
    image: "/images/svc-bridal.webp",
    imageAlt: "Bridal makeup being applied by a makeup artist before an event",
  },
  {
    id: "brow-architecture",
    name: "Brow Architecture",
    category: "Brows & Lashes",
    description:
      "Mapping, shaping and tinting tailored to your bone structure — a brow that looks naturally, unmistakably yours.",
    price: 8500,
    durationMinutes: 40,
    image: "/images/svc-brow.webp",
    imageAlt: "Eyebrow being precisely defined with a fine pencil",
  },
  {
    id: "lash-lift",
    name: "Lash Lift & Tint",
    category: "Brows & Lashes",
    description:
      "A low-maintenance lift that opens the eye, finished with a tint and a nourishing conditioning treatment.",
    price: 13500,
    durationMinutes: 60,
    image: "/images/svc-lash.webp",
    imageAlt: "Close-up of an eye with lifted, defined lash extensions",
  },
];

export const PRICE_FORMATTER = new Intl.NumberFormat("en-US");
