import Link from "next/link"
import type { Crumb } from "@/lib/seo"
import { ui } from "@/i18n/ui"
import type { Locale } from "@/lib/i18n"

// Visible trail that matches the BreadcrumbList in the page's JSON-LD.
export function Breadcrumbs({ crumbs, locale = "en", className = "" }: { crumbs: Crumb[]; locale?: Locale; className?: string }) {
  return (
    <nav aria-label={ui[locale].breadcrumbLabel} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.88rem] text-dim">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-mist">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className="transition-colors hover:text-white">
                    {c.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
