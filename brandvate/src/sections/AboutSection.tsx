import FadeIn from '../components/motion/FadeIn'
import AnimatedText from '../components/motion/AnimatedText'
import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'
import BigNumber from '../components/common/BigNumber'
import { aboutText, process } from '../data/about'

export default function AboutSection() {
  return (
    <section className="relative flex flex-col items-center justify-center gap-16 px-5 py-20 sm:gap-20 sm:px-8 md:gap-24 md:px-10">
      <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <SectionHeading>About us</SectionHeading>
        <AnimatedText
          text={aboutText}
          className="max-w-[640px] text-center font-medium leading-relaxed text-fg [font-size:clamp(1rem,2vw,1.35rem)]"
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {process.map(({ number, title, text }, i) => (
          <FadeIn key={number} delay={i * 0.1} className="flex flex-col gap-3 rounded-[30px] border-2 border-fg/20 p-6 text-fg sm:p-8">
            <span className="opacity-30">
              <BigNumber>{number}</BigNumber>
            </span>
            <h3 className="text-xl font-medium uppercase">{title}</h3>
            <p className="font-light leading-relaxed opacity-60">{text}</p>
          </FadeIn>
        ))}
      </div>

      <GradientButton to="/contact">Work With Us</GradientButton>
    </section>
  )
}
