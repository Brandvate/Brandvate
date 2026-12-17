import GradientButton from '../components/common/GradientButton'
import { site } from '../data/site'

const accent = 'font-extrabold italic text-white'

export default function HeroSection() {
  return (
    <section id="hero" className="relative z-10 flex min-h-[100svh] flex-col justify-between px-6 pb-12 pt-20 md:px-10">
      <div className="max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-widest text-white/70">Creative design studio and performance marketing agency</p>
        <h1 className="text-3xl max-[380px]:text-2xl font-semibold leading-[1.05] tracking-tight text-[#008080] sm:text-4xl lg:text-5xl">
          High-Craft Design. <em className={accent}>Ruthless Performance Marketing.</em>
        </h1>
      </div>
      <div className="ml-auto flex max-w-sm flex-col items-end gap-4 text-right">
        <p className="text-base font-light leading-relaxed text-white md:text-xl">{site.tagline}</p>
        <GradientButton to="/contact">Get a Free Growth Audit</GradientButton>
        <GradientButton to="/projects">See Verified Results</GradientButton>
        <p className="text-xs text-white/70">Top search rankings · ₹32–₹105 per lead · +130.6% growth in profile views</p>
      </div>
    </section>
  )
}
