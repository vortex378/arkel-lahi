import type { MetadataRoute } from "next"
import { projects } from "@/content/site"
import { publishedArticles } from "@/content/articles"
import { updated } from "@/content/updated"
import { counterpart, languageAlternates, pairs } from "@/lib/i18n"
import { site } from "@/lib/seo"

const abs = (path: string) => `${site}${path === "/" ? "" : path}`

function entry(path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] {
  const langs = languageAlternates(path)
  return {
    url: abs(path),
    lastModified: new Date(lastModified),
    priority,
    ...(langs ? { alternates: { languages: Object.fromEntries(Object.entries(langs).map(([k, v]) => [k, abs(v)])) } } : {}),
  }
}

// Every indexable page in both languages. Drafts and error pages are never listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const english = ["/", "/hire", "/work", "/about", "/credentials", "/dotnet-azure-developer", "/full-stack-developer", "/ai-development", "/web-development", "/engineering", "/nightshift-legends", "/studio", "/contact"]
  const albanian = pairs.map(([, sq]) => sq)
  return [
    ...english.map((p) => entry(p, updated[p], p === "/" ? 1 : p === "/hire" ? 0.9 : 0.8)),
    ...albanian.map((p) => entry(p, updated[counterpart(p) ?? "/"], p === "/sq" ? 0.9 : 0.7)),
    ...projects.map((p) => entry(`/work/${p.slug}`, updated["/work/*"], 0.7)),
    ...publishedArticles.map((a) => entry(`/engineering/${a.slug}`, a.updated, 0.7)),
  ]
}
