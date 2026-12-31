import type { Certification } from "@/content/site"
import { Arrow } from "@/components/project-card"

export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="seal-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#58e6ff" />
          <stop offset="1" stopColor="#8b6cff" />
        </linearGradient>
      </defs>
      <path
        d="M24 3l5.2 3.8 6.4-.4 2.2 6 5.3 3.6-1.8 6.2 1.8 6.2-5.3 3.6-2.2 6-6.4-.4L24 45l-5.2-3.8-6.4.4-2.2-6-5.3-3.6 1.8-6.2-1.8-6.2 5.3-3.6 2.2-6 6.4.4z"
        stroke="url(#seal-g)"
        strokeWidth="1.6"
        fill="rgb(76 141 255 / 0.12)"
      />
      <path d="M16.5 24.5l5 5 10-11" stroke="#eef1fb" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// A certificate as a physical card: tilts under the pointer, with a holographic sheen.
const labels = {
  en: { verify: "Verify", earned: "Earned", until: "Valid until", id: "Credential ID", cta: "Verify on Microsoft Learn" },
  sq: { verify: "Verifiko", earned: "Fituar", until: "E vlefshme deri", id: "ID e certifikatës", cta: "Verifikoje në Microsoft Learn" },
}

export function HoloCard({ cert, showSkills = false, locale = "en" }: { cert: Certification; showSkills?: boolean; locale?: "en" | "sq" }) {
  const t = labels[locale]
  const date = (s?: string) =>
    s && locale === "sq" ? new Date(`${s} UTC`).toLocaleDateString("sq-AL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : s
  return (
    <a
      href={cert.verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-tilt="7"
      data-cursor={t.verify}
      data-play
      className="holo group relative block rounded-[1.75rem] p-px [transform-style:preserve-3d]"
    >
      <span className="holo-border" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-[linear-gradient(160deg,#0f1838,#070c1c_60%)] p-6 md:p-9">
        <span className="holo-sheen" aria-hidden="true" />
        <span className="holo-glare" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-6">
          <Seal className="h-12 w-12 md:h-14 md:w-14 drop-shadow-[0_0_18px_rgb(88_230_255/0.6)]" />
          <span className="chip !border-[rgb(88_230_255/0.35)] !text-cyan">Exam {cert.exam}</span>
        </div>
        <p className="relative mt-5 text-[0.95rem] text-mist md:mt-8">Microsoft Certified</p>
        <h3 className="heading relative mt-1 text-[clamp(1.6rem,2.6vw,2.3rem)]">{cert.name}</h3>
        <dl className="relative mt-5 grid grid-cols-2 gap-x-4 gap-y-4 text-[0.88rem] max-md:[&_dd]:whitespace-nowrap md:mt-8 md:gap-x-6 md:text-[0.95rem]">
          <div>
            <dt className="text-[0.8rem] text-dim">{t.earned}</dt>
            <dd className="mt-0.5">{date(cert.issued)}</dd>
          </div>
          <div>
            <dt className="text-[0.8rem] text-dim">{t.until}</dt>
            <dd className="mt-0.5">{date(cert.expires)}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[0.8rem] text-dim">{t.id}</dt>
            <dd className="mt-0.5 font-mono text-[0.92rem] tracking-wider text-cyan">{cert.credentialId}</dd>
          </div>
        </dl>
        {showSkills && (
          <ul className="relative mt-7 flex flex-wrap gap-2">
            {cert.skills.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        )}
        <span className="relative mt-6 inline-flex md:mt-8 items-center gap-2 font-[620] text-ink">
          <span className="link-glow">{t.cta}</span>
          <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </div>
    </a>
  )
}
