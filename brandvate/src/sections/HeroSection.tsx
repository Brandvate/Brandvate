import { Link } from 'react-router-dom'
import { site } from '../data/site'

const stats = [
  ['50+', 'Projects'],
  ['100%', 'Client Satisfaction'],
  ['24/7', 'Support'],
]

const accent = 'font-extrabold italic text-[#FF5C77]'

export default function HeroSection() {
  return (
    <section id="hero" className="relative z-10 flex min-h-screen items-center overflow-hidden px-6 pb-12 pt-28 md:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] left-[8%] h-[140%] w-[26vw] origin-top -rotate-[28deg] bg-gradient-to-b from-[#7C6CF0]/40 via-[#4B3FD1]/10 to-transparent blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[22vw] font-extrabold uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(124,108,240,0.25)]"
      >
        {site.name}
      </span>

      <div className="relative max-w-xl">
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          We build brands that <em className={accent}>get found</em> and sites that <em className={accent}>get chosen</em>.
        </h1>
        <p className="mt-5 max-w-md text-base font-light leading-relaxed text-white md:text-lg">{site.tagline}</p>
        <Link
          to="/contact"
          className="mt-7 inline-block rounded-full bg-gradient-to-r from-[#4B3FD1] to-[#7C6CF0] px-8 py-3.5 text-sm font-semibold shadow-[0_0_40px_-8px_#7C6CF0] transition-transform hover:scale-105"
        >
          Start a project
        </Link>
        <dl className="mt-10 flex gap-8 sm:gap-10">
          {stats.map(([value, label]) => (
            <div key={label}>
              <dt className="text-3xl font-bold md:text-4xl">{value}</dt>
              <dd className="mt-1 max-w-[7rem] text-[11px] font-light uppercase tracking-widest text-white/50">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
