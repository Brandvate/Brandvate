import { Minus, Plus } from 'lucide-react'
import SpreadHeading from '../components/common/SpreadHeading'
import FadeIn from '../components/motion/FadeIn'
import { contact, site } from '../data/site'

export default function ContactFaq() {
  return (
    <section className="bg-bg px-5 pb-20 pt-4 sm:px-8 md:px-10 md:pb-28">
      <div className="mx-auto max-w-4xl">
        <SpreadHeading text="FAQS" />

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div className="font-sans text-xs leading-relaxed text-white/70">
            <p>( Questions we are asked )</p>
            <p className="mt-1 text-white/50">
              Not your question?{' '}
              <a href={`mailto:${site.email}`} className="underline transition-colors hover:text-[#2bb8b8]">
                Ask us.
              </a>
            </p>
          </div>

          <FadeIn className="md:col-span-2">
            {contact.faqs.map(({ q, a }) => (
              <details key={q} className="group border-t border-white/15 py-4 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-base font-medium text-white/90 [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus size={20} className="shrink-0 text-[#2bb8b8] group-open:hidden" />
                  <Minus size={20} className="hidden shrink-0 text-[#2bb8b8] group-open:block" />
                </summary>
                <p className="mt-3 text-base text-white/70">{a}</p>
              </details>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
