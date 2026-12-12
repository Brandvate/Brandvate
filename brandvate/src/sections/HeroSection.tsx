import { site } from '../data/site'

const accent = 'font-extrabold italic text-[#FF5C77]'

export default function HeroSection() {
  return (
    <section id="hero" className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-24 text-center md:px-10">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          We build brands that <em className={accent}>get found</em> and sites that <em className={accent}>get chosen</em>.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base font-light leading-relaxed md:text-lg">{site.tagline}</p>
      </div>
    </section>
  )
}
