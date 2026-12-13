import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import BigNumber from '../components/common/BigNumber'
import { services } from '../data/services'

export default function ServicesSection() {
  return (
    <section className="rounded-t-[40px] bg-alt px-5 py-20 text-alt-fg sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <SectionHeading className="mb-16 sm:mb-20 md:mb-28">Services</SectionHeading>

      <div className="mx-auto max-w-5xl border-b border-alt-fg/15">
        {services.map(({ number, name, description, includes }, i) => (
          <FadeIn
            key={number}
            delay={i * 0.1}
            className="flex items-start gap-4 border-t border-alt-fg/15 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
          >
            <BigNumber>{number}</BigNumber>
            <div className="flex flex-col gap-3">
              <h3 className="font-medium uppercase [font-size:clamp(1rem,2.2vw,2.1rem)]">{name}</h3>
              <p className="max-w-2xl font-light leading-relaxed opacity-60 [font-size:clamp(0.85rem,1.6vw,1.25rem)]">
                {description}
              </p>
              <ul className="flex flex-wrap gap-2">
                {includes.map((item) => (
                  <li key={item} className="rounded-full border border-alt-fg/30 px-4 py-1 text-xs uppercase tracking-widest">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
