import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { hill } from "@/lib/contours"

export const alt = "Arkel Lahi — Second Lieutenant, full-stack developer, Microsoft Certified Azure AI"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const extraBold = await readFile(join(process.cwd(), "assets/Archivo-ExtraBold.woff"))
const medium = await readFile(join(process.cwd(), "assets/Archivo-Medium.woff"))

export default async function Image() {
  const rings = hill({ seed: 41, cx: 900, cy: 230, levels: 16, baseRadius: 12, step: 24, wobble: 28, stretchX: 1.35 })
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#dce3d6", position: "relative" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          {rings.map((r, i) => (
            <path key={i} d={r.d} fill="none" stroke="#8fa58a" strokeWidth={r.index ? 3 : 1.4} />
          ))}
          <path d="M900,196 L913,224 L887,224 Z" fill="#ff5a1f" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "64px 72px", width: "100%" }}>
          <div style={{ fontFamily: "Archivo", fontWeight: 800, fontSize: 132, color: "#13201a", letterSpacing: -4, lineHeight: 0.9 }}>
            Arkel Lahi
          </div>
          <div style={{ fontFamily: "Archivo", fontWeight: 500, fontSize: 34, color: "#13201a", marginTop: 26, maxWidth: 900, lineHeight: 1.25 }}>
            Second Lieutenant, cyber, networks and AI intelligence. Full-stack developer, Microsoft Certified in Azure AI.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: extraBold, style: "normal", weight: 800 },
        { name: "Archivo", data: medium, style: "normal", weight: 500 },
      ],
    },
  )
}
