import Link from "next/link"
import { publishedArticles, readingMinutes } from "@/content/articles"
import { Arrow } from "@/components/project-card"
import type { Locale } from "@/lib/i18n"

const fmt = (iso: string, locale: Locale) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString(locale === "sq" ? "sq-AL" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

// Published articles only; drafts never appear in lists.
export function JournalList({ locale = "en", limit }: { locale?: Locale; limit?: number }) {
  const items = limit ? publishedArticles.slice(0, limit) : publishedArticles
  return (
    <ul className="border-t border-[rgb(140_165_255/0.14)]">
      {items.map((a) => (
        <li key={a.slug} data-reveal className="border-b border-[rgb(140_165_255/0.14)]">
          <Link href={`/engineering/${a.slug}`} hrefLang="en" className="group grid gap-3 py-8 md:grid-cols-[11rem_minmax(0,1fr)_auto] md:gap-8">
            <span className="text-[0.92rem] text-dim">
              <time dateTime={a.published}>{fmt(a.published, locale)}</time>
              <span className="block">
                {readingMinutes(a)} min {locale === "sq" ? "lexim" : "read"}
                {locale === "sq" && ", anglisht"}
              </span>
            </span>
            <span className="min-w-0">
              <span className="block text-[clamp(1.3rem,2.2vw,1.65rem)] font-[700] leading-snug text-ink [font-stretch:108%] transition-colors group-hover:text-white">
                {a.title}
              </span>
              <span className="mt-2 block text-mist">{a.description}</span>
              <span className="mt-3 block text-[0.88rem] text-dim">{a.topics.join(", ")}</span>
            </span>
            <Arrow className="hidden h-5 w-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
