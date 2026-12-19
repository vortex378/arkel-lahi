import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "Arkel Lahi — Albanian software engineer and game developer, Microsoft Certified in Azure AI"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const black = await readFile(join(process.cwd(), "assets/MonaSans-Black.woff"))
const medium = await readFile(join(process.cwd(), "assets/MonaSans-Medium.woff"))

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#03050c",
          backgroundImage:
            "radial-gradient(700px 480px at 85% 10%, rgba(76,141,255,0.55), transparent 60%), radial-gradient(600px 420px at 100% 80%, rgba(139,108,255,0.45), transparent 60%), radial-gradient(500px 300px at 10% 100%, rgba(88,230,255,0.18), transparent 60%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                background: "linear-gradient(135deg,#58e6ff,#4c8dff 45%,#8b6cff)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Mona",
                fontWeight: 900,
                fontSize: 26,
                color: "#03050c",
              }}
            >
              AL
            </div>
            <div style={{ fontFamily: "Mona", fontWeight: 500, fontSize: 30, color: "#a3acca" }}>arkellahi.com</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Mona", fontWeight: 900, fontSize: 104, color: "#eef1fb", letterSpacing: -4, lineHeight: 0.95 }}>Arkel Lahi</div>
            <div style={{ fontFamily: "Mona", fontWeight: 500, fontSize: 38, color: "#eef1fb", marginTop: 22 }}>
              Albanian software engineer and game developer
            </div>
            <div style={{ fontFamily: "Mona", fontWeight: 500, fontSize: 28, color: "#58e6ff", marginTop: 12 }}>
              Microsoft Certified in Azure AI (AI-200, AI-103)
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mona", data: black, style: "normal", weight: 900 },
        { name: "Mona", data: medium, style: "normal", weight: 500 },
      ],
    },
  )
}
