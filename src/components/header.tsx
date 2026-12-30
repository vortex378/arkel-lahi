"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { person } from "@/content/site"
import { ui } from "@/i18n/ui"
import { switchTarget, type Locale } from "@/lib/i18n"
import { glowBox } from "@/lib/glow"

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Monogram({ size = 36 }: { size?: number }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center rounded-[30%] bg-[linear-gradient(135deg,#58e6ff,#4c8dff_45%,#8b6cff)] font-[820] text-void shadow-[0_0_24px_-4px_rgb(76_141_255/0.9)] [font-stretch:115%]"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      aria-hidden="true"
    >
      AL
    </span>
  )
}

export function Header({ locale = "en" }: { locale?: Locale }) {
  const pathname = usePathname()
  const t = ui[locale]
  const homeHref = locale === "sq" ? "/sq" : "/"
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 })

  // Hide on the way down, return on the way up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      if (y > 240 && y > last + 4) setHidden(true)
      else if (y < last - 4 || y <= 240) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    // Only touch the root style when the menu state actually changes it: a write restyles the whole page.
    const want = open ? "hidden" : ""
    if (document.documentElement.style.overflow !== want) document.documentElement.style.overflow = want
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const moveTo = useCallback((el: HTMLElement | null) => {
    const list = listRef.current
    if (!el || !list) return setPill((p) => ({ ...p, opacity: 0 }))
    const a = el.getBoundingClientRect()
    const b = list.getBoundingClientRect()
    setPill({ left: a.left - b.left, width: a.width, opacity: 1 })
  }, [])

  const toActive = useCallback(() => {
    moveTo(listRef.current?.querySelector<HTMLElement>("[aria-current=page]") ?? null)
  }, [moveTo])

  useEffect(() => {
    const id = requestAnimationFrame(toActive)
    window.addEventListener("resize", toActive)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener("resize", toActive)
    }
  }, [pathname, toActive])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out-expo)] ${hidden && !open ? "-translate-y-[120%]" : ""}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-void"
      >
        {t.skip}
      </a>
      <div className="shell pt-4">
        <div
          className={`flex h-16 items-center justify-between gap-4 rounded-full pl-3 pr-2 transition-[background-color,border-color,box-shadow] duration-500 ${
            scrolled || open
              ? "border border-[rgb(140_165_255/0.16)] bg-[rgb(6_10_23/0.62)] shadow-[0_10px_40px_-12px_rgb(0_0_0/0.7),inset_0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-md backdrop-saturate-150"
              : "border border-transparent"
          }`}
        >
          <Link href={homeHref} onClick={() => setOpen(false)} className="group flex items-center gap-3" aria-label={`${person.name}, ${t.home}`}>
            <Monogram />
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-[0.98rem] font-[700] [font-stretch:110%]">{person.name}</span>
              <span className="text-[0.78rem] text-mist">{t.tagline}</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul ref={listRef} className="relative flex items-center" onMouseLeave={toActive}>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 rounded-full border border-[rgb(140_165_255/0.18)] bg-[rgb(76_141_255/0.12)] shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_0_30px_-8px_rgb(88_230_255/0.6)] transition-all duration-500 ease-[var(--ease-out-expo)]"
                style={{ left: pill.left, width: pill.width, opacity: pill.opacity }}
              />
              {t.nav.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={(e) => moveTo(e.currentTarget)}
                      onFocus={(e) => moveTo(e.currentTarget)}
                      className={`relative block rounded-full px-4 py-2 text-[0.95rem] font-[560] transition-colors duration-300 ${active ? "text-white" : "text-mist hover:text-white"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Language switch: a full page load into the other language's layout */}
            <a
              href={switchTarget(pathname)}
              hrefLang={t.switchTo.lang}
              lang={t.switchTo.lang}
              aria-label={t.switchTo.name}
              className="flex h-12 min-w-12 items-center justify-center rounded-full border border-[rgb(140_165_255/0.22)] bg-[rgb(255_255_255/0.04)] px-3 text-[0.88rem] font-[650] text-mist transition-colors hover:text-white"
            >
              {t.switchTo.label}
            </a>
            <Link href={t.hire.href} data-magnetic="0.25" className="btn-primary hidden !px-5 !py-2.5 text-[0.95rem] sm:inline-flex">
              {t.hire.label}
            </Link>
            <button
              type="button"
              className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[rgb(140_165_255/0.22)] bg-[rgb(255_255_255/0.04)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.menuClose : t.menuOpen}
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        inert={!open}
        className={`fixed inset-0 -z-10 overflow-y-auto bg-[rgb(3_5_12/0.97)] transition-[opacity,visibility] duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div aria-hidden="true" className="pointer-events-none" style={glowBox("76 141 255", 0.25, "36rem", { right: "-14rem", top: "-2rem" })} />
        <nav aria-label="Mobile" className="shell relative pb-12 pt-32">
          <ul>
            {[{ href: homeHref, label: t.home }, ...t.nav].map((item, i) => {
              const active = item.href === homeHref ? pathname === homeHref : isActive(pathname, item.href)
              return (
                <li
                  key={item.href}
                  className={`hairline transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)] ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                  style={{ transitionDelay: open ? `${80 + i * 55}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    // The closed menu is invisible but still "in view", so only prefetch once it opens.
                    prefetch={open ? undefined : false}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-5 text-[2.1rem] font-[760] [font-stretch:115%] ${active ? "text-brand" : "text-ink"}`}
                  >
                    {item.label}
                    {active && <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_rgb(88_230_255)]" />}
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link href={t.hire.href} prefetch={open ? undefined : false} onClick={() => setOpen(false)} className="btn-primary mt-10">
            {t.hire.label}
          </Link>
        </nav>
      </div>
    </header>
  )
}
