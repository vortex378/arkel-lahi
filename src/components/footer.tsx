import Link from "next/link"
import { nav, person, whatsappLink } from "@/content/site"
import { Monogram } from "@/components/header"
import { CopyEmail } from "@/components/copy-email"
import { FooterCta } from "@/components/footer-cta"

export function Footer() {
  return (
    <footer className="relative isolate mt-auto overflow-hidden border-t border-[rgb(140_165_255/0.12)]">
      {/* Light rising from the floor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38rem]">
        <div className="absolute bottom-[-18rem] left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(76_141_255/0.55),rgb(139_108_255/0.25)_55%,transparent)]" />
      </div>

      <div className="shell pb-10">
        <FooterCta>
          <div className="pb-24 pt-24 md:pt-32" data-play>
            <p className="kicker">Have a role or a project in mind?</p>
            <h2 data-split className="display lit mt-6 max-w-[14ch] text-[clamp(3rem,8.5vw,7.5rem)]">
              Let&apos;s build something great.
            </h2>
            <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/contact" data-magnetic="0.3" className="btn-primary text-lg">
                Start a conversation
              </Link>
              <a href={whatsappLink("Hi Arkel, I found your website.")} target="_blank" rel="noopener noreferrer" data-magnetic="0.2" className="btn-ghost text-lg">
                WhatsApp
              </a>
              <CopyEmail email={person.email} />
            </div>
          </div>
          <div aria-hidden="true" className="border-t border-[rgb(140_165_255/0.12)]" />
        </FooterCta>

        <div className="grid gap-12 pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${person.name}, home`}>
              <Monogram size={44} />
              <span className="text-lg font-[700] [font-stretch:110%]">{person.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-mist">
              Albanian software engineer and game developer in {person.location}. Microsoft Certified in Azure AI. Open to remote roles.
            </p>
            <p className="mt-6 inline-flex items-center gap-2.5 text-sm text-mist">
              <span className="live-dot h-2 w-2" />
              Available for new work
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-sm font-[600] text-dim">Pages</p>
            <ul className="mt-4 space-y-2.5">
              {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-glow text-mist">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-sm font-[600] text-dim">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a className="link-glow text-mist" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="link-glow text-mist" href={person.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a className="link-glow text-mist" href={person.instagramStudio} target="_blank" rel="noopener noreferrer">
                  BlueGrid on Instagram
                </a>
              </li>
              <li>
                <a className="link-glow text-mist" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {person.name}</p>
          <p>{person.location}</p>
        </div>
      </div>

      {/* The name, signed across the whole width at the very bottom */}
      <p aria-hidden="true" data-mark className="footer-mark display">
        Arkel Lahi
      </p>
    </footer>
  )
}
