// Is there a real graphics chip behind WebGL?
// Software renderers (SwiftShader, llvmpipe, Microsoft Basic Render) draw 3D on the CPU,
// which makes a continuous WebGL loop block the page. There we keep still images instead.
let cached: boolean | null = null

export function hasFastGPU(): boolean {
  if (cached !== null) return cached
  try {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (nav.connection?.saveData) return (cached = false)
    const canvas = document.createElement("canvas")
    const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null
    if (!gl) return (cached = false)
    const info = gl.getExtension("WEBGL_debug_renderer_info")
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER))
    gl.getExtension("WEBGL_lose_context")?.loseContext()
    cached = !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)
  } catch {
    cached = false
  }
  return cached
}

/** Run once the page has loaded and the main thread has a quiet moment. */
export function whenIdle(fn: () => void, timeout = 2500): () => void {
  let cancelled = false
  let idleId = 0
  const run = () => {
    if (cancelled) return
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(() => !cancelled && fn(), { timeout })
    else idleId = window.setTimeout(() => !cancelled && fn(), 600)
  }
  if (document.readyState === "complete") run()
  else window.addEventListener("load", run, { once: true })
  return () => {
    cancelled = true
    window.removeEventListener("load", run)
    const w = window as Window & { cancelIdleCallback?: (id: number) => void }
    w.cancelIdleCallback?.(idleId)
    clearTimeout(idleId)
  }
}
