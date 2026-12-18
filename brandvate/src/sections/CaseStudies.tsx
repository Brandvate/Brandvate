import FadeIn from '../components/motion/FadeIn'
import WordReveal from '../components/motion/WordReveal'
import GradientButton from '../components/common/GradientButton'
import NewtonCradle from '../components/particles/NewtonCradle'

export default function CaseStudies() {
  return (
    <section id="cases" className="relative z-10 flex min-h-[100svh] items-center bg-bg px-6 max-md:px-3 py-24 max-md:py-16 md:px-10">
      {/* two columns on every screen size, so the animation stays on the right on phones too */}
      <div className="grid w-full grid-cols-2 items-center gap-12 max-md:gap-3">
        {/* left: text + CTA */}
        <FadeIn className="min-w-0">
          <h2 className="text-4xl max-md:text-[clamp(18px,5.4vw,36px)] font-semibold leading-[1.05] tracking-tight text-accent md:text-5xl lg:text-6xl">
            Ideas in Motion. <span className="text-fg">Impact in Action.</span>
          </h2>
          <WordReveal
            text="We don’t just create campaigns, design websites, or build brands. We create experiences that make people stop, think, and take action. Every project is a combination of bold ideas, thoughtful strategies, and creative execution, turning business ambitions into meaningful digital impact."
            className="mt-6 max-md:mt-3 max-w-xl text-base max-md:text-[clamp(10px,2.8vw,16px)] font-light leading-relaxed text-fg md:text-lg"
          />
          <div className="mt-6 max-md:mt-3">
            <GradientButton to="/projects">View projects</GradientButton>
          </div>
        </FadeIn>

        {/* right: animation, same spot on every device */}
        <FadeIn delay={0.2} className="h-[55vh] min-h-[260px] min-w-0 md:h-[70vh]">
          <NewtonCradle background="transparent" distance={12} style={{ minWidth: 0, minHeight: 0 }} />
        </FadeIn>
      </div>
    </section>
  )
}
