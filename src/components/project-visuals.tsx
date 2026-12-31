import type { CSSProperties, ReactNode } from "react"

// Stylised previews of each project's interface, drawn in the site's light.
// Purely decorative: the real thing is one click away on each case study.

const W = 640
const H = 420

function Frame({ accent, url, children }: { accent: string; url: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} data-mock={url} className="mock block h-full w-full" fontFamily="inherit" aria-hidden="true" style={{ "--accent": accent } as CSSProperties}>
      <defs>
        <radialGradient id={`glow-${url}`} cx="80%" cy="0%" r="90%">
          <stop offset="0" stopColor={accent} stopOpacity="0.32" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`edge-${url}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="0.5" stopColor={accent} stopOpacity="0.25" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.04" />
        </linearGradient>
        <filter id={`blur-${url}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect x="0.5" y="0.5" width={W - 1} height={H - 1} rx="22" fill="#070c1c" />
      <rect x="0.5" y="0.5" width={W - 1} height={H - 1} rx="22" fill={`url(#glow-${url})`} />
      <rect x="0.5" y="0.5" width={W - 1} height={H - 1} rx="22" fill="none" stroke={`url(#edge-${url})`} />
      <g opacity="0.9">
        <rect x="24" y="20" width="9" height="9" rx="4.5" fill="#ffffff" opacity="0.14" />
        <rect x="39" y="20" width="9" height="9" rx="4.5" fill="#ffffff" opacity="0.14" />
        <rect x="54" y="20" width="9" height="9" rx="4.5" fill="#ffffff" opacity="0.14" />
        <rect x="230" y="15" width="180" height="19" rx="9.5" fill="#ffffff" opacity="0.05" />
        <text x="320" y="28.5" textAnchor="middle" fontSize="10" fill="#a3acca" opacity="0.8">
          {url}
        </text>
      </g>
      <line x1="0" y1="48" x2={W} y2="48" stroke="#8ca5ff" strokeOpacity="0.1" />
      {children}
    </svg>
  )
}

const pill = (x: number, y: number, w: number, label: string, active = false, accent = "#4c8dff") => (
  <g key={`${label}-${x}`}>
    <rect x={x} y={y} width={w} height="22" rx="11" fill={active ? accent : "#ffffff"} fillOpacity={active ? 0.22 : 0.04} stroke={active ? accent : "#8ca5ff"} strokeOpacity={active ? 0.7 : 0.18} />
    <text x={x + w / 2} y={y + 15} textAnchor="middle" fontSize="10.5" fontWeight="560" fill={active ? "#eef1fb" : "#a3acca"}>
      {label}
    </text>
  </g>
)

