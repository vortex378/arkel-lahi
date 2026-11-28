"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { nav, person } from "@/content/site"

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
}

function Marker() {
  return (
    <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
      <path d="M5,0 L10,9 L0,9 Z" fill="var(--color-signal)" />
    </svg>
  )
}

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const night = pathname === "/service"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const tone = night && !open ? "text-paper" : "text-ink"
  const bar = scrolled && !open ? (night ? "bg-ink/85 backdrop-blur-md" : "bg-paper/85 backdrop-blur-md") : "bg-transparent"

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bar} ${tone}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-signal focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="type-wide text-lg tracking-tight no-underline" aria-label={`${person.name}, home`}>
          {person.name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.slice(1).map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.95rem] font-[560] no-underline transition-opacity hover:opacity-70"
                  >
                    {active && <Marker />}
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact#hire" className="btn-signal hidden !py-2.5 !px-5 text-[0.95rem] sm:inline-flex">
            Hire me
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-current lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open ? (
                <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-18 z-40 overflow-y-auto bg-paper text-ink lg:hidden" data-lenis-prevent>
          <nav aria-label="Mobile" className="shell py-8">
            <ul className="flex flex-col">
              {nav.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href} className="rule">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="type-wide flex items-center justify-between py-5 text-3xl no-underline"
                    >
                      {item.label}
                      {active && <Marker />}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Link href="/contact#hire" onClick={() => setOpen(false)} className="btn-signal mt-8">
              Hire me
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
