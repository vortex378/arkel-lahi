// A small server-side highlighter for the journal: comments, strings, numbers and keywords.
// It runs at build time and ships no JavaScript. Enough for short excerpts; not a full parser.

const keywords: Record<string, string[]> = {
  ts: ["export", "function", "const", "let", "return", "if", "else", "await", "async", "import", "from", "new", "type", "interface", "true", "false", "null", "undefined", "typeof", "in", "it", "expect"],
  go: ["func", "return", "if", "else", "switch", "case", "default", "var", "const", "type", "package", "import", "for", "range", "nil", "err", "continue", "defer", "true", "false"],
  sql: ["SELECT", "FROM", "WHERE", "UPDATE", "SET", "INSERT", "INTO", "VALUES", "AND", "OR", "FOR", "ON", "CONFLICT", "DO", "NOTHING", "EXISTS", "UNION", "ORDER", "BY", "LIMIT", "IS", "NULL"],
  css: ["from", "to"],
  bash: ["cd", "export", "npm", "pnpm", "go", "docker"],
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export function highlight(code: string, lang: string): string {
  const kw = keywords[lang] ?? []
  const comment = lang === "sql" ? "--[^\\n]*" : lang === "bash" ? "#[^\\n]*" : "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/"
  const token = new RegExp(
    [
      `(${comment})`, // 1 comment
      "(\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`)", // 2 string
      "(\\b\\d[\\d_.]*\\b)", // 3 number
      kw.length ? `(\\b(?:${kw.join("|")})\\b)` : "(?!)", // 4 keyword
      lang === "css" ? "(@[a-z-]+|[a-z-]+(?=\\s*:))" : "(\\b[A-Za-z_]\\w*(?=\\())", // 5 function or property
    ].join("|"),
    "g",
  )
  let out = ""
  let last = 0
  for (const m of code.matchAll(token)) {
    out += escape(code.slice(last, m.index))
    const cls = m[1] ? "tok-c" : m[2] ? "tok-s" : m[3] ? "tok-n" : m[4] ? "tok-k" : "tok-f"
    out += `<span class="${cls}">${escape(m[0])}</span>`
    last = m.index + m[0].length
  }
  return out + escape(code.slice(last))
}
