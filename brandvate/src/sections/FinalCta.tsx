import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'

export default function FinalCta() {
  return (
    <section className="relative z-10 bg-bg px-5 py-20 text-center sm:px-8 sm:py-24 md:px-10 md:py-28">
      <SectionHeading className="mb-6">
        Tell us where you are.
        <br />
        We'll help you get where you're going.
      </SectionHeading>
      <FadeIn as="p" className="mx-auto mb-10 max-w-2xl text-center text-base font-light leading-relaxed opacity-70 md:text-lg">
        Have a project in mind or unsure which service your business needs? Let's figure it out together.
      </FadeIn>
      <FadeIn delay={0.1}>
        <GradientButton to="/contact">Let's Talk</GradientButton>
      </FadeIn>
    </section>
  )
}
