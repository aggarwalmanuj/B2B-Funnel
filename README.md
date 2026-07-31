# B2B-Funnel

AI Merge, **Healthcare Operations Belief Score** landing page (free-score doorway).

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

- `app/page.tsx`, the landing page (Blocks 01-14, per the Healthcare Operations landing-page spec).
- `app/faq/`, `app/glossary/`, the answer-engine pages (see below).
- `app/layout.tsx`, fonts, metadata, global providers.
- `app/globals.css`, the Marine design tokens and component styles.
- `app/llms.txt/route.ts`, the AI-assistant summary, generated from the same data the site renders.
- `components/`, VSL player, testimonial reel, header, footer, FAQ, CTA, etc.
- `components/content-page.tsx`, the shared shell for every non-doorway route.
- `public/video/vsl-b2b-v1.mp4`, the hero VSL (captions burned in).

## Single sources of truth

Several things used to be written down in two or three places and drift apart.
Each now has exactly one home. Edit the source, not the copies:

| What | Lives in | Consumed by |
|---|---|---|
| Origin, brand, contact email | `lib/site.ts` | metadata, JSON-LD, robots, sitemap, footer |
| Route paths + `lastModified` | `lib/site.ts` (`ROUTES`) | `sitemap.ts`, each page's "Last updated" line, JSON-LD `dateModified` |
| FAQ questions and answers | `lib/faq.ts` | the homepage accordion, `/faq`, the FAQPage JSON-LD, `llms.txt` |
| Term definitions | `lib/glossary.ts` | `/glossary`, the DefinedTermSet JSON-LD, `llms.txt` |
| Internal cross-links | `lib/seo.ts` (`LINKS`) | every page's "Related pages" block, the 404 |

Bump a route's `updated` date **only** when its content actually changes: an
uncorroborated `lastmod` is a false freshness signal that Google discounts.

## Notes

- The free Healthcare Operations Belief Score is the only primary offer on this page.
- A business belief = a possible operating assumption the organization repeatedly
  acts as though true. The page never presents the score as an audit or certification.
- FAQ markup must always match visible FAQ copy; generating both from `lib/faq.ts`
  is what enforces that. Do not hand-write questions into either consumer.
- `llms.txt` is a route handler, not a static file. It must never also exist in
  `public/`, because `public/` is served ahead of route handlers.
- Items marked `TODO(launch)` in the source (live score URL, real product
  screenshots, patent/publication wording, proof, no-PHI form review) must be
  verified and approved before going live. `components/structured-data.tsx` also
  needs the VSL's real publish date, and its `duration` re-added once measured.
- `keyword-map.md` and `keyword-shortlist.csv` still describe the previous ADHD
  property (`adhd.aimerge.live`) and do not apply to this site.
