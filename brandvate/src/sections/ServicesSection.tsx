import { Link } from 'react-router-dom'
import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'
import FinalCta from './FinalCta'
import ServiceScroller from './ServiceScroller'

const steps = [
  { title: 'Discover', text: 'We understand your business, audience, challenges and ambitions.' },
  { title: 'Strategise', text: 'We identify the right services and create a plan around your goals.' },
  { title: 'Create', text: 'We bring your vision to life through design, development and content.' },
  { title: 'Launch', text: 'We introduce your brand, website or campaigns to the right audience.' },
  { title: 'Optimise', text: 'We monitor performance, identify opportunities and refine our approach.' },
]

const pad = 'px-5 py-12 sm:px-8 md:px-10 md:py-16'
const eyebrow = 'mb-4 text-center text-xs uppercase tracking-widest opacity-60'
const intro = 'mx-auto max-w-2xl text-center text-base font-light leading-relaxed opacity-70 md:text-lg'

export default function ServicesSection() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bg px-5 pb-12 pt-6 text-center sm:px-8 md:px-10 md:pt-10">
        <FadeIn>
          <p className={eyebrow}>Our Services</p>
          <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-accent sm:text-5xl lg:text-6xl">
            Everything Your Business Needs. All in One Place.
          </h1>
          <p className={`${intro} mb-10`}>
            From creating your brand's identity to expanding its digital reach, we bring creativity, technology and
            marketing together. Whether you're starting from scratch, strengthening your existing presence or looking
            for a specific service, Brandvate has you covered.
          </p>
          <GradientButton onClick={() => document.getElementById('service-list')?.scrollIntoView({ behavior: 'smooth' })}>
            Explore Our Services
          </GradientButton>
        </FadeIn>
      </section>

      {/* Services */}
      <ServiceScroller />

      {/* How we work */}
      <section className={`bg-bg ${pad}`}>
        <FadeIn as="p" className={eyebrow}>How We Work</FadeIn>
        <SectionHeading className="mb-12 md:mb-16">From Understanding to Execution.</SectionHeading>
        <ol className="mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible">
          {steps.map(({ title, text }, i) => (
            <FadeIn as="li" key={title} delay={i * 0.1} className="max-lg:w-[60%] max-lg:shrink-0 max-lg:snap-center md:max-lg:w-[32%] rounded-3xl crystal p-6">
              <span className="text-sm text-accent">0{i + 1}</span>
              <h3 className="mb-2 mt-3 text-xl font-medium text-fg">{title}</h3>
              <p className="font-light leading-relaxed opacity-60">{text}</p>
            </FadeIn>
          ))}
        </ol>
      </section>

      {/* Your choice */}
      <section className={`bg-white text-alt-fg ${pad}`}>
        <FadeIn as="p" className={`${eyebrow} text-alt-fg`}>Your Business. Your Choice.</FadeIn>
        <SectionHeading className="mb-6">Pick One. Combine a Few. Or Leave It All to Us.</SectionHeading>
        <FadeIn as="p" className={`${intro} text-alt-fg`}>
          Every business has different requirements, priorities and budgets. Choose an individual service, combine
          multiple solutions or explore our comprehensive packages. You have the flexibility to decide how much support
          you need, whenever you need it.
        </FadeIn>
        <FadeIn delay={0.1} className="mt-10 flex flex-wrap justify-center gap-4">
                   <Link to="/packages" className="inline-flex h-12 w-[260px] max-md:h-10 max-md:w-[220px] items-center justify-center rounded-full border-2 border-accent bg-bg font-head text-sm font-semibold text-fg transition hover:-translate-y-0.5">Explore Packages</Link>
          <Link to="/contact" className="inline-flex h-12 w-[260px] max-md:h-10 max-md:w-[220px] items-center justify-center rounded-full border-2 border-accent bg-bg font-head text-sm font-semibold text-fg transition hover:-translate-y-0.5">Customise My Services</Link>
        </FadeIn>
      </section>

      {/* Final CTA */}
      <FinalCta />
    </>
  )
}