/* ───────────── Floorline: building → floor → unit picker ───────────── */
export function FloorlineVisual() {
  const accent = "#4c8dff"
  const status = (f: number, u: number) => {
    const v = (f * 7 + u * 13) % 10
    return v < 5 ? "free" : v < 7 ? "held" : "sold"
  }
  const floors = 9
  const units = 6
  return (
    <Frame accent={accent} url="vela-residence.al">
      {pill(32, 66, 70, "All floors")}
      {pill(108, 66, 44, "2+1", true, accent)}
      {pill(158, 66, 68, "Sea view")}
      {pill(232, 66, 64, "< €180k")}
      <g transform="translate(32 104)">
        <path d="M0 290 L0 22 L170 0 L340 22 L340 290" fill="#ffffff" fillOpacity="0.02" stroke="#8ca5ff" strokeOpacity="0.2" />
        {Array.from({ length: floors }).map((_, f) =>
          Array.from({ length: units }).map((__, u) => {
            const s = status(f, u)
            const hot = f === 2 && u === 3
            return (
              <rect
                key={`${f}-${u}`}
                x={14 + u * 53}
                y={34 + f * 28}
                width="46"
                height="21"
                rx="4"
                fill={hot ? "#58e6ff" : s === "free" ? accent : s === "held" ? "#8b6cff" : "#ffffff"}
                fillOpacity={hot ? 0.9 : s === "sold" ? 0.05 : 0.28}
                stroke={hot ? "#58e6ff" : s === "sold" ? "#8ca5ff" : s === "free" ? accent : "#8b6cff"}
                strokeOpacity={hot ? 1 : 0.5}
                className={hot ? "vis-pulse" : undefined}
              />
            )
          }),
        )}
        <rect x={14 + 3 * 53} y={34 + 2 * 28} width="46" height="21" rx="4" fill="#58e6ff" filter="url(#blur-vela-residence.al)" opacity="0.8" className="vis-pulse" />
      </g>
      <g transform="translate(400 104)">
        <rect width="208" height="250" rx="16" fill="#ffffff" fillOpacity="0.04" stroke="#8ca5ff" strokeOpacity="0.16" />
        <text x="18" y="32" fontSize="11" fill="#a3acca">Floor 7</text>
        <text x="18" y="62" fontSize="26" fontWeight="760" fill="#eef1fb">Unit 7D</text>
        <text x="18" y="84" fontSize="12" fill="#a3acca">2+1, 86 m², south-west</text>
        <line x1="18" y1="104" x2="190" y2="104" stroke="#8ca5ff" strokeOpacity="0.14" />
        <text x="18" y="130" fontSize="11" fill="#a3acca">Price</text>
        <text x="18" y="154" fontSize="20" fontWeight="700" fill="#eef1fb">€168,000</text>
        <text x="190" y="154" textAnchor="end" fontSize="11" fill="#a3acca">€1,953/m²</text>
        <rect x="18" y="172" width="78" height="22" rx="11" fill="#3ce38a" fillOpacity="0.14" stroke="#3ce38a" strokeOpacity="0.5" />
        <text x="57" y="187" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#3ce38a">Available</text>
        <rect x="18" y="206" width="172" height="30" rx="15" fill="url(#btn-floor)" />
        <defs>
          <linearGradient id="btn-floor" x1="0" x2="1">
            <stop offset="0" stopColor="#58e6ff" />
            <stop offset="1" stopColor="#8b6cff" />
          </linearGradient>
        </defs>
        <text x="104" y="225" textAnchor="middle" fontSize="11.5" fontWeight="680" fill="#04060f">Request a viewing</text>
      </g>
    </Frame>
  )
}

