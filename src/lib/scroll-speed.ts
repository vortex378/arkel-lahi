// One shared reading of how fast the page is scrolling, in px per second.
// It only runs while something is listening, so idle pages pay nothing.
let speed = 0
let lastY = 0
let lastT = 0
let listeners = 0
let raf = 0

function tick(t: number) {
  const y = window.scrollY
  const dt = lastT ? Math.min(0.1, (t - lastT) / 1000) : 1 / 60
  const instant = dt > 0 ? (y - lastY) / dt : 0
  speed += (instant - speed) * 0.12
  if (Math.abs(speed) < 0.5) speed = 0
  lastY = y
  lastT = t
  raf = listeners > 0 ? requestAnimationFrame(tick) : 0
}

export function scrollSpeed() {
  return speed
}

/** Start measuring; call the returned function to stop. */
export function listenScrollSpeed() {
  listeners++
  if (!raf) {
    lastY = window.scrollY
    lastT = 0
    raf = requestAnimationFrame(tick)
  }
  return () => {
    listeners = Math.max(0, listeners - 1)
  }
}
