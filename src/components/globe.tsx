"use client"

import { useEffect, useRef, useState } from "react"
import { hasFastGPU, whenIdle } from "@/lib/gpu"

type State = "loading" | "ready" | "still"

/**
 * Dotted globe with live arcs from Tirana. A still frame of the real globe shows straight away;
 * the interactive three.js version loads only after the page has loaded and gone quiet, and only
 * on devices with a real graphics chip. Everywhere else the still frame stays.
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

    const cancel = whenIdle(() => {
      if (disposed) return
      setState("still")
      if (!hasFastGPU()) return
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
        })
        .catch(() => {})
    })

    return () => {
      disposed = true
      cancel()
      handle?.dispose()
    }
  }, [])

  return (
    <div ref={wrap} data-globe={state} aria-hidden="true" className={`touch-pan-y select-none ${className}`}>
      <div className="pointer-events-none absolute inset-[11%] rounded-full bg-[radial-gradient(closest-side,rgb(76_141_255/0.34),rgb(76_141_255/0.16)_45%,rgb(139_108_255/0.07)_72%,transparent)]" />
      {/* Still frame of the real globe. It is fetched once the page has painted (so it never competes with the
          headline), fades in over the glow, and gives way to the live globe where that loads. */}
      {state !== "loading" && <GlobeStill hidden={state === "ready"} />}
      <noscript>
        <GlobeStill hidden={false} />
      </noscript>
      <canvas
        ref={canvasRef}
        className={`relative block h-full w-full transition-opacity duration-[1800ms] ease-out ${state === "ready" ? "opacity-100" : "opacity-0"}`}
      />
      <div ref={labelRef} data-side="right" className="group pointer-events-none absolute left-0 top-0 opacity-0 will-change-transform">
        <span className="absolute bottom-1.5 left-0 h-9 w-px bg-[linear-gradient(to_top,rgb(88_230_255/0.95),rgb(88_230_255/0))]" />
        <span
          data-pill
          className="absolute bottom-[2.85rem] left-0 -translate-x-4 whitespace-nowrap group-data-[side=left]:translate-x-[calc(-100%_+_1rem)] rounded-full border border-[rgb(88_230_255/0.4)] bg-[rgb(4_8_20/0.88)] px-3 py-1.5 text-[0.8rem] font-[600] text-ink shadow-[0_0_28px_-6px_rgb(88_230_255/0.8)]"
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

function GlobeStill({ hidden }: { hidden: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/media/globe-738.webp"
      srcSet="/media/globe-360.webp 360w, /media/globe-480.webp 480w, /media/globe-738.webp 738w"
      sizes="(max-width: 519px) 120vw, (max-width: 1023px) 90vw, 45vw"
      alt=""
      width={738}
      height={738}
      decoding="async"
      className={`globe-still pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-[1800ms] ease-out ${hidden ? "opacity-0" : ""}`}
    />
  )
}
