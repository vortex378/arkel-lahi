import type { Certification } from "@/content/site"

function Seal() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" className="shrink-0">
      <circle cx="22" cy="22" r="20" fill="none" stroke="var(--color-contour)" strokeWidth="1.5" />
      <circle cx="22" cy="22" r="14" fill="none" stroke="var(--color-contour)" strokeWidth="1" />
      <path d="M15 22.5l4.5 4.5L29 17.5" fill="none" stroke="var(--color-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Large entries for the Microsoft certifications.
export function FeaturedCerts({ certs, showSkills = false }: { certs: Certification[]; showSkills?: boolean }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-[1.25rem] border border-contour/60 bg-contour/60 md:grid-cols-2">
      {certs.map((c) => (
        <li key={c.credentialId} className="flex flex-col gap-6 bg-paper p-7 md:p-9">
          <div className="flex items-start gap-4">
            <Seal />
            <div>
              <p className="legend">Microsoft Certified, exam {c.exam}</p>
              <h3 className="type-wide mt-1 text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight">{c.name}</h3>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[0.98rem]">
            <div>
              <dt className="type-label text-ink-soft">Earned</dt>
              <dd>{c.issued}</dd>
            </div>
            <div>
              <dt className="type-label text-ink-soft">Valid until</dt>
              <dd>{c.expires}</dd>
            </div>
            <div className="col-span-2">
              <dt className="type-label text-ink-soft">Credential ID</dt>
              <dd className="tabular-nums tracking-wide">{c.credentialId}</dd>
            </div>
          </dl>
          {showSkills && (
            <ul className="flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <li key={s} className="rounded-full border border-contour px-3 py-1 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          )}
          <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-line mt-auto self-start">
            Verify on Microsoft Learn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

// Compact rows for the remaining certificates.
export function CertRows({ certs }: { certs: Certification[] }) {
  return (
    <ul>
      {certs.map((c) => (
        <li key={c.verifyUrl} className="rule grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
          <div>
            <p className="type-wide text-xl">{c.name}</p>
            <p className="mt-1 text-[0.95rem] text-ink-soft">
              {c.issuer}, {c.issued}
              {c.credentialId ? <span className="tabular-nums">, ID {c.credentialId}</span> : null}
            </p>
          </div>
          <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="link-map justify-self-start font-[620]">
            Verify on {c.issuer}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
