import { site } from '../data/site'

const accent = 'font-extrabold italic text-white'

export default function HeroSection() {
  return (
    <section id="hero" className="relative z-10 flex min-h-screen flex-col justify-between px-6 pb-12 pt-28 md:px-10">
      <h1 className="max-w-xl text-left text-4xl font-semibold leading-[1.05] tracking-tight text-[#008080] sm:text-5xl lg:text-6xl">
        We build brands that <em className={accent}>get found</em> and sites that <em className={accent}>get chosen</em>.
      </h1>
      <p className="ml-auto max-w-sm text-right text-base font-light leading-relaxed text-white md:text-xl">{site.tagline}</p>
    </section>
  )
}
