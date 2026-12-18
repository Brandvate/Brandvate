import FadeIn from '../components/motion/FadeIn'
import GradientButton from '../components/common/GradientButton'
import { site } from '../data/site'

const accent = 'font-extrabold italic text-fg'

export default function HeroSection() {
  return (
    <section id="hero" className="relative z-10 flex min-h-[100svh] flex-col justify-between px-6 pb-12 pt-24 md:px-10 md:pt-28">
      <FadeIn className="max-w-2xl">
        <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-body">
          CREATIVE DESIGN STUDIO + PERFORMANCE MARKETING AGENCY
        </p>
        <h1 className="text-3xl max-[380px]:text-2xl font-semibold leading-[1.05] tracking-tight text-accent sm:text-4xl lg:text-5xl">
          High-Craft Design. <em className={accent}>Ruthless Performance Marketing.</em>
        </h1>
      </FadeIn>
      <FadeIn delay={0.2} className="ml-auto flex max-w-sm flex-col items-end gap-4 text-right">
        <p className="text-base font-light leading-relaxed text-fg md:text-xl">{site.tagline}</p>
        <GradientButton to="/contact">Get a Free Growth Audit</GradientButton>
        <GradientButton to="/projects">See Verified Results</GradientButton>
      </FadeIn>
    </section>
  )
}
