import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import BigNumber from '../components/common/BigNumber'
import RubberSpheres from '../components/particles/RubberSpheres'
import { services } from '../data/services'
import { ROW_ONE, ROW_TWO } from '../data/toolLogos'

// one-at-a-time scrolling is used only where a whole service fits on screen
const query = '(min-height: 300px)' // side by side on phones, tablets and desktops
const ballSize = 210 // your code's own value is 120; higher = bigger
const scrollPerService = 140 // % of screen height each service stays; higher = more scrolling before it changes

// the 22 tool logos come from the same data as the logo loop: brand-coloured ball, logo drawn on it as SVG
const logoImages = [...ROW_ONE, ...ROW_TWO].map(({ c, p }) => {
  const ball = c === '#FFFFFF' || c === '#E6E6E6' ? '#111111' : c // white brands get a black ball
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(ball.slice(i, i + 2), 16))
  const fill = r * 0.299 + g * 0.587 + b * 0.114 > 170 ? '#111111' : '#ffffff' // dark logo on light balls
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 24 24"><path fill="${fill}" d="${p}"/></svg>`
  return { fit: 'Contain' as const, image: { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` }, offsetX: 0, offsetY: 0, color: ball }
})

export default function ServiceScroller() {
  const section = useRef<HTMLElement>(null)
  const [pinned, setPinned] = useState(() => matchMedia(query).matches)
  const [active, setActive] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [ballTop, setBallTop] = useState(0)

  // keep the balls below the heading: their layer starts where the columns start
  useEffect(() => {
    if (!pinned) return
    const place = () => {
      const row = text.current!.querySelectorAll<HTMLElement>('[data-cols]')[active]
      const top = row.getBoundingClientRect().top - box.current!.parentElement!.getBoundingClientRect().top
      setBallTop(Math.max(0, Math.round(top)))
    }
    const timer = window.setTimeout(place, 550) // after the slide-in has finished
    window.addEventListener('resize', place)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', place)
    }
  }, [pinned, active, scale])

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
      className="rounded-t-[40px] bg-white text-alt-fg md:rounded-t-[60px]"
      style={pinned ? { height: `${100 + services.length * scrollPerService}vh` } : undefined}
    >
      <div className={pinned ? 'sticky top-0 grid h-[100svh] grid-cols-1 grid-rows-1 px-10 max-md:px-4 pb-3 pt-20 max-md:pt-16 max-md:pb-16 md:pb-10' : 'px-5 py-12 sm:px-8'}>
        {/* animation: full-size layer behind the text; balls rest in the middle and spread across the screen on hover */}
        {pinned && (
          <div className="absolute inset-x-0 bottom-0 z-0 max-md:opacity-25" style={{ top: ballTop, transform: 'translateY(60px)' }}>
            <RubberSpheres
              background="transparent"
              colorMode="Single"
              balloonColor="#ffffff"
              anchorX={0}
              density={window.innerWidth < 768 ? 40 : 72}
              dotSize={window.innerWidth < 1024 ? Math.round(window.innerWidth * 0.17) : Math.min(ballSize, Math.round(window.innerHeight * 0.34))}
              images={logoImages}
            />
          </div>
        )}

        {/* text sits above the animation */}
        <div ref={box} className={pinned ? 'relative z-10 min-h-0' : ''}>
          <div
            ref={text}
            className={pinned ? 'absolute inset-x-0 top-1/2 grid' : 'mx-auto flex max-w-6xl flex-col gap-16'}
            style={pinned ? { transform: `translateY(-50%) scale(${scale})`, transformOrigin: 'center', minHeight: '100%' } : undefined}
          >
            {services.map(({ number, slug, name, headline, description, includes, focusKey, cta }, i) => (
              <article
                key={number}
                className={
                  pinned
                    ? `flex flex-col items-center justify-center gap-[5svh] max-md:gap-3 transition-all duration-500 motion-reduce:transition-none [grid-area:1/1] ${
                        i === active ? 'opacity-100' : `invisible opacity-0 ${i < active ? '-translate-y-8' : 'translate-y-8'}`
                      }`
                    : 'flex flex-col items-center gap-5'
                }
              >
                {/* number + name, then the headline, both centred */}
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="flex items-center gap-3">
                    <BigNumber>{number}</BigNumber>
                    <p className="text-sm max-md:text-[10px] uppercase tracking-widest text-accent">{name}</p>
                  </div>
                  <h2 className="font-semibold text-alt-fg">{headline}</h2>
                </div>

                {/* description | balls | list */}
                <div data-cols className="grid w-full flex-1 grid-cols-1 items-center gap-4 md:grid-cols-[1fr_1fr_1fr] md:gap-0">
                  <div className="flex flex-col items-center gap-4 max-md:gap-2 md:items-start md:self-stretch md:justify-center md:pr-8">
                    <p className="text-base max-md:text-center max-md:text-[13px] font-light leading-relaxed max-md:leading-snug text-alt-fg/90">{description}</p>
                    <Link
                      to={`/contact?focus=${focusKey}`}
                      className="inline-flex h-12 w-[260px] max-md:h-10 max-md:w-[220px] items-center justify-center rounded-full border-2 border-accent bg-bg font-head text-sm font-semibold text-fg transition hover:-translate-y-0.5"
                    >
                      {cta}
                    </Link>
                    <Link
                      to={`/services/${slug}`}
                      className="inline-flex items-center gap-1.5 font-head text-xs font-semibold uppercase tracking-[0.16em] text-alt-fg transition-colors hover:text-accent"
                    >
                      View Service Page
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>

                  {/* left open so the balls show through */}
                  <div aria-hidden="true" className="max-md:hidden" />

                  <ul className="grid gap-x-3 gap-y-3 max-md:grid-cols-2 max-md:gap-y-1 md:self-stretch md:content-center md:pl-8">
                    {includes.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 font-sans uppercase tracking-wide text-alt-fg">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
