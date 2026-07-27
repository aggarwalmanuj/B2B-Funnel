import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Canonical public origin comes from the shared lib/site.ts constant so
// robots, sitemap, metadata, and structured data can never diverge.

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Admin UI and API routes have no SEO value and should not be crawled.
      disallow: ["/admin", "/api"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
