# Anvay Electronics — PCB Assembly & Electronics Manufacturing

Marketing website for Anvay Electronics, built with Next.js (App Router), TypeScript,
Tailwind CSS v4 and Framer Motion. Static content, statically generated
(SSG) at build time — no backend, no database. Built from the plan in
`implementation_docs/`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Structure

- `src/app/` — one route per page (`/`, `/capabilities`, `/services`,
  `/process`, `/quality`, `/industries`, `/about`, `/contact`, `/privacy`,
  `/terms`), plus `sitemap.ts`, `robots.ts`, `icon.svg`, `apple-icon.tsx`,
  `opengraph-image.tsx`.
- `src/components/` — `layout/` (Navbar, MobileMenu, Footer, WhatsApp
  button, mobile CTA bar), `ui/` (buttons, cards, section heading, etc.),
  `home/` (homepage sections), `svg/` (logo + decorative PCB trace art).
- `src/data/` — services, process steps, industries, capabilities matrix.
- `src/lib/site.ts` — all business constants (phone, WhatsApp, email,
  location, nav links). Update this file when real contact details change.

## Before public launch

Carried over from `implementation_docs/04_IMPLEMENTATION_PLAN.md` §24, plus
decisions made during this build:

- [ ] Confirm domain and set `NEXT_PUBLIC_SITE_URL` (currently defaults to
      the placeholder `https://anvayelectronics.com` in `src/lib/site.ts`).
- [ ] Replace the placeholder contact email in `src/lib/site.ts` with a real
      business address once one exists.
- [ ] Verify every capability status in `src/data/capabilities.ts` against
      actual installed equipment (AOI/SPI/X-ray are marked "not offered" —
      leave them that way until installed).
- [ ] Replace stock/generated imagery in `public/images/` with real
      facility photography once available (see "Imagery" below).
- [ ] Legal review of `/privacy` and `/terms` (currently placeholder copy).
- [ ] Confirm working hours shown on `/contact`.

## Imagery

Hero and section photos are real, freely-licensed photos sourced from
Unsplash (Unsplash License — free for commercial use). PCB trace overlays,
the logo mark and diagrams are custom inline SVG. Swap the files in
`public/images/` for actual Anvay Electronics facility photography when available —
that's explicitly called out in the plan as the highest-value future
improvement.

## Suggested improvements beyond the V1 plan

- The plan specified React + Vite + JS; this build uses Next.js + TypeScript
  per this project's requirements (SSR/SSG-friendly, native Metadata API).
- Added portal-based mobile menu, JSON-LD (Organization/WebSite/
  BreadcrumbList), auto-generated favicon/apple-icon/OG image, and a
  persistent mobile bottom CTA bar — these extend the plan rather than
  replace it.
- Consider per-page custom OG images (currently one shared site-wide image).
- Consider swapping Unsplash photography for owned facility photos and
  adding a real map once the facility address is finalized.
