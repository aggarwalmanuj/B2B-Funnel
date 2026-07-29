// Per-page SEO metadata builder.
//
// Why this exists: Next merges metadata SHALLOWLY down the route tree. Any
// field a page does not set is inherited verbatim from app/layout.tsx. That
// made every legal page inherit the root layout's `alternates.canonical: "/"`
// and its `openGraph.url: "/"`, so all five sub-pages told Google "the real
// version of me is the homepage" while sitemap.xml simultaneously submitted
// them for indexing. Routing every page through this helper makes the canonical
// and og:url impossible to forget, and impossible to drift from each other.
//
// `path` is a root-relative path ("/privacy"). It resolves against
// `metadataBase` (lib/site.ts), so the emitted URLs always match sitemap.xml.

import type { Metadata } from "next";

/** Suffix used by the root layout's title template, repeated here because
 *  openGraph/twitter titles are set as `absolute` (see below). */
const BRAND_SUFFIX = "AI Merge";

// Setting `openGraph` on a page REPLACES the inherited object wholesale, and
// that includes the og:image the app/opengraph-image.tsx file convention
// contributes via the root layout. Without re-declaring it here, every legal
// page would share with no preview card at all. These values mirror the `size`
// and `alt` exports in app/opengraph-image.tsx; keep them in sync if that card
// changes. Width/height let crawlers reserve the slot without fetching first.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Your organization may already have the answers.",
  type: "image/png",
} as const;

// twitter-image.tsx re-exports the same card, so the dimensions match.
const TWITTER_IMAGE = { ...OG_IMAGE, url: "/twitter-image" } as const;

export function pageMetadata({
  title,
  description,
  path,
}: {
  /** Bare page title. The root layout's "%s · AI Merge" template appends the
   *  brand for <title>; og/twitter get the branded string explicitly. */
  title: string;
  description: string;
  /** Root-relative path of this route, e.g. "/privacy". */
  path: string;
}): Metadata {
  const branded = `${title} · ${BRAND_SUFFIX}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      // `absolute` bypasses the parent title template, so the brand suffix is
      // applied exactly once no matter how the template later changes.
      title: { absolute: branded },
      description,
      url: path,
      type: "website",
      siteName: BRAND_SUFFIX,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: { absolute: branded },
      description,
      images: [TWITTER_IMAGE],
    },
  };
}
