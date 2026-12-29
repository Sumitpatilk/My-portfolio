import { SITE_CONFIG, SOCIAL_LINKS } from '../../config/site'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-white/10 bg-[#05070e]/90 py-8">
      <div className="flex w-full flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-8 lg:px-14">
        <p className="font-mono">
          © {currentYear} {SITE_CONFIG.name} — {SITE_CONFIG.role}
        </p>
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
