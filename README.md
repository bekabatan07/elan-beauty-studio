# ÉLAN Beauty Studio

A fictional luxury beauty atelier in Almaty, built as a front-end portfolio project.
The site is a single-page React application with an editorial, print-inspired visual
language: warm cream and bronze tones, Cormorant Garamond display type, Jost for UI text,
large photography and restrained motion.

**Everything on the site is demonstration content.** The studio, team, prices, reviews,
address, phone number, Instagram handle and map are fictional. The booking form is a
simulated interaction — nothing is sent, stored or received by a real salon.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- lucide-react icons
- Self-hosted fonts and optimised local WebP imagery

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Live site

Published with GitHub Pages: **https://bekabatan07.github.io/elan-beauty-studio/**

```bash
npm run build:pages   # builds with the /elan-beauty-studio/ base path
```

The `dist` folder is deployed to the `gh-pages` branch. `npm run build` (without
`--base`) is used for local preview and keeps root-relative asset URLs.

## Structure

```
src/
  components/
    booking/     Booking form, validation, confirmation state
    layout/      Header, mobile menu, footer, marquee
    sections/    Hero, services, studio, team, gallery, booking, testimonials, contact
    ui/          Buttons, reveal wrapper, section heading, logo, lightbox
  data/          Services, team, gallery, testimonials and site content
  hooks/         Reveal observer, scroll lock, scrolled state
  lib/           Class name helper, booking validation and phone formatting
  index.css      Tailwind theme tokens, fonts, shared utilities
```

## Notes

- All photography is free-to-use stock imagery from [Pexels](https://www.pexels.com),
  downloaded and converted to WebP for this demo.
- Fonts are self-hosted Cormorant Garamond and Jost files under `public/fonts`.
- Accessibility checks: colour contrast, focus handling, focus trapping in the menu and
  lightbox, reduced-motion support and keyboard navigation are implemented.
- The sample reviews and team profiles are explicitly labelled as fictional in the UI.
