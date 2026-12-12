import type { FormEvent } from 'react'
import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'
import FadeIn from '../components/motion/FadeIn'
import { packages } from '../data/packages'
import { services } from '../data/services'
import { site } from '../data/site'

const fieldClass =
  'w-full rounded-3xl border-2 border-fg/30 bg-transparent px-6 py-4 text-fg outline-none transition-colors placeholder:text-fg/50 focus:border-fg'

const interests = [...services.map(({ name }) => name), ...packages.map(({ name }) => `${name} package`), 'Not sure yet']

const fields = [
  { name: 'name', type: 'text', placeholder: 'Your name' },
  { name: 'email', type: 'email', placeholder: 'Your email' },
]

export default function ContactSection() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`New enquiry from ${data.get('name')}: ${data.get('interest')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="bg-bg px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <SectionHeading className="mb-6">Contact</SectionHeading>
      <p className="mb-12 text-center font-light uppercase tracking-wide text-fg opacity-60 sm:mb-16">
        Tell us about your project
      </p>

      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
        <FadeIn className="flex flex-col items-center gap-4">
          {fields.map((field) => (
            <input key={field.name} required className={fieldClass} {...field} />
          ))}
          <select name="interest" required defaultValue="" className={`${fieldClass} [&>option]:bg-bg`}>
            <option value="" disabled>
              What do you need?
            </option>
            {interests.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
          <textarea name="message" required rows={6} placeholder="Your message" className={fieldClass} />
          <div className="mt-6">
            <GradientButton>Send Message</GradientButton>
          </div>
        </FadeIn>
      </form>
      <p className="mt-10 text-center font-light opacity-60">
        or email us at{' '}
        <a href={`mailto:${site.email}`} className="underline">
          {site.email}
        </a>
      </p>
    </section>
  )
}
