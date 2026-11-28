import Link from "next/link"
import { nav, person, whatsappLink } from "@/content/site"

export function Footer() {
  const year = 2026
  return (
    <footer className="on-night mt-auto border-t border-contour-night">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="type-display text-[clamp(2.2rem,5vw,3.6rem)]">Let&apos;s talk.</p>
          <p className="mt-4 max-w-sm text-paper/75">
            Hiring for a developer or cyber role, or need a website for your business? I answer within a day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-signal">
              Contact me
            </Link>
            <a href={whatsappLink("Hi Arkel, I found your website.")} className="btn-line" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="legend mb-4">Pages</p>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-map no-underline hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="legend mb-4">Elsewhere</p>
          <ul className="space-y-2">
            <li>
              <a className="link-map" href={`mailto:${person.email}`}>
                {person.email}
              </a>
            </li>
            <li>
              <a className="link-map" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="link-map" href={person.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a className="link-map" href={person.instagramStudio} target="_blank" rel="noopener noreferrer">
                BlueGrid on Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="shell rule flex flex-col gap-2 py-6 text-sm text-paper/60 sm:flex-row sm:justify-between">
        <p>
          © {year} {person.name}
        </p>
        <p>{person.location}</p>
      </div>
    </footer>
  )
}
