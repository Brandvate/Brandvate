import FadeIn from '../components/motion/FadeIn'
import AnimatedText from '../components/motion/AnimatedText'
import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'

const asset = (file: string) =>
  `https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/${file}`

const decorations = [
  {
    src: asset('moon_icon.11395d36.png'),
    delay: 0.1,
    x: -80,
    className: 'left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]',
  },
  {
    src: asset('p59_1.4659672e.png'),
    delay: 0.25,
    x: -80,
    className: 'bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]',
  },
  {
    src: asset('lego_icon-1.703bb594.png'),
    delay: 0.15,
    x: 80,
    className: 'right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]',
  },
  {
    src: asset('Group_134-1.2e04f3ce.png'),
    delay: 0.3,
    x: 80,
    className: 'bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]',
  },
]

const aboutText =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"

export default function AboutSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center gap-16 px-5 py-20 sm:gap-20 sm:px-8 md:gap-24 md:px-10">
      {decorations.map(({ src, delay, x, className }) => (
        <FadeIn key={src} delay={delay} x={x} y={0} duration={0.9} className={`absolute ${className}`}>
          <img src={src} alt="" className="w-full" />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <SectionHeading>About me</SectionHeading>
        <AnimatedText
          text={aboutText}
          className="max-w-[560px] text-center font-medium leading-relaxed text-fg [font-size:clamp(1rem,2vw,1.35rem)]"
        />
      </div>

      <div className="relative z-10">
        <GradientButton to="/contact">Contact Me</GradientButton>
      </div>
    </section>
  )
}
