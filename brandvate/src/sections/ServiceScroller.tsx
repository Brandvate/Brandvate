import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import BigNumber from '../components/common/BigNumber'
import GradientButton from '../components/common/GradientButton'
import RubberSpheres from '../components/particles/RubberSpheres'
import { services } from '../data/services'
import { ROW_ONE, ROW_TWO } from '../data/toolLogos'

// one-at-a-time scrolling is used only where a whole service fits on screen
const query = '(min-height: 300px)' // side by side on phones, tablets and desktops
const ballSize = 170 // your code's own value is 120; higher = bigger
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
      <div className={pinned ? 'sticky top-0 grid h-[100svh] grid-cols-2 grid-rows-1 gap-8 max-md:gap-2 px-10 max-md:px-3 pb-3 pt-20 max-md:pt-16' : 'px-5 py-12 sm:px-8'}>
        {/* animation: full-size layer behind the text; balls rest in the right half and spread across the screen on hover */}
        {pinned && (
          <div className="absolute inset-0 z-0">
            <RubberSpheres
              background="transparent"
              colorMode="Single"
              balloonColor="#ffffff"
              anchorX={0.5}
              density={window.innerWidth < 768 ? 22 : 44}
              dotSize={window.innerWidth < 1024 ? Math.round(window.innerWidth * 0.17) : ballSize}
              images={logoImages}
            />
          </div>
        )}

        {/* left: text (sits above the animation) */}
        <div ref={box} className={pinned ? 'relative z-10 min-h-0' : ''}>
          <div
            ref={text}
            className={pinned ? 'absolute inset-x-0 top-1/2 grid' : 'mx-auto flex max-w-2xl flex-col gap-12'}
            style={pinned ? { transform: `translateY(-50%) scale(${scale})`, transformOrigin: 'left center' } : undefined}
          >
            {services.map(({ number, slug, name, headline, description, includes, focusKey, cta }, i) => (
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
                  <p className="text-xs max-md:text-[9px] uppercase tracking-widest text-accent">{name}</p>
                </div>
                <h2 className="text-2xl max-md:text-[clamp(15px,4.4vw,24px)] font-semibold leading-tight text-alt-fg xl:text-3xl">{headline}</h2>
                <p className="max-w-xl text-base max-md:text-[clamp(11px,3vw,16px)] font-light leading-snug text-alt-fg/80">{description}</p>
                <ul className="flex max-w-xl flex-col gap-1">
                  {includes.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs max-md:text-[10px] uppercase tracking-wider text-alt-fg">
                      <span className="h-px w-4 shrink-0 bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <GradientButton to={`/contact?focus=${focusKey}`}>{cta}</GradientButton>
                  <Link
                    to={`/services/${slug}`}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-alt-fg/80 transition-colors hover:text-accent"
                  >
                    View Service Page
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
