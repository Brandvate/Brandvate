import { useEffect, useRef, useState } from 'react'
import BigNumber from '../components/common/BigNumber'
import GradientButton from '../components/common/GradientButton'
import RubberSpheres from '../components/particles/RubberSpheres'
import { services } from '../data/services'

// one-at-a-time scrolling is used only where a whole service fits on screen
const query = '(min-height: 300px)' // side by side on phones, tablets and desktops
const ballSize = 170 // your code's own value is 120; higher = bigger
const scrollPerService = 70 // % of screen height; lower = changes sooner

export default function ServiceScroller() {
  const section = useRef<HTMLElement>(null)
  const [pinned, setPinned] = useState(() => matchMedia(query).matches)
  const [active, setActive] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  // shrink the text on short screens so a whole service is always visible
  useEffect(() => {
    if (!pinned) return
    const fit = () => setScale(Math.min(1, box.current!.clientHeight / text.current!.offsetHeight))
    const observer = new ResizeObserver(fit)
    observer.observe(box.current!)
    observer.observe(text.current!)
    return () => observer.disconnect()
  }, [pinned])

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
      <div className={pinned ? 'sticky top-0 grid h-[100svh] grid-cols-2 grid-rows-1 gap-8 max-md:gap-2 px-10 max-md:px-3 pb-3 pt-20 max-md:pt-16' : 'px-5 py-12 sm:px-8'}>
        {/* left: text */}
        <div ref={box} className={pinned ? 'relative min-h-0' : ''}>
          <div
            ref={text}
            className={pinned ? 'absolute inset-x-0 top-1/2 grid' : 'mx-auto flex max-w-2xl flex-col gap-12'}
            style={pinned ? { transform: `translateY(-50%) scale(${scale})`, transformOrigin: 'left center' } : undefined}
          >
          {services.map(({ number, name, headline, description, includes, cta }, i) => (
            <article
              key={number}
              className={
                pinned
                  ? `flex flex-col items-start gap-2 transition-all duration-500 motion-reduce:transition-none [grid-area:1/1] [&_a]:!h-14 ${
                      i === active ? 'opacity-100' : `invisible opacity-0 ${i < active ? '-translate-y-8' : 'translate-y-8'}`
                    }`
                  : 'flex flex-col items-start gap-3'
              }
            >
              <div className="flex items-center gap-3">
                <BigNumber>{number}</BigNumber>
                <p className="text-xs max-md:text-[9px] uppercase tracking-widest text-[#008080]">{name}</p>
              </div>
              <h2 className="text-2xl max-md:text-[clamp(15px,4.4vw,24px)] font-semibold leading-tight xl:text-3xl">{headline}</h2>
              <p className="max-w-xl text-base max-md:text-[clamp(11px,3vw,16px)] font-light leading-snug opacity-70">{description}</p>
              <ul className="flex max-w-xl flex-wrap gap-1.5">
                {includes.map((item) => (
                  <li key={item} className="rounded-full border border-alt-fg/30 px-3 max-md:px-2 py-0.5 text-[11px] max-md:text-[9px] uppercase tracking-wider">
                    {item}
                  </li>
                ))}
              </ul>
              <GradientButton to="/contact">{cta}</GradientButton>
            </article>
          ))}
          </div>
        </div>

        {/* right: animation */}
        {pinned && (
          <div className="min-h-0">
            {/* original logos and colours; no box behind it */}
            <RubberSpheres background="transparent" dotSize={window.innerWidth < 1024 ? Math.round(window.innerWidth * 0.17) : ballSize} />
          </div>
        )}
      </div>
    </section>
  )
}
