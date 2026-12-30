import Link from "next/link"
import { education, experience } from "@/content/site"
import { Arrow } from "@/components/project-card"

// Work history and training, as plain rows: role and dates first, then one line on what the work was.
export function ExperienceSection() {
  return (
    <section className="shell cv-auto py-24 md:py-36" aria-labelledby="experience">
      <h2 id="experience" data-split className="heading max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
        Experience and education.
      </h2>
      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-10">
        <div>
          <h3 data-reveal className="text-[0.95rem] font-[600] text-mist">
            Work
          </h3>
          <ol className="mt-4 border-t border-[rgb(140_165_255/0.14)]">
            {experience.map((r) => (
              <li key={r.org} data-reveal className="grid gap-2 border-b border-[rgb(140_165_255/0.14)] py-7 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <p className="text-[0.92rem] text-dim">{r.dates}</p>
                <div>
                  <p className="text-[1.15rem] font-[650] text-ink">
                    {r.role},{" "}
                    {r.orgUrl ? (
                      <a href={r.orgUrl} target="_blank" rel="noopener noreferrer" className="link-glow">
                        {r.org}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      r.org
                    )}
                  </p>
                  <p className="mt-1 text-[0.92rem] text-dim">{r.terms}</p>
                  <p className="mt-3 max-w-[38rem] text-mist">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 data-reveal className="text-[0.95rem] font-[600] text-mist">
            Education and certification
          </h3>
          <ol className="mt-4 border-t border-[rgb(140_165_255/0.14)]">
            {education.map((e) => (
              <li key={e.title} data-reveal className="grid gap-2 border-b border-[rgb(140_165_255/0.14)] py-7 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <p className="text-[0.92rem] text-dim">{e.dates}</p>
                <div>
                  <p className="text-[1.15rem] font-[650] text-ink">{e.title}</p>
                  <p className="mt-1 text-[0.92rem] text-dim">{e.org}</p>
                  <p className="mt-3 max-w-[38rem] text-mist">{e.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link data-reveal href="/about" className="group mt-8 inline-flex items-center gap-2 font-[620]">
            <span className="link-glow">The full story on the About page</span>
            <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
