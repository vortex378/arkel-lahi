import type { MetadataRoute } from "next"
import { person, projects } from "@/content/site"

// Updated on each deploy of the site.
const lastModified = new Date("2026-12-19")

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/nightshift-legends", "/about", "/credentials", "/studio", "/contact"]
  return [
    ...pages.map((path) => ({
      url: `${person.site}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${person.site}/work/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
