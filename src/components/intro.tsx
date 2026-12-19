import { INTRO_MS } from "@/lib/intro"

// Runs before first paint: plays the intro once per browser session, never for reduced motion.
// Without JavaScript the class is never set, so the page shows straight away.
const script = `try{var d=document.documentElement;if(sessionStorage.getItem('al-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){}else{sessionStorage.setItem('al-intro','1');d.classList.add('intro-play');window.__introEnd=performance.now()+${INTRO_MS}}}catch(e){}`

/** First-visit curtain: the name rises, a counter runs to 100, then the curtain lifts. */
export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="intro" aria-hidden="true">
        <p className="intro-name display">
          {"Arkel Lahi".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.05 + i * 0.035}s` }}>
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
        </p>
        <p className="intro-role">Software engineer, game developer</p>
        <span className="intro-count" />
        <span className="intro-bar" />
      </div>
    </>
  )
}
