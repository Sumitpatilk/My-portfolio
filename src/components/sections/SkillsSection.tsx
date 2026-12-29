import { AnimatePresence, motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  ArrowLeftRight,
  Atom,
  BarChart3,
  Boxes,
  Braces,
  Bug,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  FileCode,
  FileText,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Layout,
  Lock,
  Network,
  Package,
  Palette,
  Plug,
  Radio,
  RefreshCw,
  Send,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { SKILL_CATEGORIES, TECHNICAL_ARSENAL_SKILLS } from '../../data/skills'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { SkillCategory, SkillIconName, SkillItem } from '../../types'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

const SKILL_ICON_MAP: Record<SkillIconName, LucideIcon> = {
  activity: Activity,
  'arrow-left-right': ArrowLeftRight,
  atom: Atom,
  'bar-chart-3': BarChart3,
  boxes: Boxes,
  braces: Braces,
  bug: Bug,
  cloud: Cloud,
  'code-2': Code2,
  container: Container,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  'file-code': FileCode,
  'file-text': FileText,
  gauge: Gauge,
  'git-branch': GitBranch,
  globe: Globe,
  'hard-drive': HardDrive,
  'key-round': KeyRound,
  layers: Layers,
  layout: Layout,
  lock: Lock,
  network: Network,
  package: Package,
  palette: Palette,
  plug: Plug,
  radio: Radio,
  'refresh-cw': RefreshCw,
  send: Send,
  server: Server,
  'shield-alert': ShieldAlert,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  terminal: Terminal,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
}

const CATEGORY_ICON_MAP: Record<SkillCategory, LucideIcon> = {
  'Frontend & Languages': Code2,
  'Backend & APIs': Server,
  'DevOps & Cloud': Cloud,
  'Security & Monitoring': ShieldCheck,
  'Developer Tools & Workflow': Wrench,
}

/**
 * Interactive 3D-inspired "Technical Arsenal" section with 5 selectable categories.
 */
export function SkillsSection() {
  const prefersReduced = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState<SkillCategory>(
    'Frontend & Languages',
  )
  const [inspectedSkill, setInspectedSkill] = useState<SkillItem | null>(null)

  const activeCategoryMeta =
    SKILL_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    SKILL_CATEGORIES[0]

  const visibleSkills = TECHNICAL_ARSENAL_SKILLS.filter(
    (skill) => skill.category === activeCategory,
  )

  const handleSelectCategory = (category: SkillCategory) => {
    setActiveCategory(category)
    setInspectedSkill(null)
  }

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-t border-white/5 px-4 py-20 sm:px-8 lg:px-14"
    >
      <div className="space-y-10">
        <div id="skills-heading">
          <SectionHeading
            eyebrow="SECTION 03"
            title="Technical Arsenal"
            subtitle="Core frontend technologies used professionally alongside backend, DevOps, and cloud tools explored through hands-on projects."
          />
        </div>

        {/* 5 Interactive Category Selector Cards */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {SKILL_CATEGORIES.map((category, index) => {
            const isActive = category.id === activeCategory
            const CategoryIcon = CATEGORY_ICON_MAP[category.id]

            return (
              <motion.div
                key={category.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReduced ? 0 : index * 0.05,
                }}
              >
                <TiltCard className="h-full">
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${category.id}`}
                    aria-selected={isActive}
                    aria-controls="skills-panel"
                    onClick={() => handleSelectCategory(category.id)}
                    className={`group relative flex h-full w-full flex-col justify-between gap-4 rounded-2xl border p-5 text-left backdrop-blur-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                      isActive
                        ? category.accent.activeCard
                        : 'border-white/10 bg-slate-900/55 hover:border-white/25 hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <motion.span
                        animate={
                          prefersReduced
                            ? undefined
                            : { y: [0, -3, 0] }
                        }
                        transition={{
                          duration: 3.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.25,
                        }}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${category.accent.iconBg}`}
                      >
                        <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                      </motion.span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${category.accent.badge}`}
                      >
                        {category.contextLabel}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3
                        className="text-base font-bold text-white"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {category.shortLabel}
                      </h3>
                      <p className="font-mono text-[11px] leading-relaxed text-slate-400">
                        {category.highlights.join(' · ')}
                      </p>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>

        {/* Active Category Skills Panel */}
        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
        >
          <GlassCard
            className={`relative overflow-hidden transition-colors duration-300 ${activeCategoryMeta.accent.border}`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl ${activeCategoryMeta.accent.glow}`}
            />

            <div className="relative space-y-6">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <h3
                    className={`text-xl font-bold sm:text-2xl ${activeCategoryMeta.accent.text}`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeCategoryMeta.id}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {activeCategoryMeta.tagline}
                  </p>
                </div>

                {/* Live Hover / Focus Skill Inspector */}
                <div
                  aria-live="polite"
                  className="min-h-[44px] rounded-xl border border-white/10 bg-slate-950/75 px-4 py-2 text-xs sm:max-w-md"
                >
                  {inspectedSkill ? (
                    <div className="space-y-0.5">
                      <p className={`font-semibold ${activeCategoryMeta.accent.text}`}>
                        {inspectedSkill.name}
                      </p>
                      <p className="text-slate-300">
                        {inspectedSkill.description}
                      </p>
                    </div>
                  ) : (
                    <p className="flex h-full items-center text-slate-400">
                      Hover or focus any skill card to inspect how it is used.
                    </p>
                  )}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={activeCategory}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                  aria-label={`${activeCategory} skills`}
                >
                  {visibleSkills.map((skill, idx) => {
                    const Icon = SKILL_ICON_MAP[skill.iconName]
                    const isInspected = inspectedSkill?.name === skill.name

                    return (
                      <motion.li
                        key={skill.name}
                        initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.2,
                          delay: prefersReduced ? 0 : Math.min(idx * 0.025, 0.3),
                        }}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setInspectedSkill(skill)}
                          onMouseLeave={() => setInspectedSkill(null)}
                          onFocus={() => setInspectedSkill(skill)}
                          onBlur={() => setInspectedSkill(null)}
                          className={`group flex w-full flex-col gap-2 rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                            isInspected
                              ? `${activeCategoryMeta.accent.border} -translate-y-0.5 bg-slate-900/90 shadow-[0_10px_24px_rgba(15,23,42,0.7)]`
                              : 'border-white/10 bg-slate-950/60 hover:-translate-y-0.5 hover:border-white/25 hover:bg-slate-900/80'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-110 ${activeCategoryMeta.accent.iconBg}`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
                              {skill.name}
                            </span>
                          </div>
                          <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">
                            {skill.description}
                          </p>
                        </button>
                      </motion.li>
                    )
                  })}
                </motion.ul>
              </AnimatePresence>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
