import { Check, Copy, Loader2, Mail, MapPin, Send } from 'lucide-react'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { SITE_CONFIG, SOCIAL_LINKS } from '../../config/site'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SITE_CONFIG.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `Portfolio Inquiry from ${name.trim()}`,
            _captcha: 'false',
          }),
        },
      )

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = (await response.json()) as { success?: string | boolean }
      if (data.success === false || data.success === 'false') {
        throw new Error('Email service rejected the submission.')
      }

      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus('error')
      setErrorMessage(
        'Direct send could not complete. Please use the email address on the left.',
      )
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full border-t border-white/5 px-4 py-20 sm:px-8 lg:px-14"
    >
      <div className="space-y-10">
        <div id="contact-heading">
          <SectionHeading
            eyebrow="SECTION 05"
            title="Contact"
            subtitle="Open to React Frontend Developer and DevOps Engineer opportunities. Reach out directly by email or social links."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <GlassCard className="space-y-5 lg:col-span-5">
            <div className="space-y-1.5">
              <h3
                className="text-xl font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Direct Channels
              </h3>
              <p className="text-sm text-slate-400">
                Connect directly via email, GitHub, or LinkedIn.
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <Mail className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="truncate font-mono text-xs text-slate-200 hover:text-cyan-300 sm:text-sm"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
              <span className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                Location
              </span>
              <span className="font-mono text-xs text-slate-300">
                {SITE_CONFIG.location}
              </span>
            </div>

            <div className="space-y-3">
              {SOCIAL_LINKS.map((link) => {
                const Icon = link.label === 'GitHub' ? GitHubIcon : LinkedInIcon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-cyan-300" />
                      {link.label}
                    </span>
                    <span className="truncate pl-2 font-mono text-xs text-slate-400">
                      {link.handle}
                    </span>
                  </a>
                )
              })}
            </div>
          </GlassCard>

          <GlassCard className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Collaborator Name"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or project..."
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>

                {status === 'success' ? (
                  <p className="text-xs text-emerald-300" role="status">
                    Message sent directly to {SITE_CONFIG.email}.
                  </p>
                ) : null}

                {status === 'error' ? (
                  <p className="text-xs text-rose-300" role="alert">
                    {errorMessage}
                  </p>
                ) : null}
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
