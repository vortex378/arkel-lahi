import type { CSSProperties } from "react"
import { Arrow, rgbOf } from "@/components/project-card"
import type { LiveSite } from "@/content/site"

// An index of live sites: big names, one row each. Hovering a row floods it with that site's colour
// and floats a screenshot of the site beside the pointer (SitePreview). Tablets show a thumbnail in the
// row; phones get a swipeable strip of cards with the full screenshot on top.
export function LiveSiteList({ sites }: { sites: LiveSite[] }) {
  return (
    <ul className="site-list border-t border-[rgb(140_165_255/0.14)]">
      {sites.map((s) => (
        <li key={s.href} data-reveal className="border-b border-[rgb(140_165_255/0.14)]">
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Visit"
            data-shot={s.shot}
            data-accent={rgbOf(s.accent)}
            className="site-row group"
            style={{ "--accent": rgbOf(s.accent) } as CSSProperties}
          >
            <span aria-hidden="true" className="site-row-fill" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.shot.replace("/sites/", "/sites/thumb/")} srcSet={`${s.shot.replace("/sites/", "/sites/thumb/")} 240w, ${s.shot} 960w`} sizes="(max-width: 767px) 80vw, 104px" alt="" width={240} height={152} loading="lazy" decoding="async" className="site-row-thumb" />
            <span className="site-row-name display">{s.name}</span>
            <span className="site-row-note">{s.note}</span>
            <span className="site-row-domain">
              <span className="truncate">{s.domain}</span>
              <Arrow className="h-4 w-4 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45" />
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
