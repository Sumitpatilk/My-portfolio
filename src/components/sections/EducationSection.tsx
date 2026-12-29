import { motion } from 'framer-motion'
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../../data/education'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

/**
 * Academic Education section.
 */
export function EducationSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="w-full border-t border-white/5 px-4 py-20 sm:px-8 lg:px-14"
    >
      <div className="space-y-10">
        <div id="education-heading">
          <SectionHeading
            eyebrow="EDUCATION"
            title="Academic Background"
            subtitle="Formal computer science foundation."
          />
        </div>

        <div className="grid gap-6">
          {EDUCATION.map((item, index) => (
            <motion.div
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: prefersReduced ? 0 : index * 0.08,
              }}
            >
              <TiltCard>
                <GlassCard className="relative overflow-hidden transition-colors duration-300 hover:border-cyan-400/35">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl"
                  />

                  <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div className="space-y-1.5">
                        <h3
                          className="text-xl font-bold text-white sm:text-2xl"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.degree}
                        </h3>
                        <p className="text-base font-medium text-indigo-200/95">
                          {item.college}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="h-3.5 w-3.5 text-cyan-300"
                              aria-hidden="true"
                            />
                            {item.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            <Calendar
                              className="h-3.5 w-3.5 text-cyan-300"
                              aria-hidden="true"
                            />
                            {item.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 sm:self-center">
                      <Award className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      <div className="text-left">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-200/80">
                          CGPA
                        </p>
                        <p className="font-mono text-sm font-bold text-white">
                          {item.cgpa}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
