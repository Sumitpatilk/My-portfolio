import { motion } from 'framer-motion'
import { Mail, User } from 'lucide-react'
import { useState } from 'react'
import { SITE_CONFIG, SOCIAL_LINKS } from '../../config/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'

const SUMMARY_TEXT =
  'Software Developer with 11 months of professional experience in React.js development and hands-on project experience in Python, FastAPI, and full-stack application development. Experienced in developing application features, integrating REST APIs, debugging software issues, managing database operations, and writing automated tests. Familiar with Linux environments, Git, GitHub, Docker, Docker Compose, and software development workflows. Strong problem-solving and collaboration skills with an interest in developing, maintaining, and improving reliable software systems.'

/**
 * Single unified About Me & Professional Summary section.
 */
export function AboutSection() {
  const prefersReduced = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  const githubLink = SOCIAL_LINKS.find((s) => s.label === 'GitHub')
  const linkedinLink = SOCIAL_LINKS.find((s) => s.label === 'LinkedIn')

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-t border-white/5 px-4 py-20 sm:px-8 lg:px-14"
    >
      <div className="space-y-10">
        <div id="about-heading">
          <SectionHeading
            eyebrow="SECTION 01"
            title="About Me"
            subtitle="Engineering background and core focus."
          />
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <GlassCard className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* LEFT SIDE: Profile Portrait */}
              <div className="flex justify-center lg:col-span-4">
                <motion.div
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="relative w-full max-w-xs"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-cyan-400/50 via-sky-500/30 to-indigo-500/50 blur-sm ${
                      prefersReduced ? '' : 'animate-pulse'
                    }`}
                  />
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/15 bg-slate-950/90 shadow-[0_16px_48px_rgba(0,0,0,0.6)]">
                    {!imageError ? (
                      <img
                        src={SITE_CONFIG.avatarUrl}
                        alt="Sumit Patil - React Frontend Developer and DevOps Engineer"
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover object-[50%_20%]"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-slate-900 via-[#070d1d] to-indigo-950/60 p-6 text-center"
                        role="img"
                        aria-label="Sumit Patil portrait fallback"
                      >
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
                          <User className="h-11 w-11" aria-hidden="true" />
                        </div>
                        <p
                          className="text-lg font-bold text-white"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {SITE_CONFIG.name}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* RIGHT SIDE: Concise Professional Summary */}
              <div className="space-y-6 lg:col-span-8">
                <div className="space-y-3">
                  <h3
                    className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400"
                  >
                    Professional Summary
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    {SUMMARY_TEXT}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {githubLink ? (
                    <a
                      href={githubLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      GitHub ({SITE_CONFIG.publicReposCount} Repositories)
                    </a>
                  ) : null}

                  {linkedinLink ? (
                    <a
                      href={linkedinLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      LinkedIn
                    </a>
                  ) : null}

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
