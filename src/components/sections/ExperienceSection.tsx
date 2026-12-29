import { motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { EXPERIENCES } from '../../data/experience'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

/**
 * Animated vertical timeline showcasing Professional Experience.
 */
export function ExperienceSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full border-t border-white/5 px-4 py-20 sm:px-8 lg:px-14"
    >
      <div className="space-y-12">
        <div id="experience-heading">
          <SectionHeading
            eyebrow="SECTION 02"
            title="Professional Experience"
            subtitle="My journey in software development."
          />
        </div>

        <div className="relative pl-6 sm:pl-10">
          {/* Animated Vertical Timeline Rail */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-cyan-400 via-indigo-400/70 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((item, index) => (
              <motion.div
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : index * 0.1,
                  ease: 'easeOut',
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border border-cyan-300 bg-[#05070e] shadow-[0_0_16px_rgba(34,211,238,0.6)] sm:-left-[33px]"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                </span>

                <TiltCard>
                  <GlassCard className="relative overflow-hidden transition-colors duration-300 hover:border-cyan-400/35">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl"
                    />

                    <div className="relative space-y-6">
                      <div className="space-y-1.5 border-b border-white/10 pb-5">
                        <h3
                          className="text-xl font-bold text-white sm:text-2xl"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.role}
                        </h3>
                        <p className="flex items-center gap-2 text-base font-medium text-indigo-200/95">
                          <Briefcase className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                          {item.company}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-300">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                            {item.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-cyan-200">
                            <Calendar className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                            {item.duration}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                        {item.summary}
                      </p>

                      <ul
                        className="grid gap-3 sm:grid-cols-2"
                        aria-label="Key technical responsibilities"
                      >
                        {item.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-slate-950/50 p-3.5 text-sm text-slate-300"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
