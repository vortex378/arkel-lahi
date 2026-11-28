import type { CSSProperties } from "react"

/**
 * Soft light without a blur filter. A radial gradient with an eased falloff looks
 * the same as a blurred disc but costs nothing to composite or animate.
 */
export function glow(rgb: string, alpha: number): string {
  const a = (k: number) => (alpha * k).toFixed(3)
  return `radial-gradient(closest-side, rgb(${rgb} / ${a(1)}), rgb(${rgb} / ${a(0.55)}) 42%, rgb(${rgb} / ${a(0.18)}) 72%, rgb(${rgb} / 0))`
}

/** Absolutely positioned glow box. Offsets are CSS lengths; size is the full diameter. */
export function glowBox(rgb: string, alpha: number, size: string, pos: CSSProperties): CSSProperties {
  return { position: "absolute", width: size, height: size, borderRadius: "9999px", background: glow(rgb, alpha), ...pos }
}
