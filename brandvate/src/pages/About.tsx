import usePageTitle from '../hooks/usePageTitle'
import JourneyGhost from '../components/about/JourneyGhost'
import BerylCap from '../components/about/BerylCap'
import FadeIn from '../components/motion/FadeIn'
import WordReveal, { accent } from '../components/motion/WordReveal'
import CrystalCard from '../components/common/CrystalCard'
import GlassCta from '../components/common/GlassCta'

const label = 'font-sans text-sm max-md:text-[10px] max-md:tracking-widest font-semibold uppercase tracking-[0.25em] text-accent'

const pillars = [
  {
    title: 'Design Meets Pipeline',
    text: 'Brand identity, websites, SEO/AIO and Meta & Google Ads engineered as one connected acquisition system.',
  },
  {
    title: 'Built for Global Markets',
    text: 'Headquartered in Hyderabad, partnering with ambitious startups and growth teams across India, the US, UK, UAE and Europe.',
  },
  {
    title: 'Zero Vanity Metrics',
    text: 'We measure work by Google & AI search rankings, qualified lead volume, cost per lead and booked revenue.',
  },
  {
    title: 'Flexible Engagement',
    text: 'Start with a single website or lead campaign, or plug in our full-stack creative and growth team as you scale.',
  },
]

export default function About() {
  usePageTitle('About')

  return (
    <div className="-mt-20 bg-bg text-fg md:-mt-24">
      {/* 01 hero */}
      <section className="px-6 max-md:px-3 pb-0 pt-28 md:px-10 md:pt-32">
        <div className="mx-auto grid max-w-6xl items-center gap-8 max-md:gap-3 grid-cols-2">
          <div>
            <p className={label}>The idea behind Brandvate</p>
            <WordReveal
              text="We connect creativity with revenue."
              highlight={['creativity', 'revenue']}
              className="mt-6 font-sans text-3xl max-md:text-[clamp(18px,5.6vw,30px)] font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
            />
            <FadeIn delay={0.2}>
              <p className="mt-10 max-w-2xl text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-fg">
                Businesses often hire a design studio and a performance marketing agency separately. Brandvate replaces both with one accountable team.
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
            <p className={label}>Why we exist</p>
            <h2 className="mt-6 font-sans text-2xl max-md:text-[clamp(14px,4vw,24px)] font-semibold leading-tight text-fg md:text-3xl">
              Great design fails without distribution. Ads fail without trust.
            </h2>
            <p className="mt-8 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-fg">
              Splitting branding, web development, search and paid media across disconnected vendors slows execution and leaks conversions. Brandvate unifies craft and performance under one roof.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="min-w-0 border-l border-line pl-3 md:pl-16">
            <p className={label}>How we operate</p>
            <h2 className="mt-6 font-sans text-2xl max-md:text-[clamp(14px,4vw,24px)] font-semibold leading-tight text-fg md:text-3xl">
              High-craft execution backed by verified market data.
            </h2>
            <p className="mt-8 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-fg">
              Whether ranking a luxury fitness brand #1 in AI search or scaling B2B infrastructure leads at ₹79 CPL, every creative and technical decision serves measurable growth.
            </p>
            <p className={`mt-6 font-sans text-xl font-semibold ${accent}`}>One studio. One growth engine.</p>
            <div className="mt-2 md:-ml-16">
              <GlassCta to="/contact">Get a Free Growth Audit</GlassCta>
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
            {pillars.map(({ title, text }, i) => (
              <FadeIn key={title} delay={(i % 2) * 0.12}>
                <CrystalCard className="h-full max-md:!p-3">
                  <span className="font-sans text-sm font-semibold tracking-widest text-accent">0{i + 1}</span>
                  <h3 className="mt-4 font-sans text-xl max-md:text-sm font-semibold text-fg md:text-lg">{title}</h3>
                  <p className="mt-4 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-fg">{text}</p>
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
          <p className={label}>Our standard</p>
          <WordReveal
            text="High-craft design meets ruthless performance."
            highlight={['design', 'ruthless', 'performance']}
            className="mt-6 font-sans text-3xl max-md:text-[clamp(18px,5.6vw,30px)] font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
          />
          <FadeIn>
            <p className="mt-12 max-w-3xl text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-fg">
              From your first visual identity and high-speed website to Google rankings, AI search visibility and paid lead generation, we build systems that compound over time.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 06 closing CTA */}
      <section className="px-6 pb-20 pt-8 text-center md:px-10">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center">
          <h2 className="font-sans text-3xl font-semibold leading-tight tracking-tight text-fg md:text-4xl">
            Ready to build a <span className={accent}>predictable pipeline?</span>
          </h2>
          <p className="mt-8 text-lg max-md:text-[clamp(12px,3.2vw,18px)] font-light leading-relaxed text-fg">
            Share your goals or book a 15-minute discovery call to get a custom growth roadmap.
          </p>
          <div className="mt-6">
            <GlassCta to="/contact">Let’s Build Together</GlassCta>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}
