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
export function HoloCard({ cert, showSkills = false }: { cert: Certification; showSkills?: boolean }) {
  return (
    <a
      href={cert.verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-tilt="7"
      data-cursor="Verify"
      data-play
      className="holo group relative block rounded-[1.75rem] p-px [transform-style:preserve-3d]"
    >
      <span className="holo-border" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-[linear-gradient(160deg,#0f1838,#070c1c_60%)] p-7 md:p-9">
        <span className="holo-sheen" aria-hidden="true" />
        <span className="holo-glare" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-6">
          <Seal className="h-14 w-14 drop-shadow-[0_0_18px_rgb(88_230_255/0.6)]" />
          <span className="chip !border-[rgb(88_230_255/0.35)] !text-cyan">Exam {cert.exam}</span>
        </div>
        <p className="relative mt-8 text-[0.95rem] text-mist">Microsoft Certified</p>
        <h3 className="heading relative mt-1 text-[clamp(1.6rem,2.6vw,2.3rem)]">{cert.name}</h3>
        <dl className="relative mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-[0.95rem]">
          <div>
            <dt className="text-[0.8rem] text-dim">Earned</dt>
            <dd className="mt-0.5">{cert.issued}</dd>
          </div>
          <div>
            <dt className="text-[0.8rem] text-dim">Valid until</dt>
            <dd className="mt-0.5">{cert.expires}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[0.8rem] text-dim">Credential ID</dt>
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
        <span className="relative mt-8 inline-flex items-center gap-2 font-[620] text-ink">
          <span className="link-glow">Verify on Microsoft Learn</span>
          <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </div>
    </a>
  )
}
