import { useRef, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import CrystalCard from '../components/common/CrystalCard'
import GradientButton from '../components/common/GradientButton'
import FadeIn from '../components/motion/FadeIn'
import { contact, site } from '../data/site'
import { openMailApp, submitEnquiry, type Enquiry } from '../lib/enquiry'

const MAX_MESSAGE = 5000
const LAST_STEP = contact.steps.length - 1

const label = 'font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white/60'
const field =
  'w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-3.5 font-sans text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#008080]'

type TextKey = 'name' | 'business' | 'email' | 'whatsapp' | 'location' | 'link'
type PickKey = 'stage' | 'timeline' | 'connect'
type MultiKey = 'services' | 'goals'

const textFields: { key: TextKey; label: string; placeholder: string; type?: string; required?: boolean }[] = [
  { key: 'name', label: 'Your name', placeholder: 'e.g. Ananya Rao', required: true },
  { key: 'business', label: 'Business / brand name', placeholder: 'Your business name' },
  { key: 'email', label: 'Email address', placeholder: 'name@company.com', type: 'email', required: true },
  { key: 'whatsapp', label: 'WhatsApp number', placeholder: '+91 98765 43210', type: 'tel', required: true },
  { key: 'location', label: 'Business location', placeholder: 'City, country' },
  { key: 'link', label: 'Website / Instagram (optional)', placeholder: 'https://' },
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

function Chip({ text, active, onClick }: { text: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-2xl border px-4 py-2.5 text-left font-sans text-sm transition-colors sm:text-base ${
        active ? 'border-[#008080] bg-[#008080] text-white' : 'border-white/20 bg-white/5 text-white/80 hover:border-white/50'
      }`}
    >
      {text}
    </button>
  )
}

function Question({ number, title, hint }: { number: string; title: string; hint?: string }) {
  return (
    <div className="mb-4">
      <h3 className="font-sans text-xl font-semibold text-white">
        <span className="text-[#2bb8b8]">{number}</span> · {title}
      </h3>
      {hint && <p className="mt-1 text-base text-white/60">{hint}</p>}
    </div>
  )
}

export default function ContactSection() {
  const card = useRef<HTMLDivElement>(null)
  const [data, setData] = useState<Enquiry>(empty)
  const [step, setStep] = useState(0)
  const [trap, setTrap] = useState('') // hidden field: only bots fill it
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => setData((d) => ({ ...d, [key]: value }))
  const pick = (key: PickKey, value: string) => set(key, data[key] === value ? '' : value)
  const toggle = (key: MultiKey, value: string) =>
    set(key, data[key].includes(value) ? data[key].filter((item) => item !== value) : [...data[key], value])

  const goTo = (next: number) => {
    setStep(next)
    card.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const clean = (): Enquiry => ({
    ...data,
    name: data.name.trim(),
    business: data.business.trim(),
    email: data.email.trim(),
    whatsapp: data.whatsapp.trim(),
    location: data.location.trim(),
    link: data.link.trim(),
    message: data.message.trim(),
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending' || !event.currentTarget.reportValidity()) return
    if (step < LAST_STEP) return goTo(step + 1)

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
        setStep(0)
      }
    } catch (err) {
      console.error('Failed to submit enquiry', err)
      setStatus('error')
    }
  }

  return (
    <section className="bg-bg px-5 max-md:px-2 py-16 sm:px-8 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-[0.75fr_1.25fr] gap-6 max-md:gap-2">
        <aside className="order-1 flex min-w-0 flex-col gap-6 max-md:gap-2">
          <FadeIn>
            <CrystalCard className="max-md:!p-2 max-md:[&_*]:!text-[10px]">
              <p className={label}>Direct enquiries</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-5 flex items-center justify-between gap-3 max-md:gap-1 rounded-2xl border border-white/20 p-5 max-md:p-2 font-sans text-lg font-semibold text-white transition-colors hover:border-[#008080]"
              >
                <span className="break-all">{site.email}</span>
                <ArrowUpRight size={20} className="shrink-0 text-[#2bb8b8]" />
              </a>
              <p className="mt-4 text-base text-white/60">
                Have a quick question, a collaboration proposal or a project in mind? Reach out to us directly.
              </p>
            </CrystalCard>
          </FadeIn>

          <FadeIn delay={0.1}>
            <CrystalCard className="max-md:!p-2 max-md:[&_*]:!text-[10px]">
              <p className={`${label} mb-5`}>What happens next?</p>
              {contact.next.map(({ title, text }, i) => (
                <div key={title} className="flex gap-4 border-t border-white/10 py-4 first:border-t-0 first:pt-0 last:pb-0">
                  <span className="font-sans font-bold text-[#2bb8b8]">0{i + 1}</span>
                  <div>
                    <p className="font-sans font-semibold text-white">{title}</p>
                    <p className="mt-0.5 font-sans text-sm text-white/60">{text}</p>
                  </div>
                </div>
              ))}
            </CrystalCard>
          </FadeIn>
        </aside>

        <FadeIn className="order-2 min-w-0">
          <div ref={card} className="scroll-mt-24 rounded-[28px] border border-[#008080]/40 bg-[#0a0a0d] p-6 max-md:p-3 shadow-[0_0_40px_-20px_#008080] sm:p-10">
            <h2 className="font-sans text-4xl max-md:text-xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
              Let’s Talk Business.
            </h2>
            <p className="mt-5 max-w-2xl text-lg max-md:text-xs text-white/70">
              Whether you’re starting a new business, refreshing your brand or looking to attract more customers, tell us what you
              have in mind. We’ll help you identify the right services and put together a plan that fits your goals.
            </p>

            {status === 'sent' ? (
              <div role="status" className="mt-8 flex items-start gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 font-sans text-emerald-300">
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
              <form onSubmit={handleSubmit} className="mt-8">
                <ol className="flex gap-3 max-md:gap-1" aria-label="Form steps">
                  {contact.steps.map((title, i) => (
                    <li key={title} className="flex flex-1 items-center gap-2.5 font-sans text-sm font-semibold" aria-current={i === step ? 'step' : undefined}>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm ${
                          i <= step ? 'bg-[#008080] text-white' : 'border border-white/30 text-white/60'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className={`hidden sm:inline ${i <= step ? 'text-white' : 'text-white/60'}`}>{title}</span>
                    </li>
                  ))}
                </ol>
                <div className="mb-8 mt-4 h-[3px] rounded bg-white/15">
                  <div className="h-full rounded bg-[#008080] transition-all duration-500" style={{ width: `${((step + 1) / contact.steps.length) * 100}%` }} />
                </div>

                {step === 0 && (
                  <>
                    <Question number="01" title="Tell us about yourself" />
                    <div className="grid gap-4 sm:grid-cols-2">
                      {textFields.map(({ key, label: text, placeholder, type, required }) => (
                        <label key={key} className="flex flex-col gap-2">
                          <span className={label}>
                            {text} {required && <span className="text-[#2bb8b8]">*</span>}
                          </span>
                          <input
                            required={required}
                            type={type ?? 'text'}
                            maxLength={300}
                            value={data[key]}
                            onChange={(e) => set(key, e.target.value)}
                            placeholder={placeholder}
                            className={field}
                          />
                        </label>
                      ))}
                    </div>

                    <div className="mt-10">
                      <Question number="02" title="Where are you in your business journey?" hint="Select one." />
                      <div className="flex flex-wrap gap-3">
                        {contact.stages.map((item) => (
                          <Chip key={item} text={item} active={data.stage === item} onClick={() => pick('stage', item)} />
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <Question number="03" title="What can we help you with?" hint="Select one or more." />
                    <div className="flex flex-wrap gap-3">
                      {contact.services.map((item) => (
                        <Chip key={item} text={item} active={data.services.includes(item)} onClick={() => toggle('services', item)} />
                      ))}
                    </div>

                    <div className="mt-10">
                      <Question number="04" title="What are your primary business goals?" hint="Select one or more." />
                      <div className="flex flex-wrap gap-3">
                        {contact.goals.map((item) => (
                          <Chip key={item} text={item} active={data.goals.includes(item)} onClick={() => toggle('goals', item)} />
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {step === LAST_STEP && (
                  <>
                    <Question number="05" title="When would you like to get started?" />
                    <div className="flex flex-wrap gap-3">
                      {contact.starts.map((item) => (
                        <Chip key={item} text={item} active={data.timeline === item} onClick={() => pick('timeline', item)} />
                      ))}
                    </div>

                    <div className="mt-10">
                      <Question number="06" title="How would you prefer to connect?" />
                      <div className="flex flex-wrap gap-3">
                        {contact.connects.map((item) => (
                          <Chip key={item} text={item} active={data.connect === item} onClick={() => pick('connect', item)} />
                        ))}
                      </div>
                    </div>

                    <div className="mt-10">
                      <Question number="07" title="Tell us a little more about your project" />
                      <textarea
                        rows={6}
                        maxLength={MAX_MESSAGE}
                        value={data.message}
                        onChange={(e) => set('message', e.target.value)}
                        aria-label="Project details"
                        placeholder="Tell us about your business, what you offer, your target audience, the challenges you’re facing and what you’d like to achieve. Feel free to share any ideas, references or specific requirements."
                        className={field}
                      />
                      <p className="mt-2 text-right font-sans text-xs text-white/40">
                        {data.message.length} / {MAX_MESSAGE}
                      </p>
                    </div>
                  </>
                )}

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

                <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => goTo(step - 1)}
                      className="rounded-2xl border border-white/20 px-5 py-2.5 font-sans text-white/80 transition-colors hover:border-white/50"
                    >
                      ← Back
                    </button>
                  ) : (
                    <p className="font-sans text-sm text-white/50">* Required. Everything else is optional.</p>
                  )}
                  <GradientButton>
                    {step < LAST_STEP ? 'Continue' : status === 'sending' ? 'Sending…' : 'Send My Enquiry'}
                  </GradientButton>
                </div>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
