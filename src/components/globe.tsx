"use client"

import { useEffect, useRef, useState } from "react"

type State = "loading" | "ready" | "fallback"

/**
 * Interactive dotted globe with live arcs from Tirana. three.js loads only
 * after hydration, so it never competes with the headline for first paint.
 */
export function Globe({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<State>("loading")
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    const el = wrap.current
    const canvas = canvasRef.current
    if (!el || !canvas) return
    let disposed = false
    let handle: { dispose(): void } | null = null

    import("./globe-scene")
      .then(({ mountGlobe }) => {
        if (disposed) return
        handle = mountGlobe({
          el,
          canvas,
          label: labelRef.current,
          onReady: () => setState("ready"),
          onInteract: () => setTouched(true),
        })
        if (!handle) setState("fallback")
      })
      .catch(() => {
        if (!disposed) setState("fallback")
      })

    return () => {
      disposed = true
      handle?.dispose()
    }
  }, [])

  return (
    <div ref={wrap} data-globe={state} aria-hidden="true" className={`touch-pan-y select-none ${className}`}>
      <div className="pointer-events-none absolute inset-[17%] rounded-full bg-[radial-gradient(closest-side,rgb(76_141_255/0.42),rgb(139_108_255/0.14)_62%,transparent)] blur-3xl" />
      {state === "fallback" && (
        <div className="pointer-events-none absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_36%_30%,#16307a,#060c1f_62%)] shadow-[0_0_90px_-10px_rgb(76_141_255/0.6),inset_0_0_40px_rgb(88_230_255/0.25)]" />
      )}
      <canvas
        ref={canvasRef}
        className={`relative block h-full w-full transition-opacity duration-[1800ms] ease-out ${state === "ready" ? "opacity-100" : "opacity-0"}`}
      />
      <div ref={labelRef} data-side="right" className="group pointer-events-none absolute left-0 top-0 opacity-0 will-change-transform">
        <span className="absolute bottom-1.5 left-0 h-9 w-px bg-[linear-gradient(to_top,rgb(88_230_255/0.95),rgb(88_230_255/0))]" />
        <span
          data-pill
          className="absolute bottom-[2.85rem] left-0 -translate-x-4 whitespace-nowrap group-data-[side=left]:translate-x-[calc(-100%_+_1rem)] rounded-full border border-[rgb(88_230_255/0.4)] bg-[rgb(3_5_12/0.72)] px-3 py-1.5 text-[0.8rem] font-[600] text-ink shadow-[0_0_28px_-6px_rgb(88_230_255/0.8)] backdrop-blur-md"
        >
          Tirana, Albania
        </span>
      </div>
      <p
        className={`pointer-events-none absolute inset-x-0 bottom-[7%] hidden text-center text-[0.8rem] text-dim transition-opacity duration-700 pointer-fine:block ${
          state === "ready" && !touched ? "opacity-100" : "opacity-0"
        }`}
      >
        Drag to spin
      </p>
    </div>
  )
}
