import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { SITE_CONFIG, SOCIAL_LINKS } from '../../config/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { WebGLFallback } from '../three/WebGLFallback'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'

const SceneCanvas = lazy(() => import('../three/SceneCanvas'))

export function HeroSection() {
  const prefersReduced = useReducedMotion()
  const githubLink = SOCIAL_LINKS.find((s) => s.label === 'GitHub')
  const linkedinLink = SOCIAL_LINKS.find((s) => s.label === 'LinkedIn')

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden px-4 py-12 sm:px-8 lg:px-14"
    >
      <div className="grid w-full items-center gap-10 lg:grid-cols-12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="z-10 space-y-6 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center gap-4">
            <motion.div
              whileHover={prefersReduced ? undefined : { scale: 1.04 }}
              transition={{ duration: 0.2 }}
              className="relative shrink-0"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-400/45 via-sky-400/25 to-indigo-500/45 blur-sm"
              />
              <img
                src={SITE_CONFIG.avatarUrl}
                alt="Sumit Patil - React Frontend Developer and DevOps Engineer"
                width={96}
                height={96}
                loading="eager"
                decoding="async"
                className="relative h-20 w-20 rounded-full border-2 border-cyan-400/50 bg-slate-950 object-cover object-[50%_20%] shadow-[0_0_28px_rgba(34,211,238,0.28)] sm:h-24 sm:w-24"
              />
            </motion.div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Open to Opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                {SITE_CONFIG.location}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200">
                11 Months Professional Experience
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              Developer Portfolio
            </p>
            <h1
              className="text-4xl font-bold tracking-tight text-white sm:text-6xl xl:text-7xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {SITE_CONFIG.name}
              </span>
            </h1>
            <p className="text-lg font-semibold text-cyan-200/95 sm:text-xl">
              {SITE_CONFIG.role}
            </p>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {SITE_CONFIG.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="#projects">
              <Button variant="primary">
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>

            <a href="#contact">
              <Button variant="ghost">Contact Me</Button>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {githubLink ? (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" />
                @{SITE_CONFIG.githubUsername} ({SITE_CONFIG.publicReposCount} Repos)
              </a>
            ) : null}
            {linkedinLink ? (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            ) : null}
          </div>
        </motion.div>

        <div className="h-[280px] w-full sm:h-[460px] lg:col-span-6 lg:h-[76vh]">
          <Suspense fallback={<WebGLFallback label="Loading 3D Workspace..." />}>
            <SceneCanvas />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
