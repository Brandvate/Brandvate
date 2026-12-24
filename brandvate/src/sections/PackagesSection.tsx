import { GemIcon } from '../components/common/RefractGem'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import ResultsStrip from './ResultsStrip'
import { packages } from '../data/packages'
import PackageParticles from '../components/particles/PackageParticles'
export default function PackagesSection() {
  // the home page reuses this section, so the claw machine is limited to /packages
  const showClaw = useLocation().pathname.replace(/\/$/, '') === '/packages'

  return (
    <section id="packages" className={`relative z-10 ${showClaw ? 'bg-bg' : ''}`}>
      <div className="flex min-h-[100svh] flex-col justify-center gap-[2svh] px-6 pb-14 pt-[72px] md:px-10 md:pb-4 md:pt-20">
        {/* heading on the left, note on the right */}
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6">
          <SectionHeading className="!text-left font-head text-5xl !text-fg">Choose your package</SectionHeading>
          <FadeIn as="p" className="body-text font-sans text-[11px] uppercase tracking-[0.08em] text-fg md:ml-auto md:py-2 md:pl-6 md:text-sm">
            Custom pricing tailored to your scope · <span className="font-semibold text-accent">Proposal within 24 hours</span>
          </FadeIn>
        </div>

        <div className="flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible">
          {packages.map(({ name, tagline, features, cta, focusParam, featured }, i) => (
            <FadeIn key={name} delay={i * 0.1} className="flex flex-col items-center px-4 text-center text-fg max-md:w-[80%] max-md:shrink-0 max-md:snap-center">
              {/* third column stays empty; on Home the particles draw the first two */}
              {showClaw && i < 2 ? (
                <PackageArt index={i} />
              ) : (
                <div data-art={i} aria-hidden="true" className="h-[clamp(72px,11svh,210px)] w-[clamp(90px,17svh,230px)] md:h-[clamp(80px,20svh,260px)] md:w-[clamp(90px,22svh,260px)]">{i === 2 && <GemIcon />}</div>
              )}
              <p className="mt-[1.5svh] font-head text-xs font-semibold uppercase tracking-[0.12em] text-accent">{featured ? 'Most popular' : 'Package'}</p>
              <h3 className="font-head text-[clamp(22px,4.4svh,36px)] font-bold uppercase leading-tight">{name}</h3>
              <p className="font-sans text-sm">{tagline}</p>
              <ul className="my-[1.5svh] flex flex-1 flex-col gap-[0.6svh] text-left">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 font-sans text-[13px] md:text-sm">
                    <Check size={16} className="shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                to={`/contact?package=${encodeURIComponent(name)}&focus=${encodeURIComponent(focusParam)}`}
                className={`inline-flex h-10 w-[260px] max-w-full items-center justify-center gap-2 rounded-full border font-head text-sm font-semibold text-fg transition hover:-translate-y-0.5 ${i === 2 ? 'border-transparent bg-fg/10' : 'border-accent hover:bg-accent/10'}`}
              >
                {cta}
                <ArrowUpRight size={16} />
              </Link>
            </FadeIn>
          ))}
        </div>

        {/* client results: home page only */}
        {!showClaw && <ResultsStrip />}
      </div>

      {/* claw machine: full-width white band behind the dark machine card */}
      {showClaw && (
        <div className="mt-6 bg-white pb-20 pt-6 sm:pb-24 md:pb-32">
          <div className="relative mx-auto aspect-[7/5] w-full max-w-[min(100rem,calc((100vh-40px)*1.4))] overflow-hidden">
            <iframe
              src="/perihel-claw.html"
              title="Interactive Scope Builder"
              loading="lazy"
              className="absolute left-[-18.57%] top-[-4%] h-[108%] w-[137.14%] max-w-none border-0"
            />
          </div>
        </div>
      )}
    </section>
  )
}
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function Cube() {
  return (
    <>
      {range(9).map((i) => {
        const s = 1 - i * 0.105
        return (
          <path key={i} opacity={i ? 0.45 : 1} transform={`translate(100 90) scale(${s}) translate(-100 -90)`}
            d="M100 15 165 50V130L100 170 35 130V50ZM35 50 100 88 165 50M100 88V170" />
        )
      })}
    </>
  )
}

function Ring({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {range(36).map((i) => (
        <ellipse key={i} cx="36" rx="13" ry="6" opacity="0.6" transform={`rotate(${i * 10})`} />
      ))}
      <circle r="49" />
      <circle r="36" opacity="0.5" />
      <circle r="23" />
    </g>
  )
}

function PackageArt({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 200 180" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="0.8"
      className="h-[clamp(80px,15svh,210px)] w-auto text-accent drop-shadow-[0_0_10px_rgba(229,193,88,0.6)] md:h-[clamp(80px,19svh,210px)]">
      {index === 0 && <Cube />}
      {index === 1 && (
        <>
          <Ring x={100} y={58} />
          <Ring x={70} y={112} />
          <Ring x={130} y={112} />
        </>
      )}
    </svg>
  )
}
