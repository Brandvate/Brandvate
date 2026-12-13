import { site } from '../data/site'

const accent = 'font-extrabold italic text-white'

export default function HeroSection() {
  return (
    <section id="hero" className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-24 text-center md:px-10">
      <div className="max-w-5xl">
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-[#008080] sm:text-6xl lg:text-7xl xl:text-8xl">
          We build brands that <em className={accent}>get found</em> and sites that <em className={accent}>get chosen</em>.
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-white md:text-2xl">{site.tagline}</p>
      </div>
    </section>
  )
}
