import { useState, type FormEvent, type ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Link2, MapPin, Phone } from 'lucide-react'
import GradientButton from '../components/common/GradientButton'
import FadeIn from '../components/motion/FadeIn'
import { site } from '../data/site'
import { submitEnquiry, type Enquiry } from '../lib/enquiry'

const MAX_MESSAGE = 5000

const label = 'font-sans text-sm font-medium text-white'
const eyebrow = 'font-sans text-xs font-medium uppercase tracking-[0.25em] text-white/60'
const inputBase =
  'w-full border border-white/20 bg-white/5 px-5 py-2 font-sans text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#2bb8b8]'
const field = `${inputBase} rounded-full`
const area = `${inputBase} resize-y rounded-3xl`
const iconBtn =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#2bb8b8] hover:bg-[#2bb8b8]/10'

type TextKey = 'name' | 'business' | 'email' | 'whatsapp' | 'location' | 'link'

const textFields: {
  key: TextKey
  label: string
  placeholder: string
  type?: string
  required?: boolean
  icon?: ReactNode
}[] = [
  { key: 'name', label: 'Your name', placeholder: 'e.g. Ananya Rao', required: true },
  { key: 'business', label: 'Business / brand name', placeholder: 'e.g. Brandvate' },
  { key: 'email', label: 'Email address', placeholder: 'e.g. name@company.com', type: 'email', required: true },
  { key: 'whatsapp', label: 'WhatsApp number', placeholder: 'e.g. +91 98765 43210', type: 'tel', required: true },
  { key: 'location', label: 'Business location', placeholder: 'e.g. Hyderabad, India', icon: <MapPin size={16} /> },
  {
    key: 'link',
    label: 'Existing Website / Instagram (optional)',
    placeholder: 'e.g. www.brandvate.in or @brandvate',
    icon: <Link2 size={16} />,
  },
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

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 2C6.5 2 2 6.5 2 12.04c0 1.77.46 3.5 1.34 5.02L2 22l5.05-1.32a10 10 0 0 0 4.99 1.27h.01C17.58 21.95 22 17.5 22 11.96 22 6.5 17.55 2 12.04 2z"
    />
  </svg>
)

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
    <section className="bg-bg px-4 pb-10 pt-0 sm:px-8 md:px-10">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <div className="relative -mt-2 flex flex-col rounded-[32px] border border-white/20 bg-[#0a0a0d] p-5 sm:p-7 md:min-h-[calc(100svh-6.5rem)] md:justify-between md:px-10 md:py-4">
            <header>
              <div className="flex items-center justify-center gap-4">
                <span className="h-px w-10 bg-white/25 sm:w-20" />
                <p className={eyebrow}>Get in touch</p>
                <span className="h-px w-10 bg-white/25 sm:w-20" />
              </div>
              <h2 className="mt-2 text-center font-sans text-2xl font-semibold leading-[1.15] tracking-tight text-white sm:text-3xl">
                Let’s Talk Business.
              </h2>
              <div className="mx-auto mt-3 h-[3px] w-16 rounded bg-[#2bb8b8] shadow-[0_0_12px_#2bb8b8]" />
            </header>

            {status === 'sent' ? (
              <div
                role="status"
                className="flex items-start gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 font-sans text-emerald-300"
              >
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
              <form onSubmit={handleSubmit} className="mt-4 md:mt-0">
                <div className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {textFields.map(({ key, label: text, placeholder, type, required, icon }) => (
                    <label key={key} className="flex min-w-0 flex-col gap-1">
                      <span className={label}>
                        {text} {required && <span className="text-[#2bb8b8]">*</span>}
                      </span>
                      <span className="relative block">
                        {icon && (
                          <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-white/50">{icon}</span>
                        )}
                        <input
                          type={type ?? 'text'}
                          value={data[key]}
                          required={required}
                          placeholder={placeholder}
                          onChange={(e) => set(key, e.target.value)}
                          className={`${field} ${icon ? 'pl-12' : ''}`}
                        />
                      </span>
                    </label>
                  ))}
                </div>

                <label className="mt-2.5 flex flex-col gap-1">
                  <span className={label}>What are your requirements, or if it’s a startup and confused with it</span>
                                    <textarea
                    value={data.message}
                    maxLength={MAX_MESSAGE}
                    rows={2}
                    placeholder="Tell us about your goals, ideas or what you’re looking for…"
                    onChange={(e) => set('message', e.target.value)}
                    className={area}
                  />
                </label>

                <label className="mt-2.5 flex cursor-pointer items-center gap-3 font-sans text-sm text-white/80">
                  <input
                    type="checkbox"
                    checked={guidance}
                    onChange={(e) => setGuidance(e.target.checked)}
                    className="h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-md border border-white/30 bg-white/5 transition-colors checked:border-[#2bb8b8] checked:bg-[#2bb8b8]"
                  />
                  I’m starting a business and need guidance.
                </label>

                {/* honeypot: hidden from people, bots fill it */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                {status === 'mail' && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-2xl border border-[#2bb8b8]/40 bg-[#2bb8b8]/10 p-4 font-sans text-sm text-[#7fe0e0]"
                  >
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                    <p>Gmail opened with your enquiry filled in. Press Send there to complete it.</p>
                  </div>
                )}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 font-sans text-sm text-red-300"
                  >
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />
                    <p>Something went wrong. Please try again, or reach us on WhatsApp or call below.</p>
                  </div>
                )}

                <div className="mt-4 flex justify-center">
                  <GradientButton>{status === 'sending' ? 'Sending…' : 'Send Enquiry'}</GradientButton>
                </div>
              </form>
            )}

            <footer className="mt-8 flex flex-col items-center gap-2 text-center md:mt-10">
              <p className={eyebrow}>Want to communicate directly?</p>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-base text-white transition-colors hover:text-[#2bb8b8]"
              >
                {site.email}
              </a>
              <div className="flex gap-4">
                <a href={`tel:${site.phone}`} aria-label="Call us" className={iconBtn}>
                  <Phone size={20} />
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
