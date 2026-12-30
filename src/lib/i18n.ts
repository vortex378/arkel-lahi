// English is the primary language and lives at the root. Albanian lives under /sq.
// Pages that exist in both languages are listed here; everything else is English-only.
export type Locale = "en" | "sq"

export const locales: Locale[] = ["en", "sq"]

// [English path, Albanian path]
export const pairs: ReadonlyArray<readonly [string, string]> = [
  ["/", "/sq"],
  ["/about", "/sq/rreth-meje"],
  ["/work", "/sq/projektet"],
  ["/contact", "/sq/kontakt"],
  ["/credentials", "/sq/certifikimet"],
  ["/hire", "/sq/punesim"],
  ["/dotnet-azure-developer", "/sq/programues-dotnet-azure"],
  ["/full-stack-developer", "/sq/programues-full-stack"],
  ["/ai-development", "/sq/inteligjence-artificiale"],
  ["/web-development", "/sq/zhvillim-web"],
  ["/engineering", "/sq/artikuj"],
]

const toSq = new Map(pairs.map(([en, sq]) => [en, sq]))
const toEn = new Map(pairs.map(([en, sq]) => [sq, en]))

export function localeOf(path: string): Locale {
  return path === "/sq" || path.startsWith("/sq/") ? "sq" : "en"
}

/** The same page in the other language, if it exists. */
export function counterpart(path: string): string | null {
  const clean = path.length > 1 ? path.replace(/\/$/, "") : path
  return localeOf(clean) === "sq" ? (toEn.get(clean) ?? null) : (toSq.get(clean) ?? null)
}

/** Where the language switch should go: the matching page, or the other language's home. */
export function switchTarget(path: string): string {
  return counterpart(path) ?? (localeOf(path) === "sq" ? "/" : "/sq")
}

/** hreflang alternates for a page: both languages plus x-default (English), or none if English-only. */
export function languageAlternates(path: string): Record<string, string> | undefined {
  const other = counterpart(path)
  if (!other) return undefined
  const en = localeOf(path) === "en" ? path : other
  const sq = localeOf(path) === "sq" ? path : other
  return { en, sq, "x-default": en }
}
