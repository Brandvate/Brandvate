import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import usePageTitle from '../hooks/usePageTitle'
import ParticleField from '../components/particles/ParticleField'
import Loader from '../sections/Loader'
import HeroSection from '../sections/HeroSection'
import ServiceCarousel from '../sections/ServiceCarousel'
import LogoLoop from '../sections/LogoLoop'
import CaseStudies from '../sections/CaseStudies'
import PackagesSection from '../sections/PackagesSection'
import WhatIsBrandvate from '../sections/WhatIsBrandvate'
import GlassCta from '../components/common/GlassCta'

gsap.registerPlugin(ScrollTrigger)
// the phone address bar showing/hiding must not recalculate pinned sections
ScrollTrigger.config({ ignoreMobileResize: true })

export default function Home() {
  usePageTitle()
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])
  const lenis = useRef<Lenis>()

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const smooth = new Lenis()
    smooth.stop()
    smooth.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => smooth.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    lenis.current = smooth
    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      smooth.destroy()
      lenis.current = undefined
    }
  }, [])

  useEffect(() => {
    if (ready) lenis.current?.start()
  }, [ready])

  return (
    <div className="relative bg-black text-white">
      <Loader onDone={onDone} />
      <HeroSection />
      <ServiceCarousel />
      <LogoLoop />
      <CaseStudies />
      <PackagesSection />
      <WhatIsBrandvate />
      <section className="relative z-10 flex flex-col items-center bg-black px-6 py-16 text-center md:py-24">
        <h2 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">Have an idea?</h2>
        <GlassCta to="/contact">Contact Us</GlassCta>
      </section>
      <ParticleField ready={ready} />
    </div>
  )
}
