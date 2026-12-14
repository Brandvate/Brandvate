import { useState, type FormEvent, type ReactNode } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Link2, MapPin } from 'lucide-react'
import GradientButton from '../components/common/GradientButton'
import FadeIn from '../components/motion/FadeIn'
import { site } from '../data/site'
import { openMailApp, submitEnquiry, type Enquiry } from '../lib/enquiry'

const MAX_MESSAGE = 5000

const label = 'font-sans text-sm font-medium text-white'
const field =
  'w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 font-sans text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#2bb8b8]'

type TextKey = 'name' | 'business' | 'email' | 'whatsapp' | 'location' | 'link'

const textFields: { key: TextKey; label: string; placeholder: string; type?: string; required?: boolean; icon?: ReactNode }[] = [
  { key: 'name', label: 'Your name', placeholder: 'e.g. Ananya Rao', required: true },
  { key: 'business', label: 'Business / brand name', placeholder: 'e.g. Brandvate' },
  { key: 'email', label: 'Email address', placeholder: 'e.g. name@company.com', type: 'email', required: true },
  { key: 'whatsapp', label: 'WhatsApp number', placeholder: 'e.g. +91 98765 43210', type: 'tel', required: true },
  { key: 'location', label: 'Business location', placeholder: 'e.g. Hyderabad, India', icon: <MapPin size={16} /> },
  { key: 'link', label: 'Existing Website / Instagram (optional)', placeholder: 'e.g. www.brandvate.in or @brandvate', icon: <Link2 size={16} /> },
]

const empty: Enquiry = {
  name: '',
  business: '',
  email: '',
  whatsapp: '',
  location: '',
  link: '',
  stage: '',
  services: [],
  goals: [],
  timeline: '',
  connect: '',
  message: '',
}

export default function ContactSection() {
  const [data, setData] = useState<Enquiry>(empty)
  const [guidance, setGuidance] = useState(false) // "I'm starting a business and need guidance"
  const [trap, setTrap] = useState('') // hidden field: only bots fill it
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => setData((d) => ({ ...d, [key]: value }))

  const clean = (): Enquiry => ({
    ...data,
    name: data.name.trim(),
    business: data.business.trim(),
    email: data.email.trim(),
    whatsapp: data.whatsapp.trim(),
    location: data.location.trim(),
    link: data.link.trim(),
    message: data.message.trim(),
    stage: guidance ? 'I’m starting a new business and need guidance' : '',
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending' || !event.currentTarget.reportValidity()) return

    if (trap) {
      setStatus('sent') // pretend success so bots learn nothing
      return
    }

    setStatus('sending')
    try {
      const result = await submitEnquiry(clean())
      setStatus(result === 'saved' ? 'sent' : 'mail')
      if (result === 'saved') {
        setData(empty)
        setGuidance(false)
      }
    } catch (err) {
      console.error('Failed to submit enquiry', err)
      setStatus('error')
    }
  }

  return (
    <section className="bg-bg px-4 py-16 sm:px-8 md:px-10 md:py-24">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <div className="relative rounded-[32px] border border-[#008080]/50 bg-[#0a0a0d] p-6 shadow-[0_0_60px_-20px_#008080] sm:p-10 md:p-12">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-white/25 sm:w-20" />
              <p className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-white/60">Get in touch</p>
              <span className="h-px w-10 bg-white/25 sm:w-20" />
            </div>
            <h2 className="mt-4 text-center font-sans text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
              Let’s Talk Business.
            </h2>
            <div className="mx-auto mt-4 h-[3px] w-16 rounded bg-[#2bb8b8] shadow-[0_0_12px_#2bb8b8]" />

            {status === 'sent' ? (
              <div role="status" className="mt-10 flex items-start gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 font-sans text-emerald-300">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-lg font-semibold">Enquiry sent. Thank you!</p>
                  <p className="mt-1 text-sm opacity-90">We’ll review your brief and get back to you soon.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="mt-3 text-sm font-semibold underline">
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10">
                <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {textFields.map(({ key, label: text, placeholder, type, required, icon }) => (
                    <label key={key} className="flex min-w-0 flex-col gap-2">
                      <span className={label}>
                        {text} {required && <span className="text-[#2bb8b8]">*</span>}
                      </span>
                      <span className="relative block">
                        {icon && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/60">{icon}</span>}
                        <input
                          required={required}
                          type={type ?? 'text'}
                          maxLength={300}
                          value={data[key]}
                          onChange={(e) => set(key, e.target.value)}
                          placeholder={placeholder}
                          className={`${field} ${icon ? 'pl-11' : ''}`}
                        />
                      </span>
                    </label>
                  ))}

                  <label className="flex flex-col gap-2 sm:col-span-2">
                    <span className={label}>What are your requirements, or are you a startup and unsure where to begin?</span>
                    <textarea
                      rows={4}
                      maxLength={MAX_MESSAGE}
                      value={data.message}
                      onChange={(e) => set('message', e.target.value)}
                      placeholder="Tell us about your goals, ideas or what you’re looking for…"
                      className={`${field} resize-y !rounded-3xl py-3.5`}
                    />
                  </label>
                </div>

                <label className="mt-5 flex w-fit cursor-pointer items-center gap-3 font-sans text-sm text-white/80">
                  <input
                    type="checkbox"
                    checked={guidance}
                    onChange={(e) => setGuidance(e.target.checked)}
                    className="h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-md border border-white/30 bg-white/5 checked:border-[#2bb8b8] checked:bg-[#008080]"
                  />
                  I’m starting a business and need guidance.
                </label>

                {/* honeypot: hidden from people, tempting to bots */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                {status === 'mail' && (
                  <div role="status" className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#008080]/40 bg-[#008080]/10 p-4 font-sans text-sm text-white/90">
                    <CheckCircle2 size={20} className="shrink-0 text-[#2bb8b8]" />
                    Your email app should now be open with the brief filled in. Press send there to finish.
                  </div>
                )}

                {status === 'error' && (
                  <div role="alert" className="mt-6 flex items-start gap-3.5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 font-sans text-red-300">
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />
                    <p className="text-sm">
                      We couldn’t send your brief automatically. Please{' '}
                      <button type="button" onClick={() => openMailApp(clean())} className="font-bold underline">
                        send it from your email app
                      </button>{' '}
                      instead.
                    </p>
                  </div>
                )}

                <div className="mt-8 flex flex-col items-center gap-3">
                  <GradientButton>{status === 'sending' ? 'Sending…' : 'Send Enquiry'}</GradientButton>
                  <p className="font-sans text-xs text-white/50">* Required. Everything else is optional.</p>
                </div>
              </form>
            )}
          </div>
        </FadeIn>

        {/* direct email, kept */}
        <FadeIn delay={0.1}>
          <div className="mt-8 flex flex-col items-center gap-2 text-center font-sans">
            <p className="text-sm text-white/60">Prefer to reach us directly?</p>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-base font-semibold text-white transition-colors hover:border-[#008080]"
            >
              <span className="break-all">{site.email}</span>
              <ArrowUpRight size={18} className="shrink-0 text-[#2bb8b8]" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
