import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { flow } from '../components/particles/ParticleField'
import LogoLoop from './LogoLoop'
const parts = [
  {
    name: 'Branding',
    text: 'We design distinctive logos and powerful brand identities that capture attention, build recognition, and leave a lasting impression.',
    tagline: 'Your vision. Your identity. Our creativity.',
  },
  {
    name: 'Website Building',
    text: 'From the first click to the final conversion, we design every detail with purpose. Beautiful, responsive, and built for performance, our websites grow with your business.',
    tagline: 'From Clicks to Customers.',
  },
  {
    name: 'SEO (Search Engine Optimization)',
    text: 'Stay ahead of competitors and evolving search algorithms. With technical SEO, structured data, and content optimisation, we strengthen your website’s authority and visibility to attract high-intent customers organically.',
    tagline: 'Be Seen. Be Searched. Be Chosen.',
  },
  {
    name: 'Marketing and Social Media Management',
    text: 'We plan, create, publish, and promote your content. From social media management and paid advertising to lead generation, remarketing, and campaign optimisation, we help your business grow beyond likes and followers.',
    tagline: 'We Handle the Feed. You Lead the Business.',
  },
]

export default function ServiceCarousel() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-part]')
      gsap.set(items.slice(1), { opacity: 0, y: 30 })
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${innerHeight * 4}`, pin: true, scrub: 1, invalidateOnRefresh: true },
        defaults: { ease: 'none' },
      })
      // each part: text fades out, the next fades in, and the particles change shape in between
      items.slice(1).forEach((item, i) => {
        const at = i * 2 + 1.5
        tl.to(items[i], { opacity: 0, y: -30, duration: 0.5 }, at)
          .to(flow, { svc: i + 1, duration: 1 }, at)
          .to(item, { opacity: 1, y: 0, duration: 0.5 }, at + 0.5)
      })
      tl.to({}, { duration: 1 }) // hold the last part
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} id="services" className="relative z-10 h-[100svh] overflow-hidden px-6 max-md:px-3 pt-28 max-md:pt-16 md:px-10">
      <div className="flex h-full flex-col justify-center gap-10 max-md:gap-5 pb-32 md:pb-36 ml-auto w-1/2">
        <h2 className="text-4xl max-md:text-[clamp(20px,6vw,36px)] font-semibold leading-none tracking-tight text-white md:text-5xl lg:text-6xl">
          <span className="text-[#008080]">Services we</span> provide
        </h2>

        <div className="grid">
          {parts.map(({ name, text, tagline }) => (
            <div key={name} data-part className="col-start-1 row-start-1">
              <h3 className="text-2xl max-md:text-[clamp(14px,4.2vw,24px)] max-md:break-words font-semibold text-white md:text-3xl">{name}</h3>
              <p className="mt-3 text-base max-md:text-[clamp(11px,3vw,16px)] font-light leading-relaxed text-white md:text-lg">{text}</p>
              <p className="mt-5 font-sans text-lg max-md:text-[clamp(12px,3.4vw,18px)] font-semibold text-[#008080] md:text-xl">{tagline}</p>
            </div>
          ))}
        </div>
      </div>
      <LogoLoop />
    </section>
  )
}