/* ───────────── AFA BANK: ledger + incident board ───────────── */
export function AfaBankVisual() {
  const ember = "#ff7a45"
  const rows: [string, string, boolean][] = [
    ["Transfer to AL-DEMO-0042", "−12,500.00", false],
    ["Salary batch", "+84,000.00", true],
    ["Card settlement", "−3,240.50", false],
    ["Refund", "+1,100.00", true],
  ]
  return (
    <Frame accent={ember} url="afa-bank.training">
      <g transform="translate(32 70)">
        <rect width="300" height="318" rx="16" fill="#ffffff" fillOpacity="0.035" stroke="#8ca5ff" strokeOpacity="0.15" />
        <text x="20" y="32" fontSize="11" fill="#a3acca">Balance</text>
        <text x="20" y="66" fontSize="28" fontWeight="760" fill="#eef1fb">
          1,250,000.00
          <tspan fontSize="13" fontWeight="560" fill="#a3acca" dx="6">ALL</tspan>
        </text>
        <path d="M20 112 C60 104 70 90 100 94 S150 70 180 78 S230 52 280 56" fill="none" stroke="#58e6ff" strokeWidth="2" />
        <path d="M20 112 C60 104 70 90 100 94 S150 70 180 78 S230 52 280 56 L280 120 L20 120Z" fill="#58e6ff" fillOpacity="0.07" />
        {rows.map(([label, amount, credit], i) => (
          <g key={label} transform={`translate(20 ${150 + i * 40})`}>
            <line x1="0" y1="-14" x2="260" y2="-14" stroke="#8ca5ff" strokeOpacity="0.1" />
            <text y="6" fontSize="11.5" fill="#eef1fb">{label}</text>
            <text x="260" y="6" textAnchor="end" fontSize="11.5" fontWeight="600" fill={credit ? "#3ce38a" : "#a3acca"}>
              {amount}
            </text>
          </g>
        ))}
      </g>
      <g transform="translate(350 70)">
        <rect width="258" height="150" rx="16" fill={ember} fillOpacity="0.07" stroke={ember} strokeOpacity="0.45" />
        <circle cx="26" cy="30" r="6" fill={ember} className="vis-pulse" />
        <circle cx="26" cy="30" r="12" fill={ember} opacity="0.25" filter="url(#blur-afa-bank.training)" className="vis-pulse" />
        <text x="42" y="34" fontSize="12" fontWeight="680" fill="#eef1fb">Incident #7 opened</text>
        <text x="20" y="62" fontSize="11" fill="#a3acca">Unusual approval on payment batch</text>
        {[
          ["Evidence correlated", 88],
          ["Session hashes verified", 112],
          ["Report submitted", 136],
        ].map(([t, y]) => (
          <g key={t as string}>
            <path d={`M20 ${(y as number) - 4} l4 4 l8 -8`} fill="none" stroke="#3ce38a" strokeWidth="1.8" strokeLinecap="round" />
            <text x="40" y={y as number} fontSize="11" fill="#eef1fb">{t as string}</text>
          </g>
        ))}
      </g>
      <g transform="translate(350 236)">
        <rect width="124" height="76" rx="14" fill={ember} fillOpacity="0.1" stroke={ember} strokeOpacity="0.35" />
        <text x="16" y="30" fontSize="11" fill="#a3acca">Red team</text>
        <text x="16" y="56" fontSize="20" fontWeight="760" fill="#eef1fb">4</text>
        <rect x="134" width="124" height="76" rx="14" fill="#4c8dff" fillOpacity="0.12" stroke="#4c8dff" strokeOpacity="0.4" />
        <text x="150" y="30" fontSize="11" fill="#a3acca">Blue team</text>
        <text x="150" y="56" fontSize="20" fontWeight="760" fill="#eef1fb">5</text>
      </g>
      <g transform="translate(350 326)">
        <rect width="258" height="62" rx="14" fill="#000000" fillOpacity="0.35" stroke="#8ca5ff" strokeOpacity="0.12" />
        <text x="16" y="26" fontSize="10.5" fontFamily="var(--font-mono)" fill="#3ce38a">✓ atomic batch committed</text>
        <text x="16" y="44" fontSize="10.5" fontFamily="var(--font-mono)" fill="#a3acca">idempotency-key: 7f3a…e19</text>
      </g>
    </Frame>
  )
}

