"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"

// The big "Let's build" call to action repeats the form on /contact, so skip it there.
export function FooterCta({ children, contactHref }: { children: ReactNode; contactHref: string }) {
  const pathname = usePathname()
  if (pathname === contactHref) return null
  return <>{children}</>
}
