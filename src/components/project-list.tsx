import Link from "next/link"
import type { Project } from "@/content/site"

// Projects as an index of wide names; the whole row is the link.
export function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul>
      {items.map((p) => (
        <li key={p.slug} className="rule">
          <Link
            href={`/work/${p.slug}`}
            className="group grid gap-2 py-7 no-underline md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] md:items-baseline md:gap-10"
          >
            <span className="type-display text-[clamp(2.2rem,5.5vw,4.4rem)] transition-[font-stretch] duration-500 ease-[var(--ease-map)] group-hover:[font-stretch:100%]">
              {p.name}
            </span>
            <span className="text-ink-soft">
              <span className="block font-[620] text-ink">{p.kind}</span>
              {p.stack.slice(0, 4).join(", ")}
            </span>
            <span className="flex items-center gap-2 font-[620] text-ink md:justify-self-end">
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                <path d="M6,0 L12,11 L0,11 Z" transform="rotate(90 6 6)" fill="var(--color-signal)" />
              </svg>
              Case study
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
