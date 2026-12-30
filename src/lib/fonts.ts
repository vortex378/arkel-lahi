import localFont from "next/font/local"

// Mona Sans, self-hosted and preloaded, with a size-matched fallback so the swap does not move text.
// Latin covers English and Albanian (ë, ç). The axes are narrowed to what the site uses (see src/fonts/README.md).
export const mona = localFont({
  src: "../fonts/mona-sans-latin-var-400-900.woff2",
  weight: "400 900",
  style: "normal",
  display: "swap",
  variable: "--font-mona",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  adjustFontFallback: "Arial",
})
