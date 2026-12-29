import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, FolderGit2, Info } from 'lucide-react'
import { useState } from 'react'
import { FEATURED_PROJECTS } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { ProjectCategory } from '../../types'
import { GitHubIcon } from '../ui/BrandIcons'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

const FILTER_TABS: ProjectCategory[] = [
  'All',
  'AI & Frontend',
  'DevOps & Cloud',
  'Full-Stack',
]

/**
 * Full-width Featured Projects section with large 3D-tilted cards and category filtering.
 */
export function ProjectsSection() {
  const prefersReduced = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')

  const filteredProjects =
    activeCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter(
          (project) => project.category === activeCategory,
        )

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-t border-white/5 px-4 py-20 sm:px-8 lg:px-14"
    >
      <div className="space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div id="projects-heading">
            <SectionHeading
              eyebrow="SECTION 04"
              title="Featured Projects"
              subtitle="Selected full-stack, AI-assisted, and DevOps projects showcasing my development and infrastructure experience."
            />
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    isActive
                      ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/35 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-8 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReduced ? 0 : index * 0.06,
                }}
              >
                <TiltCard className="h-full">
                  <GlassCard className="relative flex h-full flex-col justify-between gap-6 overflow-hidden transition-colors duration-300 hover:border-cyan-400/40 hover:bg-slate-900/75">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl"
                    />

                    <div className="relative space-y-5">
                      {/* Header Banner */}
                      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                            <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300/90">
                              {project.category}
                            </span>
                            <h3
                              className="text-xl font-bold text-white sm:text-2xl"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {project.title}
                            </h3>
                          </div>
                        </div>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open live demo for ${project.title}`}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-400/20"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Live
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-indigo-200/95">
                          {project.subtitle}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-300">
                          {project.description}
                        </p>
                      </div>

                      {project.statusNote ? (
                        <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/5 p-3 text-xs leading-relaxed text-amber-200/90">
                          <Info
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                            aria-hidden="true"
                          />
                          <span>{project.statusNote}</span>
                        </div>
                      ) : null}
                    </div>

                    <div className="relative space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 font-mono text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                          >
                            <GitHubIcon className="h-4 w-4" />
                            View Repository
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-400">
                            Private / Local Repository
                          </span>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                          >
                            Open Live App
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
