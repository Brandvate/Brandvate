import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'
import ResultsStrip from './ResultsStrip'
import { packages } from '../data/packages'

interface CapsuleSpec {
  title: string
  slug: string
  features: string[]
}

const capsuleSpecs: Record<string, CapsuleSpec> = {
  'brand launch': {
    title: 'Brand Launch',
    slug: 'brand-launch',
    features: [
      'Custom Logo & Visual Identity',
      'Colour Palette & Typography',
      'Brand Guidelines System',
      'Social Media Launch Kit',
    ],
  },
  'meta lead ads': {
    title: 'Meta Lead Ads',
    slug: 'meta-lead-ads',
    features: [
      'Audience & Funnel Strategy',
      'High-Converting Ad Creatives',
      'Lead Form & Pixel Setup',
      'Weekly CPL Optimisation',
    ],
  },
  'seo & ai search': {
    title: 'SEO & AI Search',
    slug: 'seo-ai-search',
    features: [
      'Google Local & Map Pack SEO',
      'AI Search Visibility (AEO/AIO)',
      'Technical & On-Page Audit',
      'Monthly Ranking Reporting',
    ],
  },
  'custom website': {
    title: 'Custom Website',
    slug: 'custom-website',
    features: [
      'Custom UI/UX Design',
      'Responsive Development',
      'SEO Optimization',
      'Speed Optimization',
    ],
  },
  'full growth': {
    title: 'Full Growth',
    slug: 'full-growth',
    features: [
      'Brand Identity & Positioning',
      'High-Converting Website',
      'SEO & AI Search System',
      'Meta & Google Lead Ads',
    ],
  },
}

export default function PackagesSection() {
  // the home page reuses this section, so the claw machine is limited to /packages
  const showClaw = useLocation().pathname.replace(/\/$/, '') === '/packages'
  const [selectedCapsule, setSelectedCapsule] = useState<CapsuleSpec | null>(null)

  useEffect(() => {
    if (!showClaw) return
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type !== 'claw-grab' || typeof event.data.value !== 'string') return
      const spec = capsuleSpecs[event.data.value.toLowerCase()]
      if (spec) setSelectedCapsule(spec)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [showClaw])

  return (
    <section id="packages" className={`relative z-10 ${showClaw ? 'bg-bg' : ''}`}>
      <div className="flex min-h-[100svh] flex-col justify-center gap-[2svh] px-6 pb-14 pt-[72px] md:px-10 md:pb-4 md:pt-20">
        {/* heading on the left, note on the right, one line under both */}
        <div className="flex flex-col gap-1 border-b border-fg/20 pb-[1.5svh] md:flex-row md:items-center md:gap-6">
          <SectionHeading className="!text-left font-serif !text-[clamp(28px,min(6svh,8.4vw),56px)] !text-fg">Choose your package</SectionHeading>
          <FadeIn as="p" className="font-sans text-[11px] uppercase tracking-[0.08em] text-fg md:ml-auto md:border-l md:border-fg/20 md:py-2 md:pl-6 md:text-sm">
            Custom pricing tailored to your scope · <span className="font-semibold text-accent">Proposal within 24 hours</span>
          </FadeIn>
        </div>

        <div className="flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-3 md:divide-x md:divide-fg/20 md:overflow-visible">
          {packages.map(({ name, tagline, features, cta, focusParam, featured }, i) => (
            <FadeIn key={name} delay={i * 0.1} className="flex flex-col items-center px-4 text-center text-fg max-md:w-[80%] max-md:shrink-0 max-md:snap-center">
              {/* third column stays empty; on Home the particles draw the first two */}
              {showClaw && i < 2 ? (
                <PackageArt index={i} />
              ) : (
                <div data-art={i} aria-hidden="true" className="h-[clamp(72px,11svh,210px)] w-[clamp(90px,17svh,230px)] md:h-[clamp(80px,23svh,260px)] md:w-[clamp(90px,22svh,260px)]" />
              )}
              <p className="mt-[1.5svh] font-sans text-xs font-semibold uppercase tracking-[0.12em] text-accent">{featured ? 'Most popular' : 'Package'}</p>
              <h3 className="font-serif text-[clamp(22px,4.4svh,36px)] font-bold uppercase leading-tight">{name}</h3>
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
                className={`inline-flex h-10 w-[260px] max-w-full items-center justify-center gap-2 rounded-full border font-sans text-sm font-semibold text-fg transition hover:-translate-y-0.5 ${i === 2 ? 'border-transparent bg-fg/10' : 'border-accent hover:bg-accent/10'}`}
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

      {/* Claw capsule result popup */}
      {selectedCapsule && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="claw-capsule-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCapsule(null)}
        >
          <div
            className="crystal relative w-full max-w-md rounded-[32px] p-7 text-fg shadow-2xl outline outline-1 outline-accent/40 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close popup"
              onClick={() => setSelectedCapsule(null)}
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-body transition-colors hover:border-accent hover:text-fg"
            >
              <X size={16} />
            </button>

            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Capsule Selected
            </p>
            <h3 id="claw-capsule-title" className="mt-2 font-sans text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              {selectedCapsule.title}
            </h3>

            <ul className="mt-5 space-y-3">
              {selectedCapsule.features.map((item) => (
                <li key={item} className="flex items-center gap-3 font-sans text-sm text-fg/90 sm:text-base">
                  <Check size={17} className="shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3">
              <GradientButton
                to={`/contact?focus=${selectedCapsule.slug}`}
                onClick={() => setSelectedCapsule(null)}
              >
                {`Request Proposal for ${selectedCapsule.title}`}
              </GradientButton>
            </div>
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
