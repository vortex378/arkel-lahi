import type { ReactNode } from "react"

type Props = {
  kicker: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
  tone?: "azure" | "violet" | "ember" | "cyan"
}

const tones = {
  azure: ["rgb(76 141 255 / 0.45)", "rgb(139 108 255 / 0.3)"],
  violet: ["rgb(139 108 255 / 0.45)", "rgb(76 141 255 / 0.28)"],
  ember: ["rgb(255 122 69 / 0.35)", "rgb(139 108 255 / 0.3)"],
  cyan: ["rgb(88 230 255 / 0.38)", "rgb(76 141 255 / 0.3)"],
}

// Inner-page header: drifting light, a fine grid revealed under the glow, a split-reveal title.
export function PageHero({ kicker, title, lead, children, tone = "azure" }: Props) {
  const [a, b] = tones[tone]
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[10%] -top-[30%] h-[46rem] w-[46rem] rounded-full blur-[120px] animate-drift" style={{ background: a }} />
        <div className="absolute -left-[15%] top-[10%] h-[34rem] w-[34rem] rounded-full blur-[120px] animate-drift [animation-delay:-8s]" style={{ background: b, opacity: 0.6 }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(140_165_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(140_165_255/0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_20%,#000_20%,transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />
      </div>
      <div className="shell pb-16 pt-40 md:pb-24 md:pt-52">
        <p data-reveal className="kicker">
          {kicker}
        </p>
        <h1 data-split="now" className="display mt-6 max-w-[16ch] text-[clamp(3rem,8vw,7rem)]">
          {title}
        </h1>
        {lead && (
          <div data-reveal className="mt-8 max-w-2xl text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-mist">
            {lead}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
