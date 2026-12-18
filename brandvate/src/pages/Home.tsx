import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import usePageTitle from '../hooks/usePageTitle'
import HeroSection from '../sections/HeroSection'
import ServiceCarousel from '../sections/ServiceCarousel'
import CaseStudies from '../sections/CaseStudies'
import PackagesSection from '../sections/PackagesSection'
import WhatIsBrandvate from '../sections/WhatIsBrandvate'
import ContactFaq from '../sections/ContactFaq'
import FinalCta from '../sections/FinalCta'

const ParticleField = lazy(() => import('../components/particles/ParticleField'))

gsap.registerPlugin(ScrollTrigger)
// the phone address bar showing/hiding must not recalculate pinned sections
ScrollTrigger.config({ ignoreMobileResize: true })

export default function Home() {
  usePageTitle()
  const lenis = useRef<Lenis>()
  const [showParticles, setShowParticles] = useState(false)

  useEffect(() => {
    // Load WebGL particles after main hero content has appeared
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (win.requestIdleCallback && win.cancelIdleCallback) {
      const id = win.requestIdleCallback(() => setShowParticles(true), { timeout: 600 })
      return () => win.cancelIdleCallback!(id)
    }
    const timer = window.setTimeout(() => setShowParticles(true), 200)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const smooth = new Lenis()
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

  return (
    <div className="relative bg-bg text-fg">
      <HeroSection />
            <ServiceCarousel />
      <CaseStudies />
      <PackagesSection />
      <WhatIsBrandvate />
      <div className="relative z-10">
        <ContactFaq />
      </div>
      <FinalCta />
      {showParticles && (
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      )}
    </div>
  )
}
