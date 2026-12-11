import FadeIn from '../components/motion/FadeIn'
import Magnet from '../components/motion/Magnet'
import GradientButton from '../components/common/GradientButton'
import { site } from '../data/site'

export default function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col pt-16 md:pt-20" style={{ overflowX: 'clip' }}>
      <div className="overflow-hidden">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[15vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[16vw] md:-mt-5 lg:text-[15vw]"
        >
          {site.name}
        </FadeIn>
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 w-[220px] -translate-x-1/2 -translate-y-1/2 sm:w-[300px] md:w-[380px] lg:w-[440px]">
        <FadeIn delay={0.6}>
          <Magnet padding={150} strength={3}>
            <div className="brand-orb aspect-square w-full rounded-full" />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-40 md:px-10 xl:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[180px] font-light uppercase leading-snug tracking-wide text-fg [font-size:clamp(0.75rem,1.2vw,1.25rem)] sm:max-w-[260px] md:max-w-[300px]"
        >
          {site.tagline}
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <GradientButton to="/contact">Get a Free Quote</GradientButton>
        </FadeIn>
      </div>
    </section>
  )
}
