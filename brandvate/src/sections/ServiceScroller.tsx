import { useEffect, useRef, useState } from 'react'
import BigNumber from '../components/common/BigNumber'
import GradientButton from '../components/common/GradientButton'
import RubberSpheres from '../components/particles/RubberSpheres'
import { services } from '../data/services'

// one-at-a-time scrolling is used only where a whole service fits on screen
const query = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'
const ballColors = ['#008080', '#00A3A3', '#7FD1D1', '#314158']
const scrollPerService = 70 // % of screen height; lower = changes sooner

export default function ServiceScroller() {
  const section = useRef<HTMLElement>(null)
  const [pinned, setPinned] = useState(() => matchMedia(query).matches)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const media = matchMedia(query)
    const update = () => setPinned(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!pinned) return
    const onScroll = () => {
      const { top, height } = section.current!.getBoundingClientRect()
      const progress = -top / (height - window.innerHeight)
      setActive(Math.max(0, Math.min(services.length - 1, Math.floor(progress * services.length))))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pinned])

  return (
    <section
      ref={section}
      id="service-list"
      className="rounded-t-[40px] bg-alt text-alt-fg md:rounded-t-[60px]"
      style={pinned ? { height: `${100 + services.length * scrollPerService}vh` } : undefined}
    >
      <div className={pinned ? 'sticky top-0 grid h-screen grid-cols-2 gap-8 px-10 pb-4 pt-24' : 'px-5 py-12 sm:px-8'}>
        {/* left: text */}
        <div className={pinned ? 'grid min-h-0 content-center' : 'mx-auto flex max-w-2xl flex-col gap-12'}>
          {services.map(({ number, name, headline, description, includes, cta }, i) => (
            <article
              key={number}
              className={
                pinned
                  ? `flex flex-col items-start gap-3 transition-all duration-500 [grid-area:1/1] ${
                      i === active ? 'opacity-100' : `invisible opacity-0 ${i < active ? '-translate-y-8' : 'translate-y-8'}`
                    }`
                  : 'flex flex-col items-start gap-3'
              }
            >
              <div className="flex items-center gap-3">
                <BigNumber>{number}</BigNumber>
                <p className="text-xs uppercase tracking-widest text-[#008080]">{name}</p>
              </div>
              <h2 className="text-2xl font-semibold leading-tight xl:text-3xl">{headline}</h2>
              <p className="max-w-xl text-base font-light leading-snug opacity-70">{description}</p>
              <ul className="flex max-w-xl flex-wrap gap-1.5">
                {includes.map((item) => (
                  <li key={item} className="rounded-full border border-alt-fg/30 px-3 py-0.5 text-[11px] uppercase tracking-wider">
                    {item}
                  </li>
                ))}
              </ul>
              <GradientButton to="/contact">{cta}</GradientButton>
            </article>
          ))}
        </div>

        {/* right: animation */}
        {pinned && (
          <div className="min-h-0">
            <RubberSpheres
              sourceMode="Colors"
              background="transparent"
              baseColor="#F0FFFF"
              balloonColors={ballColors}
              density={55}
              dotSize={115}
              field={{ spreadX: 90, spreadY: 100 }}
              motion={{ parallax: 0 }}
            />
          </div>
        )}
      </div>
    </section>
  )
}
