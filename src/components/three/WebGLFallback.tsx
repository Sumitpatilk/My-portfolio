import { Sparkles } from 'lucide-react'

interface WebGLFallbackProps {
  label?: string
}

export function WebGLFallback({ label = 'Interactive 3D Core' }: WebGLFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-slate-900/90 via-[#070d1d] to-indigo-950/60"
      role="img"
      aria-label={label}
    >
      <div className="absolute h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute h-40 w-40 rounded-full bg-indigo-500/20 blur-2xl" />
      <div className="relative flex flex-col items-center gap-3 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
          <Sparkles className="h-8 w-8 text-cyan-300" aria-hidden="true" />
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-200/80">
          {label}
        </span>
      </div>
    </div>
  )
}
