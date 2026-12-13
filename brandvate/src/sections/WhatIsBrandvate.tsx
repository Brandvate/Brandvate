import GlassCta from '../components/common/GlassCta'

export default function WhatIsBrandvate() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center bg-black px-6 py-24 text-center md:px-10">
      <div className="max-w-3xl">
        <h2 className="text-4xl font-semibold leading-none tracking-tight text-[#008080] md:text-6xl lg:text-7xl">
          What Brandvate is?
        </h2>
        <p className="mt-6 font-sans text-xl font-semibold text-white md:text-2xl">
          One Brand. One Team. Endless Possibilities.
        </p>
        <div className="mt-10 flex flex-col gap-4 text-base font-light leading-relaxed text-white md:text-lg">
          <p>Brandvate helps businesses build, establish, and grow their digital presence.</p>
          <p>From branding and website development to SEO and digital marketing, we bring everything under one roof.</p>
          <p>Understanding your business at every stage to deliver more personalised and effective solutions.</p>
          <p>Whether you need a single service or a complete digital strategy, Brandvate grows with you.</p>
        </div>
        <div className="mt-6 flex justify-center">
          <GlassCta to="/about">About Us?</GlassCta>
        </div>
      </div>
    </section>
  )
}
