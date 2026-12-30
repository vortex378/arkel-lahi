// One shared reading of how fast the page is scrolling, in px per second.
// It only measures while the page is actually moving: a scroll event wakes it,
// and it goes back to sleep once the speed has settled, so an idle page costs nothing.
let speed = 0
let lastY = 0
let lastT = 0
let listeners = 0
let raf = 0
let lastScroll = 0

function tick(t: number) {
  const y = window.scrollY
  const dt = lastT ? Math.min(0.1, (t - lastT) / 1000) : 1 / 60
  const instant = dt > 0 ? (y - lastY) / dt : 0
  speed += (instant - speed) * 0.12
  if (Math.abs(speed) < 0.5) speed = 0
  lastY = y
  lastT = t
  const settled = speed === 0 && t - lastScroll > 400
  raf = listeners > 0 && !settled ? requestAnimationFrame(tick) : 0
}

function wake() {
  lastScroll = performance.now()
  if (!raf && listeners > 0) {
    lastY = window.scrollY
    lastT = 0
    raf = requestAnimationFrame(tick)
  }
}

export function scrollSpeed() {
  return speed
}

/** Start listening; call the returned function to stop. */
export function listenScrollSpeed() {
  listeners++
  if (listeners === 1) window.addEventListener("scroll", wake, { passive: true })
  return () => {
    listeners = Math.max(0, listeners - 1)
    if (listeners === 0) {
      window.removeEventListener("scroll", wake)
      cancelAnimationFrame(raf)
      raf = 0
      speed = 0
    }
  }
}
