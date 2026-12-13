import { useState, type FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Clock, Globe, MapPin } from 'lucide-react'
import CrystalCard from '../components/common/CrystalCard'
import GradientButton from '../components/common/GradientButton'
import FadeIn from '../components/motion/FadeIn'
import { packages } from '../data/packages'
import { services } from '../data/services'
import { contact, site } from '../data/site'
import { openMailApp, submitEnquiry } from '../lib/enquiry'

const MAX_MESSAGE = 5000

const label = 'font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white/60'
const field =
  'w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-3.5 font-sans text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#008080]'

const serviceOptions = [...services.map(({ short }) => short), contact.notSure]
const planOptions = [...packages.map(({ name, price }) => ({ value: name, text: `${name} · ${price}` })), { value: contact.customPackage, text: contact.customPackage }]

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value])

function Chip({ text, active, onClick }: { text: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-2xl border px-4 py-2.5 font-sans text-sm transition-colors sm:text-base ${
        active ? 'border-[#008080] bg-[#008080] text-white' : 'border-white/20 bg-white/5 text-white/80 hover:border-white/50'
      }`}
    >
      {text}
    </button>
  )
}

function Row({ icon, title, text }: { icon: JSX.Element; title: string; text: string }) {
  return (
    <div className="flex items-center gap-4 border-t border-white/10 py-4 first:border-t-0 first:pt-0 last:pb-0">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#008080]/60 text-[#008080]">{icon}</div>
      <div>
        <p className="font-sans font-semibold text-white">{title}</p>
        <p className="font-sans text-sm text-white/60">{text}</p>
      </div>
    </div>
  )
}

export default function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [plan, setPlan] = useState('')
  const [timeline, setTimeline] = useState('')
  const [message, setMessage] = useState('')
  const [platform, setPlatform] = useState(contact.platforms[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [trap, setTrap] = useState('') // hidden field: only bots fill it
  const [problem, setProblem] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  const reset = () => {
    setName('')
    setEmail('')
    setPhone('')
    setPicked([])
    setPlan('')
    setTimeline('')
    setMessage('')
    setDate('')
    setTime('')
  }

  const enquiry = () => ({
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    services: picked,
    plan,
    timeline,
    meetingPlatform: platform,
    meetingDate: date,
    meetingTime: time,
    message: message.trim(),
  })

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    if (!picked.length) return setProblem('Choose at least one service so we know where to start.')
    if (!timeline) return setProblem('Tell us roughly when you want to start.')
    setProblem('')

    if (trap) {
      setStatus('sent') // pretend success so bots learn nothing
      return
    }

    setStatus('sending')
    try {
      const result = await submitEnquiry(enquiry())
      setStatus(result === 'saved' ? 'sent' : 'mail')
      if (result === 'saved') reset()
    } catch (err) {
      console.error('Failed to submit enquiry', err)
      setStatus('error')
    }
  }

  return (
    <section className="bg-bg px-5 py-16 sm:px-8 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="order-2 flex flex-col gap-6 lg:order-1">
          <FadeIn>
            <CrystalCard>
              <p className={label}>Direct inquiries</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/20 p-5 font-sans text-lg font-semibold text-white transition-colors hover:border-[#008080] sm:text-xl"
              >
                <span className="break-all">{site.email}</span>
                <ArrowUpRight size={20} className="shrink-0 text-[#008080]" />
              </a>
            </CrystalCard>
          </FadeIn>

          <FadeIn delay={0.1}>
            <CrystalCard>
              <p className={`${label} mb-6`}>Presence &amp; turnaround</p>
              <Row icon={<MapPin size={20} />} title={contact.working.title} text={contact.working.text} />
              <Row icon={<Globe size={20} />} title={contact.reach.title} text={contact.reach.text} />
              <Row icon={<Clock size={20} />} title={contact.response.title} text={contact.response.text} />
            </CrystalCard>
          </FadeIn>

          <FadeIn delay={0.2}>
            <CrystalCard>
              <p className={`${label} mb-5`}>Conversation preferences</p>
              <select
                aria-label="Preferred meeting platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className={`${field} [&>option]:bg-bg`}
              >
                {contact.platforms.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <input
                  type="date"
                  aria-label="Preferred date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={field}
                />
                <input type="time" aria-label="Preferred time" value={time} onChange={(e) => setTime(e.target.value)} className={field} />
              </div>
              <p className="mt-4 font-sans text-sm text-white/50">Optional. Pick a slot and we’ll confirm it by email.</p>
            </CrystalCard>
          </FadeIn>
        </aside>

        <FadeIn className="order-1 rounded-[28px] border border-[#008080]/40 bg-[#0a0a0d] p-6 shadow-[0_0_40px_-20px_#008080] sm:p-10 lg:order-2">
          <h2 className="font-sans text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Let’s build something{' '}
            <span className="rounded-2xl bg-[#008080] px-3 text-white [box-decoration-break:clone]">remarkable</span>.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/70">
            Tell us what your brand needs. A few quick details help us scope the work and reply with a clear plan.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-8">
            <div className="grid gap-4 md:grid-cols-3">
              <label className="flex flex-col gap-2">
                <span className={label}>
                  Your name <span className="text-[#008080]">*</span>
                </span>
                <input required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ananya Rao" className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className={label}>
                  Your email <span className="text-[#008080]">*</span>
                </span>
                <input required type="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className={label}>Phone number</span>
                <input type="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className={field} />
              </label>
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className={`${label} mb-3`}>
                1. What do you need? <span className="text-[#008080]">*</span> <span className="normal-case tracking-normal text-white/40">(pick any)</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {serviceOptions.map((item) => (
                  <Chip key={item} text={item} active={picked.includes(item)} onClick={() => setPicked(toggle(picked, item))} />
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
              <legend className={`${label} mb-3`}>
                2. Package interest <span className="normal-case tracking-normal text-white/40">(optional)</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {planOptions.map(({ value, text }) => (
                  <Chip key={value} text={text} active={plan === value} onClick={() => setPlan(plan === value ? '' : value)} />
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
              <legend className={`${label} mb-3`}>
                3. Timeline <span className="text-[#008080]">*</span>
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {contact.timelines.map((item) => (
                  <Chip key={item} text={item} active={timeline === item} onClick={() => setTimeline(item)} />
                ))}
              </div>
            </fieldset>

            <label className="flex flex-col gap-3">
              <span className="flex items-center justify-between">
                <span className={label}>4. Context &amp; objectives</span>
                <span className="font-sans text-xs text-white/40">
                  {message.length} / {MAX_MESSAGE}
                </span>
              </span>
              <textarea
                rows={5}
                maxLength={MAX_MESSAGE}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a short note about your business, your goals, challenges or anything we should know."
                className={field}
              />
            </label>

            {/* honeypot: hidden from people, tempting to bots */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              name="website"
            />

            {problem && (
              <p role="alert" className="font-sans text-sm text-red-300">
                {problem}
              </p>
            )}

            {status === 'sent' && (
              <div role="status" className="flex items-start gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 font-sans text-emerald-300">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Enquiry sent. Thank you!</p>
                  <p className="mt-0.5 text-sm opacity-85">We’ll review your brief and reply within 24–48 business hours.</p>
                </div>
              </div>
            )}

            {status === 'mail' && (
              <div role="status" className="flex items-start gap-3.5 rounded-2xl border border-[#008080]/40 bg-[#008080]/10 p-4 font-sans text-white/90">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#008080]" />
                <p className="text-sm">Your email app should now be open with the brief filled in. Press send there to finish.</p>
              </div>
            )}

            {status === 'error' && (
              <div role="alert" className="flex items-start gap-3.5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 font-sans text-red-300">
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">We couldn’t send your brief automatically.</p>
                  <p className="mt-0.5 text-sm opacity-90">
                    Please{' '}
                    <button type="button" onClick={() => openMailApp(enquiry())} className="font-bold underline">
                      send it from your email app
                    </button>{' '}
                    instead.
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="font-sans text-sm text-white/50">Your details are used only to reply to this enquiry.</p>
              <GradientButton>{status === 'sending' ? 'Sending…' : 'Send Enquiry'}</GradientButton>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  )
}
