# B2B-Funnel

AI Merge — **Healthcare Operations Belief Score** landing page (free-score doorway).

Built on Next.js 16 (App Router, Turbopack) with the "Marine" design system:
deep-navy ground + a single teal accent, Fraunces display + Inter UI.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
```

## Structure

- `app/page.tsx` — the landing page (Blocks 01–14, per the Healthcare Operations landing-page spec).
- `app/layout.tsx` — fonts, metadata, global providers.
- `app/globals.css` — the Marine design tokens and component styles.
- `components/` — VSL player, testimonial reel, header, footer, FAQ, CTA, etc.
- `public/video/vsl-b2b-v1.mp4` — the hero VSL (captions burned in).

## Notes

- The free Healthcare Operations Belief Score is the only primary offer on this page.
- A business belief = a possible operating assumption the organization repeatedly
  acts as though true. The page never presents the score as an audit or certification.
- Items marked `TODO(launch)` in the source (live score URL, real product
  screenshots, patent/publication wording, proof, no-PHI form review) must be
  verified and approved before going live.
