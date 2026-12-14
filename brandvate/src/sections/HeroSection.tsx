import { site } from '../data/site'

const accent = 'font-extrabold italic text-white'

export default function HeroSection() {
  return (
    <section id="hero" className="relative z-10 flex min-h-[100svh] flex-col justify-between px-6 pb-12 pt-20 md:px-10">
      <h1 className="max-w-md text-left text-3xl max-[380px]:text-2xl font-semibold leading-[1.05] tracking-tight text-[#008080] sm:text-4xl lg:text-5xl">
        A bridge to the  <em className={accent}>beginning of your start</em> and success <em className={accent}>to stand out</em>.
      </h1>
      <p className="ml-auto max-w-sm text-right text-base font-light leading-relaxed text-white md:text-xl">{site.tagline}</p>
    </section>
  )
}
