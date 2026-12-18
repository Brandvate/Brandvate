import FadeIn from '../components/motion/FadeIn'
import WordReveal from '../components/motion/WordReveal'
import GlassCta from '../components/common/GlassCta'

export default function WhatIsBrandvate() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center bg-bg px-6 py-24 text-center md:px-10">
      <div className="max-w-3xl">
        <FadeIn
          as="h2"
          className="text-4xl font-semibold leading-none tracking-tight text-accent md:text-6xl lg:text-7xl"
        >
          What Brandvate is?
        </FadeIn>
        <FadeIn as="p" delay={0.1} className="mt-6 font-sans text-xl font-semibold text-fg md:text-2xl">
          One Brand. One Team. Endless Possibilities.
        </FadeIn>
        <div className="mt-10 flex flex-col gap-4 text-base font-light leading-relaxed text-fg md:text-lg">
          <WordReveal text="Brandvate helps businesses build, establish, and grow their digital presence." />
          <WordReveal text="From branding and website development to SEO and digital marketing, we bring everything under one roof." />
          <WordReveal text="Understanding your business at every stage to deliver more personalised and effective solutions." />
          <WordReveal text="Whether you need a single service or a complete digital strategy, Brandvate grows with you." />
        </div>
        <FadeIn className="mt-6 flex justify-center">
          <GlassCta to="/about">About Us?</GlassCta>
        </FadeIn>
      </div>
    </section>
  )
}
