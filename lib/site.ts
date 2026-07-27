// Single source of truth for the deployed public origin of this site.
// Everything SEO-facing (canonical/metadataBase, robots Host + Sitemap,
// sitemap <loc> URLs, and the JSON-LD @id/url graph) derives from this so the
// domain can never drift across files again.
//
// Set to the live B2B Healthcare Operations doorway domain. This is
// intentionally NOT the parent brand (www.aimerge.live) or the scorecard
// destination (aimerge.live/challenge/...), which stay distinct on purpose.
export const SITE_URL = "https://healthcareops.aimerge.live";
