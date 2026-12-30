// GSAP loads on demand, once the page has painted and gone quiet, so the animation
// library never sits between a visitor and the first screen of content.
import type { gsap as Gsap } from "gsap"
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger"
import { whenIdle } from "@/lib/gpu"

export type Motion = { gsap: typeof Gsap; ScrollTrigger: typeof ST }

let loading: Promise<Motion> | null = null
let refreshId = 0

export function loadMotion(): Promise<Motion> {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger)
    s.ScrollTrigger.config({ ignoreMobileResize: true })
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger }
  })
  return loading
}

/**
 * Run scroll-driven setup after the page is idle. `setup` gets GSAP and returns its own cleanup.
 * Pins added late shift the content below them, so every late setup asks for one shared refresh.
 */
export function afterIdleMotion(setup: (m: Motion) => (() => void) | void): () => void {
  let dead = false
  let cleanup: (() => void) | void
  const cancel = whenIdle(() => {
    loadMotion().then((m) => {
      if (dead) return
      cleanup = setup(m)
      cancelAnimationFrame(refreshId)
      refreshId = requestAnimationFrame(() => m.ScrollTrigger.refresh())
    })
  })
  return () => {
    dead = true
    cancel()
    cleanup?.()
  }
}
