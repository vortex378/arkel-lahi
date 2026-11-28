export function Marquee({ items }: { items: readonly string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 whitespace-nowrap">
          <span className="text-[clamp(1.4rem,2.6vw,2.2rem)] font-[680] text-[rgb(238_241_251/0.85)] [font-stretch:118%]">{item}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_14px_3px_rgb(88_230_255/0.7)]" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div data-play className="group relative overflow-hidden border-y border-[rgb(140_165_255/0.1)] py-8 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <p className="sr-only">Technologies I work with: {items.join(", ")}</p>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
