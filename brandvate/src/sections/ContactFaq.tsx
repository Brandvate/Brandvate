import { Minus, Plus } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import FadeIn from '../components/motion/FadeIn'
import { contact } from '../data/site'

export default function ContactFaq() {
  return (
    <section className="bg-bg px-5 pb-20 pt-4 sm:px-8 md:px-10 md:pb-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading className="mb-10">Frequently Asked Questions</SectionHeading>
        <FadeIn>
          {contact.faqs.map(({ q, a }) => (
            <details key={q} className="group border-t border-white/15 py-5 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
                {q}
                <Plus size={22} className="shrink-0 text-[#2bb8b8] group-open:hidden" />
                <Minus size={22} className="hidden shrink-0 text-[#2bb8b8] group-open:block" />
              </summary>
              <p className="mt-3 text-lg text-white/70">{a}</p>
            </details>
          ))}
        </FadeIn>
      </div>
    </section>
  )
}
