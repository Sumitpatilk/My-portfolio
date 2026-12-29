import { Menu, Terminal, X } from 'lucide-react'
import { useState } from 'react'
import { NAV_ITEMS, SITE_CONFIG } from '../../config/site'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#05070e]/80 backdrop-blur-xl">
      <nav
        className="flex h-16 w-full items-center justify-between px-4 sm:px-8 lg:px-14"
        aria-label="Primary Navigation"
      >
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{SITE_CONFIG.brand}</span>
        </a>

        <div className="hidden items-center gap-2 md:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#05070e]/95 px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 hover:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  )
}
