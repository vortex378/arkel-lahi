import type { MetadataRoute } from "next"
import { site } from "@/lib/seo"

// Everything public is crawlable. Drafts carry their own noindex tag rather than a robots.txt block,
// so search engines can read that signal.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site}/sitemap.xml`,
    host: site,
  }
}
