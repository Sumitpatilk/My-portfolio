import { motion, useScroll, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface PageShellProps {
  children: ReactNode
}

/**
 * Full-screen responsive application shell with scroll progress bar and ambient 3D glow.
 */
export function PageShell({ children }: PageShellProps) {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#05070e] text-slate-100">
      {!prefersReduced ? (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
          aria-hidden="true"
        />
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute right-1/4 bottom-0 h-[34rem] w-[34rem] rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <Navbar />
      <main className="w-full flex-1">{children}</main>
      <Footer />
    </div>
  )
}
