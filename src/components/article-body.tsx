import type { ReactNode } from "react"
import type { Block } from "@/content/articles"
import { highlight } from "@/lib/highlight"

// `code` and [links](https://…) inside paragraphs.
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  const re = /`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]*)\)/g
  let last = 0
  for (const m of text.matchAll(re)) {
    parts.push(text.slice(last, m.index))
    if (m[1]) parts.push(<code key={m.index} className="inline-code">{m[1]}</code>)
    else parts.push(<a key={m.index} href={m[3]} className="link-glow text-ink">{m[2]}</a>)
    last = m.index + m[0].length
  }
  parts.push(text.slice(last))
  return parts
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="article">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}>{inline(b.text)}</p>
          case "h2":
            return <h2 key={i}>{b.text}</h2>
          case "note":
            return (
              <p key={i} className="article-note">
                {inline(b.text)}
              </p>
            )
          case "list":
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>{inline(it)}</li>
                ))}
              </ul>
            )
          case "code":
            return (
              <figure key={i}>
                <pre tabIndex={0} aria-label={`Code (${b.lang})`}>
                  <code dangerouslySetInnerHTML={{ __html: highlight(b.code, b.lang) }} />
                </pre>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            )
          case "table":
            return (
              <figure key={i} className="article-table">
                <div tabIndex={0} role="region" aria-label={b.caption ?? b.head[0]} className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        {b.head.map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r) => (
                        <tr key={r.join("|")}>
                          {r.map((c, j) =>
                            j === 0 ? (
                              <th key={j} scope="row">
                                {c}
                              </th>
                            ) : (
                              <td key={j}>{c}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            )
        }
      })}
    </div>
  )
}
