import type { ReactNode } from "react"
import { glowBox } from "@/lib/glow"
import { Breadcrumbs } from "@/components/breadcrumbs"
import type { Crumb } from "@/lib/seo"
import type { Locale } from "@/lib/i18n"

type Props = {
  kicker: string
  // A giant outlined word behind the hero that drifts as you scroll; defaults to the kicker.
  word?: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
  tone?: "azure" | "violet" | "ember" | "cyan"
  crumbs?: Crumb[]
  locale?: Locale
}

const tones: Record<string, [[string, number], [string, number]]> = {
  azure: [["76 141 255", 0.45], ["139 108 255", 0.3]],
  violet: [["139 108 255", 0.45], ["76 141 255", 0.28]],
  ember: [["255 122 69", 0.35], ["139 108 255", 0.3]],
  cyan: [["88 230 255", 0.38], ["76 141 255", 0.3]],
}

// Inner-page header: drifting light, a fine grid revealed under the glow, a title that rises in on the first frame.
export function PageHero({ kicker, word, title, lead, children, tone = "azure", crumbs, locale = "en" }: Props) {
  const [a, b] = tones[tone]
  return (
    <section className="relative isolate overflow-clip" data-play>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift" style={glowBox(a[0], a[1], "76rem", { right: "calc(-10% - 15rem)", top: "calc(-30% - 15rem)" })} />
        <div className="animate-drift [animation-delay:-8s]" style={glowBox(b[0], b[1] * 0.6, "64rem", { left: "calc(-15% - 15rem)", top: "calc(10% - 15rem)" })} />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(140_165_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(140_165_255/0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_20%,#000_20%,transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />
      </div>
      <p aria-hidden="true" data-x-scrub="-22" className="page-word display pointer-events-none absolute -bottom-[0.12em] left-0 -z-10 hidden whitespace-nowrap md:block">
        {word ?? kicker}
      </p>
      <div data-hero-out="-14" className="shell pb-16 pt-32 md:pb-24 md:pt-40">
        {crumbs && <Breadcrumbs crumbs={crumbs} locale={locale} className="hero-rise mb-8 md:mb-12" />}
        <p className="kicker hero-rise">
          {kicker}
        </p>
        <h1 className="display hero-rise mt-6 [--d:0.07s] max-w-[16ch] text-[clamp(3rem,8vw,7rem)]">
          {title}
        </h1>
        {lead && (
          <div className="hero-rise mt-8 max-w-2xl [--d:0.14s] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-mist">
            {lead}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
