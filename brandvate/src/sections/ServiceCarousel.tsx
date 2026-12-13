import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { flow } from '../components/particles/ParticleField'
import { services } from '../data/services'

export default function ServiceCarousel() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-word]', { opacity: 1 })
        return
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${innerHeight * 3.5}`, pin: true, scrub: 1, invalidateOnRefresh: true },
        defaults: { ease: 'none' },
      })
      // reveal services 1-2, shape shifts, reveal services 3-4, shape shifts again
      const reveal = (i: number, at: number) => {
        const words = gsap.utils.toArray<HTMLElement>(`[data-s="${i}"] [data-word]`)
        tl.to(words, { opacity: 1, duration: 0.2, stagger: 0.8 / words.length }, at)
      }
      reveal(0, 0)
      reveal(1, 1)
      tl.to(flow, { svc: 1, duration: 0.8 }, 2)
      reveal(2, 2.8)
      reveal(3, 3.8)
      tl.to(flow, { svc: 2, duration: 0.8 }, 4.8)
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} id="services" className="relative z-10 h-screen overflow-hidden px-6 pt-28 md:px-10">
      <div className="flex h-full flex-col justify-center gap-8 pb-12 md:ml-auto md:w-1/2">
        <h2 className="text-4xl font-semibold leading-none tracking-tight text-white md:text-5xl lg:text-6xl">
          <span className="text-[#008080]">Services we</span> provide
        </h2>

        <div className="flex flex-col gap-5">
          {services.map(({ name, description }, i) => (
            <div key={name} data-s={i}>
              <h3 className="text-xl font-semibold text-white md:text-2xl">{name}</h3>
              <p className="mt-1 text-sm font-light leading-relaxed text-white md:text-base">
                {description.split(' ').map((word, k) => (
                  <span key={k} data-word className="opacity-20">{word} </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
