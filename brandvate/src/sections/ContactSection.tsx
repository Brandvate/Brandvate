import { useEffect, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, Calendar, CheckCircle2, Link2, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import GradientButton from '../components/common/GradientButton'
import FadeIn from '../components/motion/FadeIn'
import { contact, site } from '../data/site'
import WhatsAppIcon from '../components/common/WhatsAppIcon'
import { submitEnquiry, type Enquiry } from '../lib/enquiry'

const MAX_MESSAGE = 5000

const labelCls = 'font-sans text-sm font-medium text-fg'
const eyebrow = 'font-head text-xs font-medium uppercase tracking-[0.25em] text-body'
const inputBase =
  'w-full border border-line bg-card px-5 py-2.5 font-sans text-sm text-fg outline-none transition-colors placeholder:text-body focus:border-accent'
const field = `${inputBase} rounded-full`
const area = `${inputBase} resize-y rounded-3xl`
const iconBtn =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-fg transition-colors hover:border-accent hover:bg-accent/10'

const focusPresetMap: Record<string, string[]> = {
  'brand-launch': ['Branding'],
  'brand-identity': ['Branding'],
  'custom-website': ['Website'],
  'web-design-development': ['Website'],
  'seo-ai-search': ['SEO / AI Search'],
  'seo-services': ['SEO / AI Search'],
  'meta-lead-ads': ['Meta / Google Ads'],
  'performance-marketing': ['Meta / Google Ads'],
  'full-growth': ['Full Growth'],
  foundation: ['Branding', 'Website', 'SEO / AI Search'],
  'growth-engine': ['Website', 'SEO / AI Search', 'Meta / Google Ads'],
  'scale partner': ['Full Growth'],
}

interface FormState {
  name: string
  email: string
  phone: string
  link: string
  requirements: string[]
  message: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  phone: '',
  link: '',
  requirements: [],
  message: '',
}

export default function ContactSection() {
  const [searchParams] = useSearchParams()
  const focus = searchParams.get('focus')?.toLowerCase() ?? ''
  const plan = searchParams.get('package') ?? ''

  const [form, setForm] = useState<FormState>(emptyForm)
  const [code, setCode] = useState(contact.countryCodes[0])
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    const preset = focusPresetMap[focus] ?? focusPresetMap[plan.toLowerCase()]
    if (preset) {
      setForm((prev) => ({ ...prev, requirements: preset }))
    }
  }, [focus, plan])

  const toggleRequirement = (item: string) => {
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements.includes(item)
        ? prev.requirements.filter((r) => r !== item)
        : [...prev.requirements, item],
    }))
  }

  const buildEnquiry = (): Enquiry => {
    const phone = form.phone.trim()
    return {
      name: form.name.trim(),
      business: '',
      email: form.email.trim(),
      whatsapp: phone ? `${code} ${phone}` : '',
      location: '',
      link: form.link.trim(),
      stage: '',
      services: form.requirements,
      goals: [],
      timeline: '',
      connect: '',
      message: [
        plan && `Package: ${plan}`,
        focus && `Focus: ${focus}`,
        form.requirements.length && `Needs: ${form.requirements.join(', ')}`,
        form.message.trim(),
      ]
        .filter(Boolean)
        .join('\n'),
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending' || !event.currentTarget.reportValidity()) return

    if (trap) {
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      await submitEnquiry(buildEnquiry())
      setStatus('sent')
      setForm(emptyForm)
    } catch (err) {
      console.error('Failed to submit enquiry', err)
      setStatus('error')
    }
  }

  return (
    <section className="bg-bg px-4 pb-10 pt-4 sm:px-8 md:px-10">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <div className="relative flex flex-col rounded-[32px] crystal p-5 sm:p-8 md:px-10 md:py-8">
            <header>
              <div className="flex items-center justify-center gap-4">
                <span className="hidden w-10 bg-line sm:w-20" />
                <p className={eyebrow}>Get in touch</p>
                <span className="hidden w-10 bg-line sm:w-20" />
              </div>
              <h1 className="mt-2 text-center font-head text-2xl font-semibold leading-[1.15] tracking-tight text-fg sm:text-4xl">
                Let’s Talk Growth.
              </h1>
              <div className="mx-auto mt-3 h-[3px] w-16 rounded bg-accent shadow-[0_0_12px_var(--accent-primary)]" />
            </header>

            {status === 'sent' ? (
              <div
                role="status"
                className="mt-8 flex items-start gap-3.5 rounded-2xl border border-accent/30 bg-accent/10 p-5 font-sans text-fg"
              >
                <CheckCircle2 size={22} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-lg font-semibold">Enquiry sent. Thank you!</p>
                  <p className="mt-1 text-sm opacity-90">We’ll review your brief and respond with a tailored plan within 24 hours.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="mt-3 text-sm font-semibold underline">
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* 1. Name & Company */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={labelCls}>
                      Name &amp; Company <span className="text-accent">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      placeholder="e.g. Alex Morgan, Acme Corp"
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className={field}
                    />
                  </label>

                  {/* 3. Website or Instagram */}
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={labelCls}>Website or Instagram</span>
                    <span className="relative block">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body">
                        <Link2 size={16} />
                      </span>
                      <input
                        type="text"
                        value={form.link}
                        placeholder="https://company.com or @brand"
                        onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
                        className={`${field} pl-11`}
                      />
                    </span>
                  </label>
                </div>

                {/* 2. Work Email and Phone / WhatsApp: at least one is required */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className={labelCls}>
                      Work Email {!form.phone.trim() && <span className="text-accent">*</span>}
                    </span>
                    <input
                      type="email"
                      required={!form.phone.trim()}
                      value={form.email}
                      placeholder="name@company.com"
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className={field}
                    />
                  </label>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <span className={labelCls}>
                      Phone / WhatsApp {!form.email.trim() && <span className="text-accent">*</span>}
                    </span>
                    <div className="flex gap-2">
                      <select
                        aria-label="Country code"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-24 shrink-0 rounded-full border border-line bg-card px-3 py-2.5 font-sans text-sm text-fg outline-none focus:border-accent"
                      >
                        {contact.countryCodes.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        inputMode="tel"
                        aria-label="Phone or WhatsApp number"
                        required={!form.email.trim()}
                        value={form.phone}
                        placeholder="Phone number"
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        className={`${field} min-w-0`}
                      />
                    </div>
                  </div>
                </div>

                {/* 4. What do you need? */}
                <div>
                  <p className={labelCls}>What do you need?</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {contact.requirements.map((req) => (
                      <button
                        key={req}
                        type="button"
                        aria-pressed={form.requirements.includes(req)}
                        onClick={() => toggleRequirement(req)}
                        className="rounded-full border border-line bg-bg/50 px-4 py-1.5 font-sans text-xs font-medium text-fg transition-colors hover:border-accent/60 aria-pressed:border-accent aria-pressed:bg-accent/20 aria-pressed:text-fg"
                      >
                        {req}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Message */}
                <textarea
                  value={form.message}
                  maxLength={MAX_MESSAGE}
                  rows={3}
                  aria-label="Optional message"
                  placeholder="Tell us briefly about your goals or timeline (optional)"
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className={area}
                />

                {/* honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 font-sans text-sm text-red-300"
                  >
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />
                    <p>Something went wrong. Please try again, or book a call / message us on WhatsApp below.</p>
                  </div>
                )}

                <div className="flex justify-center pt-1">
                  <GradientButton>{status === 'sending' ? 'Sending…' : 'Send Enquiry'}</GradientButton>
                </div>
              </form>
            )}

            {/* 15-minute discovery call + direct channels */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-bg/60 p-5 sm:flex-row">
              <div className="flex items-center gap-3 text-left">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Calendar size={18} />
                </span>
                <div>
                  <p className="font-sans text-sm font-semibold text-fg">Prefer a live chat first?</p>
                  <p className="font-sans text-xs text-body">Book a 15-minute discovery call directly on Cal.com.</p>
                </div>
              </div>
              <a
                href={site.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 glass-pill rounded-full px-5 py-2.5 font-head text-xs font-semibold uppercase tracking-[0.14em] transition-transform hover:scale-[1.02]"
              >
                Book 15-Min Call
                <ArrowUpRight size={14} />
              </a>
            </div>

            <footer className="mt-6 flex flex-col items-center gap-2 text-center">
              <p className={eyebrow}>Direct Contact</p>
              <a href={`mailto:${site.email}`} className="font-sans text-base text-fg transition-colors hover:text-accent">
                {site.email}
              </a>
              <div className="flex gap-4 pt-1">
                <a href={`tel:${site.phone}`} aria-label="Call us" className={iconBtn}>
                  <Phone size={18} />
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi BrandVate, I would like to enquire about your services.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className={iconBtn}
                >
                  <WhatsAppIcon />
                </a>
              </div>
            </footer>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
