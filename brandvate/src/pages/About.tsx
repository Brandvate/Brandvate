import usePageTitle from '../hooks/usePageTitle'
import JourneyGhost from '../components/about/JourneyGhost'
import BerylCap from '../components/about/BerylCap'
import FadeIn from '../components/motion/FadeIn'
import WordReveal, { teal } from '../components/motion/WordReveal'
import CrystalCard from '../components/common/CrystalCard'
import GlassCta from '../components/common/GlassCta'

const label = 'font-sans text-sm max-md:text-[10px] max-md:tracking-widest font-semibold uppercase tracking-[0.25em] text-[#008080]'

const reasons = [
  { title: 'Everything Under One Roof', text: 'From your first logo to your next marketing campaign, access all your digital services in one place.' },
  { title: 'A Deeper Understanding', text: 'We take the time to understand your business, so every creative and strategic decision reflects your goals.' },
  { title: 'Freedom to Choose', text: 'Need just a website? Only SEO? A complete marketing strategy? Choose individual services or build a package around your needs.' },
  { title: 'Consistency at Every Stage', text: 'Your branding, website, content and advertising work together to create a recognisable and consistent business identity.' },
]

export default function About() {
  usePageTitle('About')

  return (
    <div className="-mt-16 bg-black text-white md:-mt-20">
      {/* 01 hero */}
      <section className="px-6 max-md:px-3 pb-0 pt-24 md:px-10">
        <div className="mx-auto grid max-w-6xl items-center gap-8 max-md:gap-3 grid-cols-2">
          <div>
          <p className={label}>The idea behind Brandvate</p>
          <WordReveal
            text="Every business has a vision. We help it take shape."
            highlight={['vision', 'take', 'shape']}
            className="mt-6 font-sans text-3xl max-md:text-[clamp(18px,5.6vw,30px)] font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
          />
          <FadeIn delay={0.2}>
            <p className="mt-10 max-w-2xl text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-white">
              Brandvate is a creative and digital marketing agency bringing branding, technology and marketing together to help businesses
              establish their identity, strengthen their presence and grow at every stage.
            </p>
          </FadeIn>
          </div>
          <div className="min-w-0 h-72 md:h-[360px]">
            <BerylCap legend="Brandvate" />
          </div>
        </div>
      </section>

      {/* 02 why Brandvate exists */}
      <section className="px-6 max-md:px-3 py-12 md:px-10 md:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-0">
          <FadeIn className="min-w-0 pr-3 md:pr-16">
            <p className={label}>Our purpose</p>
            <h2 className="mt-6 font-sans text-2xl max-md:text-[clamp(14px,4vw,24px)] font-semibold leading-tight text-white md:text-3xl">
              “Building a business is complicated enough. Growing it shouldn’t have to be.”
            </h2>
            <p className="mt-8 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-white">
              Finding a designer, hiring a developer, searching for an SEO specialist and managing a marketing agency can quickly become
              overwhelming. Brandvate brings these services together, giving businesses one place to turn throughout their journey.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="min-w-0 border-l border-white/15 pl-3 md:pl-16">
            <p className={label}>Our approach</p>
            <h2 className="mt-6 font-sans text-2xl max-md:text-[clamp(14px,4vw,24px)] font-semibold leading-tight text-white md:text-3xl">
              The better we understand your business, the better we can help it grow.
            </h2>
            <p className="mt-8 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-white">
              Working with you across different stages allows us to understand your audience, challenges, ambitions and industry more deeply.
              Every insight we gain helps us make better decisions for what comes next.
            </p>
            <p className={`mt-6 font-sans text-xl font-semibold ${teal}`}>One team. One understanding. One shared vision.</p>
            <div className="mt-2 md:-ml-16">
              <GlassCta to="/contact">Let’s Connect</GlassCta>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 03 what makes us different */}
      <section className="px-6 max-md:px-3 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <p className={label}>What makes us different</p>
          </FadeIn>
          <div className="mt-10 grid grid-cols-2 gap-6 max-md:gap-3">
            {reasons.map(({ title, text }, i) => (
              <FadeIn key={title} delay={(i % 2) * 0.12}>
                <CrystalCard className="h-full max-md:!p-3">
                  <span className="font-sans text-sm font-semibold tracking-widest text-[#008080]">0{i + 1}</span>
                  <h3 className="mt-4 font-sans text-xl max-md:text-sm font-semibold text-white md:text-lg">{title}</h3>
                  <p className="mt-4 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-white">{text}</p>
                </CrystalCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 04 your journey */}
      <JourneyGhost />

      {/* 05 philosophy */}
      <section className="px-6 max-md:px-3 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className={label}>Our philosophy</p>
          <WordReveal
            text="Your business evolves. So should your digital presence."
            highlight={['evolves', 'digital', 'presence']}
            className="mt-6 font-sans text-3xl max-md:text-[clamp(18px,5.6vw,30px)] font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
          />
          <FadeIn>
            <p className="mt-12 max-w-3xl text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-white">
              Every business moves at its own pace. Some are taking their first step, others are ready to expand, and some simply need the
              right expertise to move forward. Wherever you are in your journey, Brandvate adapts to what your business needs today and where
              you want it to be tomorrow.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 06 closing CTA */}
      <section className="px-6 pb-20 pt-8 text-center md:px-10">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center">
          <h2 className="font-sans text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
            Where are you in your <span className={teal}>journey?</span>
          </h2>
          <p className="mt-8 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-white">
            Starting something new? Rebuilding your brand? Looking to reach more customers? Let’s figure out your next step together.
          </p>
          <div className="mt-6">
            <GlassCta to="/contact">Let’s Build Together</GlassCta>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}
