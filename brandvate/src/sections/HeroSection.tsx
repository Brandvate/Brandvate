import FadeIn from '../components/motion/FadeIn'
import Magnet from '../components/motion/Magnet'
import GradientButton from '../components/common/GradientButton'

const portrait =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png'

export default function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col pt-16 md:pt-20" style={{ overflowX: 'clip' }}>
      <div className="overflow-hidden">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading mt-6 w-full whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[15vw] md:-mt-5 md:text-[16vw] lg:text-[17.5vw]"
        >
          Hi, i&apos;m jack
        </FadeIn>
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6}>
          <Magnet padding={150} strength={3}>
            <img src={portrait} alt="Jack" className="w-full" />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-40 md:px-10 xl:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-fg [font-size:clamp(0.75rem,1.4vw,1.5rem)] sm:max-w-[220px] md:max-w-[260px]"
        >
          a 3d creator driven by crafting striking and unforgettable projects
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <GradientButton to="/contact">Contact Me</GradientButton>
        </FadeIn>
      </div>
    </section>
  )
}
