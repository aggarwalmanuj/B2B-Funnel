import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// `lastModified` used to be `new Date()`, so every route claimed to have
// changed at build time. Redeploying an unrelated component republished all six
// URLs as "just updated", which is a false freshness signal: Google discounts
// (and eventually ignores) a lastmod it cannot corroborate against the actual
// page content, costing the site the crawl-scheduling benefit lastmod exists to
// provide. These are the real dates the content last changed, matching the
// "Last updated:" line rendered on each legal page. Update the date here when
// you update the copy.
const LAST_MODIFIED = {
  home: "2026-07-28",
  privacy: "2026-06-11",
  terms: "2026-06-11",
  aiDataDisclosure: "2026-07-14",
  medicalDisclaimer: "2026-07-14",
  accessibility: "2026-07-14",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // Public marketing routes only, /admin and /api are intentionally excluded.
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED.home,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: LAST_MODIFIED.privacy,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: LAST_MODIFIED.terms,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/ai-data-disclosure`,
      lastModified: LAST_MODIFIED.aiDataDisclosure,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/medical-disclaimer`,
      lastModified: LAST_MODIFIED.medicalDisclaimer,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/accessibility`,
      lastModified: LAST_MODIFIED.accessibility,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