/* ───────────── WorkforceOS: timesheets and approvals ───────────── */
export function WorkforceVisual() {
  const cyan = "#58e6ff"
  const people: [string, number, "Approved" | "Pending" | "Rejected"][] = [
    ["Elira M.", 0.92, "Approved"],
    ["Dritan K.", 0.78, "Pending"],
    ["Sara B.", 1, "Approved"],
    ["Ardit H.", 0.55, "Rejected"],
    ["Mira P.", 0.86, "Pending"],
  ]
  const tone = { Approved: "#3ce38a", Pending: "#ffc24b", Rejected: "#ff7a45" }
  return (
    <Frame accent={cyan} url="workforceos.app">
      <text x="32" y="86" fontSize="18" fontWeight="740" fill="#eef1fb">Week 47 timesheets</text>
      <text x="32" y="106" fontSize="11" fill="#a3acca">5 submitted, 2 waiting for review</text>
      {people.map(([name, h, s], i) => (
        <g key={name} transform={`translate(32 ${130 + i * 50})`}>
          <rect width="390" height="40" rx="12" fill="#ffffff" fillOpacity={i === 1 ? 0.07 : 0.03} stroke={i === 1 ? cyan : "#8ca5ff"} strokeOpacity={i === 1 ? 0.5 : 0.12} />
          <circle cx="22" cy="20" r="11" fill={cyan} fillOpacity="0.18" />
          <text x="22" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={cyan}>
            {name[0]}
          </text>
          <text x="44" y="24" fontSize="11.5" fill="#eef1fb">{name}</text>
          <rect x="140" y="16" width="130" height="8" rx="4" fill="#ffffff" fillOpacity="0.06" />
          <rect x="140" y="16" width={130 * h} height="8" rx="4" fill={cyan} fillOpacity="0.7" />
          <text x="280" y="24" fontSize="10.5" fill="#a3acca">{Math.round(h * 40)}h</text>
          <rect x="310" y="9" width="68" height="22" rx="11" fill={tone[s]} fillOpacity="0.14" stroke={tone[s]} strokeOpacity="0.5" />
          <text x="344" y="24" textAnchor="middle" fontSize="10" fontWeight="600" fill={tone[s]}>
            {s}
          </text>
        </g>
      ))}
      <g transform="translate(440 70)">
        <rect width="168" height="318" rx="16" fill="#ffffff" fillOpacity="0.03" stroke="#8ca5ff" strokeOpacity="0.14" />
        <text x="16" y="30" fontSize="11.5" fontWeight="680" fill="#eef1fb">Audit trail</text>
        <line x1="24" y1="56" x2="24" y2="290" stroke="#8ca5ff" strokeOpacity="0.2" />
        {[
          ["Approved", "Sara B., 40h", "09:42"],
          ["Submitted", "Dritan K., 31h", "09:18"],
          ["Rejected", "Ardit H., 22h", "Yesterday"],
          ["Approved", "Elira M., 37h", "Yesterday"],
        ].map(([a, b, c], i) => (
          <g key={i} transform={`translate(0 ${66 + i * 58})`}>
            <circle cx="24" cy="0" r="5" fill={i === 0 ? cyan : "#0f1731"} stroke={cyan} strokeOpacity="0.8" className={i === 0 ? "vis-pulse" : undefined} />
            <text x="40" y="4" fontSize="11" fontWeight="600" fill="#eef1fb">{a}</text>
            <text x="40" y="20" fontSize="10" fill="#a3acca">{b}</text>
            <text x="40" y="34" fontSize="9.5" fill="#6f789b">{c}</text>
          </g>
        ))}
      </g>
    </Frame>
  )
}

