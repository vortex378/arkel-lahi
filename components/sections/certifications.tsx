"use client"

import { motion } from "framer-motion"
import { certifications, transcriptUrl } from "@/content/data"
import { GradientCard } from "@/components/ui/gradient-card"
import { BadgeCheck, ExternalLink, FileText } from "lucide-react"

export function Certifications() {
  const featured = certifications.filter((c) => c.featured)
  const others = certifications.filter((c) => !c.featured)

  return (
    <section id="certifications" className="py-20 md:py-28 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />

      <div className="container relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider">
            Certifications
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Verified Credentials</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Every credential below links to the issuer&apos;s own verification page.
          </p>
        </motion.div>

        {/* Microsoft certifications */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {featured.map((cert, index) => (
            <motion.div
              key={cert.credentialId}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GradientCard
                className="h-full bg-card/60 backdrop-blur-sm border border-primary/30"
                gradient="bg-gradient-to-br from-primary/10 to-secondary/10"
              >
                <div className="p-6 md:p-8 flex flex-col h-full gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 shrink-0">
                      <BadgeCheck className="h-7 w-7 text-primary" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg md:text-xl font-bold leading-snug">{cert.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer} · Exam {cert.exam} · Issued {cert.issued} · Valid until {cert.expires}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono">Credential ID {cert.credentialId}</p>
                    </div>
                  </div>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 self-start px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Verify on Microsoft Learn
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>

        {/* Other certificates */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GradientCard className="bg-card/50 backdrop-blur-sm border border-border/50">
            <ul className="divide-y divide-border/50">
              {others.map((cert) => (
                <li key={cert.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 md:px-6">
                  <div>
                    <div className="font-semibold">{cert.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {cert.issuer} · {cert.issued}
                    </div>
                  </div>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Verify
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </GradientCard>
        </motion.div>

        <div className="mt-8 text-center">
          <a
            href={transcriptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View my full Microsoft Learn transcript
          </a>
        </div>
      </div>
    </section>
  )
}
