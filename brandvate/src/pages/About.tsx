import { useRef } from 'react'
import { motion, useInView, useScroll } from 'framer-motion'
import usePageTitle from '../hooks/usePageTitle'
import FadeIn from '../components/motion/FadeIn'
import WordReveal, { prism } from '../components/motion/WordReveal'
import CrystalCard from '../components/common/CrystalCard'
import GlassCta from '../components/common/GlassCta'

const label = 'font-sans text-sm font-semibold uppercase tracking-[0.25em] text-[#008080]'

const reasons = [
  { title: 'Everything Under One Roof', text: 'From your first logo to your next marketing campaign, access all your digital services in one place.' },
  { title: 'A Deeper Understanding', text: 'We take the time to understand your business, so every creative and strategic decision reflects your goals.' },
  { title: 'Freedom to Choose', text: 'Need just a website? Only SEO? A complete marketing strategy? Choose individual services or build a package around your needs.' },
  { title: 'Consistency at Every Stage', text: 'Your branding, website, content and advertising work together to create a recognisable and consistent business identity.' },
]

const stages = [
  { title: 'Create Your Identity', services: ['Logo Design', 'Branding', 'Visual Identity'] },
  { title: 'Build Your Presence', services: ['Website Design', 'Development', 'E-commerce'] },
  { title: 'Get Discovered', services: ['Basic SEO', 'Advanced SEO', 'Technical SEO'] },
  { title: 'Reach Your Audience', services: ['Social Media Management', 'Posts', 'Reels', 'Campaigns'] },
  { title: 'Accelerate Your Growth', services: ['Meta Ads', 'Lead Generation', 'Remarketing', 'Analytics'] },
]

function Stage({ number, title, services }: { number: string; title: string; services: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const on = useInView(ref, { once: true, margin: '0px 0px -45% 0px' })

  return (
    <div ref={ref} className="relative grid grid-cols-[48px_1fr] gap-6 pb-20 last:pb-0 md:gap-10">
      <div
        className={`z-10 grid h-12 w-12 place-items-center rounded-full border font-sans text-sm font-semibold transition-all duration-700 ${
          on ? 'border-[#71efff] bg-black text-white shadow-[0_0_28px_#71efff66,0_0_50px_#b379ff44]' : 'border-white/15 bg-black text-white/30'
        }`}
      >
        {number}
      </div>
      <div className={`transition-all duration-700 ${on ? 'opacity-100' : 'opacity-25'}`}>
        <h3 className="font-sans text-3xl font-semibold text-white md:text-5xl">{title}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {services.map((service) => (
            <li key={service} className="rounded-full border border-white/20 px-4 py-1.5 text-base text-white">
              {service}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Journey() {
  const list = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.55', 'end 0.55'] })

  return (
    <section className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <p className={label}>Your journey with us</p>
          <h2 className="mt-4 font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
            From an idea to an <span className={prism}>established brand.</span>
          </h2>
        </FadeIn>

        <div ref={list} className="relative mt-16 md:mt-24">
          {/* spectral line: dim track, then a glowing line that grows as you scroll */}
          <div className="absolute bottom-6 left-6 top-6 w-px -translate-x-1/2 bg-white/10" />
          <motion.div
            style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
            className="absolute bottom-6 left-6 top-6 w-px -translate-x-1/2 bg-[linear-gradient(180deg,#b379ff,#71efff,#ffbf6b,#ff74ab)] shadow-[0_0_14px_#71efff99]"
          />
          {stages.map((stage, i) => (
            <Stage key={stage.title} number={`0${i + 1}`} {...stage} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  usePageTitle('About')

  return (
    <div className="-mt-16 bg-black text-white md:-mt-20">
      {/* 01 hero */}
      <section className="flex min-h-screen flex-col justify-center px-6 pb-20 pt-40 md:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <p className={label}>The idea behind Brandvate</p>
          <WordReveal
            text="Every business has a vision. We help it take shape."
            highlight={['vision', 'take', 'shape']}
            className="mt-6 font-sans text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-8xl"
          />
          <FadeIn delay={0.2}>
            <p className="mt-10 max-w-2xl text-lg font-light leading-relaxed text-white md:text-2xl">
              Brandvate is a creative and digital marketing agency bringing branding, technology and marketing together to help businesses
              establish their identity, strengthen their presence and grow at every stage.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 02 why Brandvate exists */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:gap-0">
          <FadeIn className="md:pr-16">
            <p className={label}>Our purpose</p>
            <h2 className="mt-6 font-sans text-3xl font-semibold leading-tight text-white md:text-5xl">
              “Building a business is complicated enough. Growing it shouldn’t have to be.”
            </h2>
            <p className="mt-8 text-lg font-light leading-relaxed text-white md:text-xl">
              Finding a designer, hiring a developer, searching for an SEO specialist and managing a marketing agency can quickly become
              overwhelming. Brandvate brings these services together, giving businesses one place to turn throughout their journey.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="md:border-l md:border-white/15 md:pl-16">
            <p className={label}>Our approach</p>
            <h2 className="mt-6 font-sans text-3xl font-semibold leading-tight text-white md:text-5xl">
              The better we understand your business, the better we can help it grow.
            </h2>
            <p className="mt-8 text-lg font-light leading-relaxed text-white md:text-xl">
              Working with you across different stages allows us to understand your audience, challenges, ambitions and industry more deeply.
              Every insight we gain helps us make better decisions for what comes next.
            </p>
            <p className={`mt-6 font-sans text-xl font-semibold md:text-2xl ${prism}`}>One team. One understanding. One shared vision.</p>
            <div className="-ml-9 mt-2 md:-ml-16">
              <GlassCta to="/contact">Let’s Connect</GlassCta>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 03 what makes us different */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <p className={label}>What makes us different</p>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {reasons.map(({ title, text }, i) => (
              <FadeIn key={title} delay={(i % 2) * 0.12}>
                <CrystalCard className="h-full">
                  <span className="font-sans text-sm font-semibold tracking-widest text-[#71efff]">0{i + 1}</span>
                  <h3 className="mt-4 font-sans text-2xl font-semibold text-white md:text-3xl">{title}</h3>
                  <p className="mt-4 text-lg font-light leading-relaxed text-white">{text}</p>
                </CrystalCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 04 your journey */}
      <Journey />

      {/* 05 philosophy */}
      <section className="px-6 py-32 md:px-10 md:py-52">
        <div className="mx-auto max-w-6xl">
          <p className={label}>Our philosophy</p>
          <WordReveal
            text="Your business evolves. So should your digital presence."
            highlight={['evolves', 'digital', 'presence']}
            className="mt-6 font-sans text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-8xl"
          />
          <FadeIn>
            <p className="mt-12 max-w-3xl text-lg font-light leading-relaxed text-white md:text-2xl">
              Every business moves at its own pace. Some are taking their first step, others are ready to expand, and some simply need the
              right expertise to move forward. Wherever you are in your journey, Brandvate adapts to what your business needs today and where
              you want it to be tomorrow.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 06 closing CTA */}
      <section className="px-6 pb-32 pt-12 text-center md:px-10 md:pb-48">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center">
          <h2 className="font-sans text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
            Where are you in your <span className={prism}>journey?</span>
          </h2>
          <p className="mt-8 text-lg font-light leading-relaxed text-white md:text-xl">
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
