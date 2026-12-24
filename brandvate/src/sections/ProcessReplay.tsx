import { useEffect, useRef, useState } from 'react'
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

const H = 130

function RelayDiagram({ steps }: { steps: { title: string; text: string }[] }) {
  const [active, setActive] = useState(0)
  const [w, setW] = useState(0)
  const [ys, setYs] = useState<number[]>([])
  const box = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const pulse = useRef<SVGPathElement>(null)
  const sidePulse = useRef<SVGPathElement>(null)
  const hub = useRef<SVGSVGElement>(null)

  // runs on its own, with no pause on hover or click
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % steps.length), 1800)
    return () => clearInterval(id)
  }, [steps.length])

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      setW(box.current!.clientWidth)
      // phones: where each stacked card's middle sits
      setYs(Array.from(list.current!.children as HTMLCollectionOf<HTMLElement>, (li) => li.offsetTop + li.offsetHeight / 2))
    })
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    for (const path of [pulse.current, sidePulse.current]) {
      path?.animate([{ strokeDashoffset: 0.25 }, { strokeDashoffset: -1 }], { duration: 900, easing: 'ease-in-out', fill: 'forwards' })
    }
    hub.current?.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(90deg)' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }, [active, w, ys])

  const wire = (i: number) => {
    const x = ((i + 0.5) * w) / steps.length
    return `M${w / 2} 0 C${w / 2} ${H * 0.65} ${x} ${H * 0.35} ${x} ${H}`
  }

  // phones: down the left side, then turn into the card
  const side = (i: number) => {
    const y = ys[i] ?? 24
    return `M24 0 V${y - 16} Q24 ${y} 40 ${y} H48`
  }

  return (
    <div ref={box} className="mx-auto max-w-7xl max-lg:-mb-2 max-lg:-mt-6">
      <div className="hidden lg:block" aria-hidden="true">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-accent/50 bg-card text-accent">
          <svg ref={hub} viewBox="0 0 28 28" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2">
            {[0, 90, 180, 270].map((angle) => (
              <path key={angle} d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z" transform={`rotate(${angle} 14 14)`} />
            ))}
          </svg>
        </div>
        <svg width="100%" height={H} viewBox={`0 0 ${w || 1} ${H}`} fill="none" className="block">
          {steps.map(({ title }, i) => (
            <path key={title} d={wire(i)} className="stroke-fg/15" strokeWidth="1.5" />
          ))}
          <path d={wire(active)} className="stroke-accent/60" strokeWidth="2" />
          <path ref={pulse} d={wire(active)} pathLength="1" stroke="#FFF4CF" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="0.25 2" strokeDashoffset="0.25" />
        </svg>
      </div>

      <div className="mb-0 grid h-12 w-12 place-items-center rounded-2xl border border-accent/50 bg-card text-accent lg:hidden" aria-hidden="true">
        <svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
          {[0, 90, 180, 270].map((angle) => (
            <path key={angle} d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z" transform={`rotate(${angle} 14 14)`} />
          ))}
        </svg>
      </div>

      <div className="relative">
      <svg className="absolute left-0 top-0 h-full w-12 lg:hidden" fill="none" aria-hidden="true">
        {steps.map(({ title }, i) => (
          <path key={title} d={side(i)} className="stroke-fg/15" strokeWidth="1.5" />
        ))}
        <path d={side(active)} className="stroke-accent/60" strokeWidth="2" />
        <path ref={sidePulse} d={side(active)} pathLength="1" stroke="#FFF4CF" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="0.25 2" strokeDashoffset="0.25" />
      </svg>
      <ul ref={list} className="relative flex flex-col gap-2 pl-12 pt-3 lg:grid lg:grid-cols-5 lg:gap-0 lg:pl-0 lg:pt-0">
        {steps.map(({ title, text }, i) => (
          <li key={title} className="lg:px-2">
            <div className={`relative h-full rounded-2xl border px-4 py-2.5 lg:rounded-3xl lg:p-6 transition-colors duration-500 ${i === active ? 'border-accent bg-accent/10' : 'border-line bg-card'}`}>
              {i === active && <span className="absolute right-4 top-4 h-2 lg:right-6 lg:top-6 w-2 rounded-full bg-accent" />}
              <span className="text-xs font-semibold text-accent lg:text-sm">0{i + 1}</span>
              <h3 className={`text-base lg:mb-2 lg:mt-3 lg:text-xl font-medium ${i === active ? 'text-accent' : 'text-fg'}`}>{title}</h3>
              <p className="text-xs leading-snug lg:text-sm lg:leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

export default function ProcessReplay() {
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
        <RelayDiagram steps={steps} />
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
