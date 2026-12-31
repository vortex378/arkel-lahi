// Small live illustrations for the "What I build" tiles.

export function CodeVisual() {
  const k = "text-[#c4a8ff]"
  const f = "text-cyan"
  const s = "text-[#9ff5c8]"
  const c = "text-dim"
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[rgb(140_165_255/0.14)] bg-[rgb(3_5_12/0.7)] font-mono text-[0.72rem] leading-[1.75] sm:text-[0.8rem] shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] md:text-[0.86rem]">
      <div className="flex items-center gap-2 border-b border-[rgb(140_165_255/0.1)] px-4 py-2.5 text-[0.75rem] text-dim">
        <span className="h-2 w-2 rounded-full bg-[rgb(255_255_255/0.15)]" />
        <span className="h-2 w-2 rounded-full bg-[rgb(255_255_255/0.15)]" />
        <span className="h-2 w-2 rounded-full bg-[rgb(255_255_255/0.15)]" />
        <span className="ml-3">domain/reserve-unit.ts</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 max-sm:[mask-image:linear-gradient(90deg,#000_86%,transparent)] sm:px-5" aria-label="Example: a business rule written as a pure function">
        <code>
          <span className={c}>{"// Two agents, one unit: exactly one wins."}</span>
          {"\n"}
          <span className={k}>export function</span> <span className={f}>reserveUnit</span>(state, input, ctx) {"{"}
          {"\n  "}
          <span className={k}>const</span> unit = state.units[input.unitId]
          {"\n  "}
          <span className={k}>if</span> (unit.version !== input.seenVersion)
          {"\n    "}
          <span className={k}>return</span> <span className={f}>conflict</span>(<span className={s}>&quot;Unit changed&quot;</span>)
          {"\n  "}
          <span className={k}>if</span> (!ctx.<span className={f}>can</span>(<span className={s}>&quot;reserve&quot;</span>)) <span className={k}>return</span> <span className={f}>denied</span>()
          {"\n  "}
          <span className={k}>return</span> <span className={f}>ok</span>(<span className={f}>transition</span>(unit, <span className={s}>&quot;reserved&quot;</span>))
          {"\n"}
          {"}"}
          <span className="ml-1 inline-block h-4 w-[2px] translate-y-[3px] animate-pulse bg-cyan shadow-[0_0_8px_rgb(88_230_255)]" />
        </code>
      </pre>
    </div>
  )
}

export function ChatVisual() {
  return (
    <div className="space-y-3 text-[0.9rem]" aria-hidden="true">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[rgb(76_141_255/0.2)] px-4 py-2.5 text-ink ring-1 ring-[rgb(76_141_255/0.35)]">
        Do you deliver on Sundays?
      </div>
      <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border border-[rgb(140_165_255/0.16)] bg-[rgb(255_255_255/0.04)] px-4 py-2.5 text-mist">
        Yes, from 10:00 to 18:00 within Tirana.
        <span className="mt-2 flex items-center gap-1.5 text-[0.78rem] text-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_rgb(88_230_255)]" />
          Answered from delivery-policy.pdf
        </span>
      </div>
      <div className="flex w-fit items-center gap-1.5 rounded-full border border-[rgb(140_165_255/0.14)] px-3.5 py-2.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  )
}

export function ShieldVisual() {
  const checks = ["Hashed sessions", "Rate limiting", "Parameterized SQL", "Strict headers"]
  return (
    <div className="flex items-center gap-6" aria-hidden="true">
      <div className="relative h-28 w-24 shrink-0 overflow-hidden">
        <svg viewBox="0 0 96 112" className="h-full w-full drop-shadow-[0_0_24px_rgb(88_230_255/0.45)]">
          <defs>
            <linearGradient id="shield-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#58e6ff" />
              <stop offset="1" stopColor="#8b6cff" />
            </linearGradient>
          </defs>
          <path d="M48 4l38 14v32c0 26-16 46-38 58C26 96 10 76 10 50V18z" fill="rgb(76 141 255 / 0.12)" stroke="url(#shield-g)" strokeWidth="2" />
          <path d="M33 56l10 10 21-24" fill="none" stroke="#eef1fb" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-6 animate-scan bg-[linear-gradient(to_bottom,transparent,rgb(88_230_255/0.55),transparent)]" />
      </div>
      <ul className="space-y-2 text-[0.9rem]">
        {checks.map((c, i) => (
          <li key={c} className="flex items-center gap-2.5 text-mist">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-live/15 text-live ring-1 ring-live/40" style={{ animationDelay: `${i * 0.2}s` }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5.2l2 2 4-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function PipelineVisual() {
  const steps = ["Push", "Build", "Unit tests", "E2E tests", "Preview", "Production"]
  return (
    <ol className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-3" aria-hidden="true">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span
            className="pipeline-step flex w-full items-center sm:w-auto gap-2 rounded-full border border-[rgb(140_165_255/0.16)] bg-[rgb(255_255_255/0.03)] px-3.5 py-2 text-[0.85rem] text-mist"
            style={{ animationDelay: `${i * 0.55}s` }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {s}
          </span>
          {i < steps.length - 1 && <span className="hidden h-px w-4 sm:block bg-[rgb(140_165_255/0.25)]" />}
        </li>
      ))}
    </ol>
  )
}