/* ───────────── Dispatchly: technician schedule with overlap guard ───────────── */
export function DispatchlyVisual() {
  const violet = "#8b6cff"
  const techs = ["Blerim", "Anisa", "Kledi", "Ornela"]
  const jobs: [number, number, number, string][] = [
    [0, 0, 2.2, "Boiler service"],
    [0, 3, 2, "AC install"],
    [1, 1, 3, "Solar check"],
    [1, 4.5, 1.8, "Repair"],
    [2, 0.5, 1.6, "Inspection"],
    [2, 2.6, 3.2, "Heat pump"],
    [3, 0, 2, "Survey"],
    [3, 4.4, 1.6, "Callback"],
  ]
  const x0 = 120
  const col = 76
  return (
    <Frame accent={violet} url="dispatchly.app">
      <text x="32" y="86" fontSize="18" fontWeight="740" fill="#eef1fb">Today, 8 jobs</text>
      <text x="608" y="86" textAnchor="end" fontSize="11" fill="#a3acca">08:00 – 15:00</text>
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <line x1={x0 + i * col} y1="108" x2={x0 + i * col} y2="372" stroke="#8ca5ff" strokeOpacity="0.08" />
          <text x={x0 + i * col + 4} y="122" fontSize="9.5" fill="#6f789b">{`${8 + i}:00`}</text>
        </g>
      ))}
      {techs.map((t, r) => (
        <g key={t} transform={`translate(0 ${136 + r * 58})`}>
          <circle cx="44" cy="22" r="13" fill={violet} fillOpacity="0.18" />
          <text x="44" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#c9bcff">{t[0]}</text>
          <text x="64" y="26" fontSize="11" fill="#eef1fb">{t}</text>
        </g>
      ))}
      {jobs.map(([r, start, len, label], i) => (
        <g key={i} transform={`translate(${x0 + start * col} ${142 + r * 58})`}>
          <rect width={len * col - 6} height="34" rx="9" fill={violet} fillOpacity={0.16 + (i % 3) * 0.06} stroke={violet} strokeOpacity="0.55" />
          <text x="10" y="21" fontSize="10.5" fontWeight="560" fill="#eef1fb">{label}</text>
        </g>
      ))}
      <g transform={`translate(${x0 + 2.2 * col} ${142 + 2 * 58 - 6})`} className="vis-pulse">
        <rect width={1.8 * col} height="46" rx="11" fill="#ff7a45" fillOpacity="0.1" stroke="#ff7a45" strokeDasharray="5 4" strokeWidth="1.5" />
      </g>
      <g transform={`translate(${x0 + 2.2 * col + 8} ${142 + 2 * 58 + 52})`}>
        <rect width="150" height="26" rx="13" fill="#ff7a45" fillOpacity="0.16" stroke="#ff7a45" strokeOpacity="0.6" />
        <text x="75" y="17" textAnchor="middle" fontSize="10.5" fontWeight="640" fill="#ffb08f">Overlap blocked</text>
      </g>
    </Frame>
  )
}

/* ───────────── RoutePulse: event pipeline ───────────── */
export function RoutePulseVisual() {
  const green = "#3ce38a"
  const nodes = ["API", "Outbox", "Kafka", "Worker", "View"]
  const y = 150
  const xs = nodes.map((_, i) => 64 + i * 128)
  const path = `M${xs[0] + 34} ${y} ` + xs.slice(1).map((x) => `L${x - 34} ${y} M${x + 34} ${y}`).join(" ")
  return (
    <Frame accent={green} url="routepulse.dev">
      <text x="32" y="86" fontSize="18" fontWeight="740" fill="#eef1fb">Shipment events</text>
      <text x="608" y="86" textAnchor="end" fontSize="11" fill={green}>● live</text>
      <path d={path} stroke={green} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 6" />
      {xs.slice(0, -1).map((x, i) => (
        <circle
          key={i}
          r="4.5"
          fill={green}
          className="vis-travel"
          style={{ offsetPath: `path('M${x + 34} ${y} L${xs[i + 1] - 34} ${y}')`, animationDelay: `${i * 0.45}s` } as CSSProperties}
        />
      ))}
      {/* Behind the nodes, or the pulse covers the "Kafka" label. */}
      <rect x={xs[2] - 40} y={y - 32} width="80" height="64" rx="18" fill={green} opacity="0.25" filter="url(#blur-routepulse.dev)" className="vis-pulse" />
      {nodes.map((n, i) => (
        <g key={n} transform={`translate(${xs[i] - 34} ${y - 26})`}>
          <rect width="68" height="52" rx="14" fill={green} fillOpacity={i === 2 ? 0.16 : 0.06} stroke={green} strokeOpacity={i === 2 ? 0.8 : 0.35} />
          <text x="34" y="31" textAnchor="middle" fontSize="11.5" fontWeight="640" fill="#eef1fb">{n}</text>
        </g>
      ))}
      <g transform="translate(32 220)">
        <rect width="576" height="168" rx="16" fill="#000000" fillOpacity="0.35" stroke="#8ca5ff" strokeOpacity="0.12" />
        {[
          ["scan 4821", "seq 12", "accepted", green],
          ["scan 4820", "seq 11", "accepted", green],
          ["scan 4820", "seq 11", "duplicate, skipped", "#ffc24b"],
          ["scan 4817", "seq 9", "stale, ignored", "#a3acca"],
          ["scan 4816", "seq 10", "accepted", green],
        ].map(([a, b, c, color], i) => (
          <g key={i} transform={`translate(20 ${34 + i * 28})`} fontFamily="var(--font-mono)" fontSize="11">
            <text fill="#6f789b">{`10:4${2 - Math.min(i, 2)}:${String(58 - i * 7).padStart(2, "0")}`}</text>
            <text x="110" fill="#eef1fb">{a}</text>
            <text x="220" fill="#a3acca">{b}</text>
            <text x="300" fill={color as string}>{c}</text>
          </g>
        ))}
      </g>
    </Frame>
  )
}

