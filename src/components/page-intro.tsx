import type { ReactNode } from "react"
import { hill } from "@/lib/contours"

type Props = {
  title: string
  lead: ReactNode
  legend?: string
  seed?: number
  night?: boolean
  children?: ReactNode
}

// Inner-page header: a quiet corner of terrain, a wide title and one lead line.
export function PageIntro({ title, lead, legend, seed = 7, night = false, children }: Props) {
  const rings = hill({ seed, cx: 560, cy: 120, levels: 12, baseRadius: 12, step: 22, wobble: 22, stretchX: 1.3 })
  return (
    <section className={`relative isolate overflow-hidden ${night ? "on-night" : ""}`}>
      <svg
        viewBox="0 0 700 420"
        preserveAspectRatio="xMaxYMin slice"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-[min(70vw,56rem)]"
        aria-hidden="true"
      >
        {rings.map((r, i) => (
          <path
            key={i}
            d={r.d}
            fill="none"
            stroke={night ? "var(--color-contour-night)" : "var(--color-contour)"}
            strokeWidth={r.index ? 2 : 1}
            strokeOpacity={r.index ? 0.9 : 0.6}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="shell pb-14 pt-36 md:pb-20 md:pt-44">
        {legend && (
          <p className="legend mb-5">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6,0 L12,11 L0,11 Z" fill="var(--color-signal)" />
            </svg>
            {legend}
          </p>
        )}
        <h1 className="type-display text-[length:var(--text-h1)]">{title}</h1>
        <div className="mt-6 max-w-2xl text-[clamp(1.15rem,1.8vw,1.45rem)] leading-snug opacity-90">{lead}</div>
        {children}
      </div>
    </section>
  )
}
