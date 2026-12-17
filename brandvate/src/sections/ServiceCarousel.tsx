import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { flow } from '../components/particles/flow'
import { services } from '../data/services'
import LogoLoop from './LogoLoop'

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
      <div className="ml-auto flex h-full w-1/2 flex-col justify-center gap-10 pb-32 max-md:gap-5 md:pb-36">
        <h2 className="text-4xl max-md:text-[clamp(20px,6vw,36px)] font-semibold leading-none tracking-tight text-fg md:text-5xl lg:text-6xl">
          <span className="text-accent">Services we</span> provide
        </h2>

        <div className="grid">
          {services.map(({ slug, name, description, tagline }) => (
            <div key={slug} data-part className="col-start-1 row-start-1">
              <h3 className="text-2xl max-md:text-[clamp(14px,4.2vw,24px)] max-md:break-words font-semibold text-fg md:text-3xl">{name}</h3>
              <p className="mt-3 text-base max-md:text-[clamp(11px,3vw,16px)] font-light leading-relaxed text-fg md:text-lg">{description}</p>
              <p className="mt-4 font-sans text-lg max-md:text-[clamp(12px,3.4vw,18px)] font-semibold text-accent md:text-xl">{tagline}</p>
              <Link
                to={`/services/${slug}`}
                className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-fg transition-colors hover:text-accent"
              >
                Explore {name}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
      <LogoLoop />
    </section>
  )
}