/* ───────────── Albanian Tours Hub: multilingual tour site ───────────── */
export function ToursVisual() {
  const amber = "#ffc24b"
  const stops: [number, number, string][] = [
    [150, 120, "Tirana"],
    [190, 210, "Berat"],
    [210, 300, "Gjirokastër"],
    [140, 360, "Ksamil"],
  ]
  return (
    <Frame accent={amber} url="albaniatours-hub.com">
      {pill(32, 64, 34, "EN", true, amber)}
      {pill(70, 64, 34, "SQ")}
      {pill(108, 64, 34, "DE")}
      {pill(146, 64, 34, "FR")}
      <path d="M70 100 C110 150 80 200 110 250 S90 330 120 400" fill="none" stroke="#58e6ff" strokeOpacity="0.25" strokeWidth="1.5" />
      <path d="M60 100 C100 150 70 200 100 250 S80 330 110 400" fill="none" stroke="#58e6ff" strokeOpacity="0.12" />
      <path
        d={`M${stops.map(([x, y]) => `${x} ${y}`).join(" L")}`}
        fill="none"
        stroke={amber}
        strokeWidth="2"
        strokeDasharray="5 7"
        className="vis-dash"
      />
      {stops.map(([x, y, n], i) => (
        <g key={n}>
          <circle cx={x} cy={y} r="9" fill={amber} opacity="0.25" filter="url(#blur-albaniatours-hub.com)" />
          <circle cx={x} cy={y} r="5" fill={i === 0 ? amber : "#070c1c"} stroke={amber} strokeWidth="2" />
          <text x={x + 14} y={y + 4} fontSize="11.5" fontWeight="600" fill="#eef1fb">{n}</text>
        </g>
      ))}
      <g transform="translate(330 96)">
        <rect width="278" height="292" rx="18" fill="#ffffff" fillOpacity="0.04" stroke="#8ca5ff" strokeOpacity="0.16" />
        <rect x="14" y="14" width="250" height="118" rx="12" fill="url(#sea)" />
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffc24b" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#ff7a45" stopOpacity="0.35" />
            <stop offset="1" stopColor="#4c8dff" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path d="M14 104 C70 92 120 112 170 100 S240 92 264 98 L264 132 L14 132Z" fill="#070c1c" opacity="0.55" />
        <text x="18" y="164" fontSize="18" fontWeight="740" fill="#eef1fb">Albanian Riviera</text>
        <text x="18" y="186" fontSize="11" fill="#a3acca">Full day, from Tirana</text>
        <text x="18" y="214" fontSize="11" fill="#a3acca">Beaches, castles, Ksamil islands</text>
        <rect x="18" y="238" width="242" height="34" rx="17" fill={amber} fillOpacity="0.9" />
        <text x="139" y="259" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1a1204">Book on WhatsApp</text>
      </g>
    </Frame>
  )
}

export function ProjectVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "floorline":
      return <FloorlineVisual />
    case "afa-bank":
      return <AfaBankVisual />
    case "workforceos":
      return <WorkforceVisual />
    case "dispatchly":
      return <DispatchlyVisual />
    case "routepulse":
      return <RoutePulseVisual />
    case "albanian-tours-hub":
      return <ToursVisual />
    default:
      return null
  }
}
