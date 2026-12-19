// The first-visit intro (see Intro in layout) covers the page for about a second.
// Anything that animates on load waits this long so it plays after the curtain lifts.
export const INTRO_MS = 1150

export function introDelay(): number {
  if (typeof window === "undefined") return 0
  const end = (window as Window & { __introEnd?: number }).__introEnd ?? 0
  return Math.max(0, (end - performance.now()) / 1000)
}
