import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import BigNumber from '../components/BigNumber'
import { services } from '../data/services'

export default function ServicesSection() {
  return (
    <section
      id="price"
      className="rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <SectionHeading className="mb-16 text-[#0C0C0C] sm:mb-20 md:mb-28">Services</SectionHeading>

      <div className="mx-auto max-w-5xl border-b border-[rgba(12,12,12,0.15)]">
        {services.map(({ number, name, description }, i) => (
          <FadeIn
            key={number}
            delay={i * 0.1}
            className="flex items-start gap-4 border-t border-[rgba(12,12,12,0.15)] py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
          >
            <BigNumber>{number}</BigNumber>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium uppercase [font-size:clamp(1rem,2.2vw,2.1rem)]">{name}</h3>
              <p className="max-w-2xl font-light leading-relaxed opacity-60 [font-size:clamp(0.85rem,1.6vw,1.25rem)]">
                {description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
