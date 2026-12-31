import Link from "next/link"
import { person, whatsappLink } from "@/content/site"
import { ui } from "@/i18n/ui"
import type { Locale } from "@/lib/i18n"
import { Monogram } from "@/components/header"
import { CopyEmail } from "@/components/copy-email"
import { FooterCta } from "@/components/footer-cta"

export function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = ui[locale]
  const f = t.footer
  const homeHref = locale === "sq" ? "/sq" : "/"
  return (
    <footer className="relative isolate mt-auto overflow-hidden border-t border-[rgb(140_165_255/0.12)]">
      {/* Light rising from the floor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38rem]">
        <div className="absolute bottom-[-18rem] left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(76_141_255/0.55),rgb(139_108_255/0.25)_55%,transparent)]" />
      </div>

      <div className="shell pb-10">
        <FooterCta contactHref={t.contactHref}>
          <div className="pb-16 pt-16 md:pb-24 md:pt-32" data-play>
            <p className="kicker">{f.kicker}</p>
            <h2 data-split className="display lit mt-6 max-w-[14ch] text-[clamp(3rem,8.5vw,7.5rem)]">
              {f.title}
            </h2>
            <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
              <Link href={t.contactHref} data-magnetic="0.3" className="btn-primary text-lg">
                {f.cta}
              </Link>
              <a href={whatsappLink(f.whatsappText)} target="_blank" rel="noopener noreferrer" data-magnetic="0.2" className="btn-ghost text-lg">
                {f.whatsapp}
              </a>
              <CopyEmail email={person.email} label={f.copyEmail} copiedLabel={f.copiedEmail} />
            </div>
          </div>
          <div aria-hidden="true" className="border-t border-[rgb(140_165_255/0.12)]" />
        </FooterCta>

        <div className="grid grid-cols-[2fr_3fr] gap-x-6 gap-y-10 pt-12 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-sm:col-span-2">
            <Link href={homeHref} className="inline-flex items-center gap-3" aria-label={`${person.name}, ${t.home}`}>
              <Monogram size={44} />
              <span className="text-lg font-[700] [font-stretch:110%]">{person.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-mist">
              {f.blurb}
            </p>
            <p className="mt-6 inline-flex items-center gap-2.5 text-sm text-mist">
              <span className="live-dot h-2 w-2" />
              {f.available}
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-sm font-[600] text-dim">{f.pages}</p>
            <ul className="mt-4 space-y-2.5">
              {[{ href: homeHref, label: t.home }, ...t.nav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-glow text-mist">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={f.specializations}>
            <p className="text-sm font-[600] text-dim">{f.specializations}</p>
            <ul className="mt-4 space-y-2.5">
              {f.specializationLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-glow text-mist">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-sm:col-span-2">
            <p className="text-sm font-[600] text-dim">{f.elsewhere}</p>
            <ul className="mt-4 space-y-2.5 max-sm:grid max-sm:grid-cols-[2fr_3fr] max-sm:gap-x-6 max-sm:gap-y-2.5 max-sm:space-y-0">
              <li>
                <a className="link-glow text-mist" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li className="max-sm:order-1">
                <a className="link-glow text-mist" href={person.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a className="link-glow text-mist" href={person.instagramStudio} target="_blank" rel="noopener noreferrer">
                  {f.studioInstagram}
                </a>
              </li>
              <li className="max-sm:order-2">
                <a className="link-glow text-mist" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-3 text-sm text-dim sm:mt-16">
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
