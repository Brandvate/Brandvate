import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import BigNumber from '../components/common/BigNumber'
import GradientButton from '../components/common/GradientButton'
import { services } from '../data/services'

const steps = [
  { title: 'Discover', text: 'We understand your business, audience, challenges and ambitions.' },
  { title: 'Strategise', text: 'We identify the right services and create a plan around your goals.' },
  { title: 'Create', text: 'We bring your vision to life through design, development and content.' },
  { title: 'Launch', text: 'We introduce your brand, website or campaigns to the right audience.' },
  { title: 'Optimise', text: 'We monitor performance, identify opportunities and refine our approach.' },
]

const pad = 'px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28'
const eyebrow = 'mb-4 text-center text-xs uppercase tracking-widest opacity-60'
const intro = 'mx-auto max-w-2xl text-center text-base font-light leading-relaxed opacity-70 md:text-lg'

export default function ServicesSection() {
  return (
    <>
      {/* Hero */}
      <section className={`bg-bg text-center ${pad}`}>
        <FadeIn>
          <p className={eyebrow}>Our Services</p>
          <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#008080] sm:text-5xl lg:text-6xl">
            Everything Your Business Needs. All in One Place.
          </h1>
          <p className={`${intro} mb-10`}>
            From creating your brand's identity to expanding its digital reach, we bring creativity, technology and
            marketing together. Whether you're starting from scratch, strengthening your existing presence or looking
            for a specific service, Brandvate has you covered.
          </p>
          <button
            type="button"
            onClick={() => document.getElementById('service-list')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-full border border-fg/40 px-8 py-3 text-xs font-medium uppercase tracking-widest transition-colors hover:border-fg sm:text-sm"
          >
            Explore Our Services ↓
          </button>
        </FadeIn>
      </section>

      {/* Services */}
      <section id="service-list" className={`scroll-mt-20 rounded-t-[40px] bg-alt text-alt-fg md:rounded-t-[60px] ${pad}`}>
        <div className="mx-auto max-w-5xl border-b border-alt-fg/15">
          {services.map(({ number, name, headline, description, includes, cta }) => (
            <FadeIn
              key={number}
              className="flex flex-col gap-4 border-t border-alt-fg/15 py-10 sm:flex-row sm:gap-8 md:gap-12 md:py-14"
            >
              <BigNumber>{number}</BigNumber>
              <div className="flex flex-col items-start gap-4">
                <p className="text-xs uppercase tracking-widest text-[#008080]">{name}</p>
                <h2 className="text-2xl font-semibold leading-tight md:text-4xl">{headline}</h2>
                <p className="max-w-2xl text-base font-light leading-relaxed opacity-70 md:text-lg">{description}</p>
                <h3 className="mt-2 text-sm font-medium uppercase tracking-widest">What's included</h3>
                <ul className="flex flex-wrap gap-2">
                  {includes.map((item) => (
                    <li key={item} className="rounded-full border border-alt-fg/30 px-4 py-1 text-xs uppercase tracking-widest">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-3">
                  <GradientButton to="/contact">{cta} ↗</GradientButton>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className={`bg-bg ${pad}`}>
        <p className={eyebrow}>How We Work</p>
        <SectionHeading className="mb-12 md:mb-16">From Understanding to Execution.</SectionHeading>
        <ol className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ title, text }, i) => (
            <FadeIn as="li" key={title} delay={i * 0.1} className="rounded-3xl border border-fg/20 p-6">
              <span className="text-sm text-[#008080]">0{i + 1}</span>
              <h3 className="mb-2 mt-3 text-xl font-medium text-fg">{title}</h3>
              <p className="font-light leading-relaxed opacity-60">{text}</p>
            </FadeIn>
          ))}
        </ol>
      </section>

      {/* Your choice */}
      <section className={`bg-alt text-alt-fg ${pad}`}>
        <p className={eyebrow}>Your Business. Your Choice.</p>
        <SectionHeading className="mb-6">Pick One. Combine a Few. Or Leave It All to Us.</SectionHeading>
        <p className={intro}>
          Every business has different requirements, priorities and budgets. Choose an individual service, combine
          multiple solutions or explore our comprehensive packages. You have the flexibility to decide how much support
          you need, whenever you need it.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <GradientButton to="/packages">Explore Packages ↗</GradientButton>
          <GradientButton to="/contact">Customise My Services ↗</GradientButton>
        </div>
      </section>

      {/* Final CTA */}
      <section className={`bg-bg text-center ${pad}`}>
        <SectionHeading className="mb-6">
          Tell us where you are.
          <br />
          We'll help you get where you're going.
        </SectionHeading>
        <p className={`${intro} mb-10`}>
          Have a project in mind or unsure which service your business needs? Let's figure it out together.
        </p>
        <GradientButton to="/contact">Let's Talk ↗</GradientButton>
      </section>
    </>
  )
}
