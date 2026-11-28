import type { MetadataRoute } from "next"
import { person, projects } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/credentials", "/studio", "/contact"]
  return [
    ...pages.map((path) => ({
      url: `${person.site}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${person.site}/work/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
