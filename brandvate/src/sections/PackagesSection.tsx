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
    <section className={`relative z-10 -mt-10 rounded-t-[40px] ${showClaw ? 'bg-bg' : 'bg-white'} px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32`}>
      <SectionHeading className="mb-6">Packages</SectionHeading>
      <FadeIn as="p" className={`mb-16 text-center font-light uppercase tracking-wide opacity-60 sm:mb-20 ${showClaw ? 'text-fg' : 'text-alt-fg'}`}>
        Custom pricing tailored to your scope · proposal within 24 hours
      </FadeIn>

      <div className="mx-auto flex max-w-6xl snap-x snap-mandatory gap-6 max-md:gap-3 overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible">
        {packages.map(({ name, tagline, features, cta, focusParam, featured }, i) => {
          const gold = i === packages.length - 1
          return (
            <FadeIn
              key={name}
              delay={i * 0.1}
              className={`flex flex-col gap-6 max-md:w-[72%] max-md:shrink-0 max-md:snap-center rounded-[40px] crystal p-8 max-md:p-5 text-fg ${featured ? 'card-featured' : ''} ${gold ? 'card-gold' : ''}`}
            >
              <div className="flex flex-col gap-2">
                <p className="text-xs uppercase tracking-widest opacity-60">{featured ? 'Most popular' : 'Package'}</p>
                <h3 className="text-2xl font-black uppercase">{name}</h3>
                <p className="font-light opacity-60">{tagline}</p>
              </div>
              <ul className="flex flex-1 flex-col gap-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 font-light">
                    <Check size={18} className="mt-1 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="md:[&>div]:!w-[260px] md:[&_a]:!h-14 md:[&_a]:!text-[15px] max-md:[&_a]:!h-11">
                {featured ? (
                  <GradientButton to={`/contact?package=${encodeURIComponent(name)}&focus=${encodeURIComponent(focusParam)}`}>
                    {cta}
                  </GradientButton>
                ) : (
                  <Link
                    to={`/contact?package=${encodeURIComponent(name)}&focus=${encodeURIComponent(focusParam)}`}
                    className={`inline-flex h-14 w-[260px] max-w-full items-center justify-center gap-2 rounded-full ${gold ? 'bg-bg text-fg' : 'bg-alt text-alt-fg'} px-6 font-sans text-[15px] font-semibold transition-opacity hover:opacity-90 max-md:h-11 max-md:w-full max-md:gap-1 max-md:px-2 max-md:text-[clamp(10px,3vw,14px)]`}
                  >
                    {cta}
                    <ArrowUpRight size={16} className="shrink-0 max-md:h-3.5 max-md:w-3.5" />
                  </Link>
                )}
              </div>
            </FadeIn>
          )
        })}
      </div>

      {/* client results: shown at the end of Packages on the home page only */}
      {!showClaw && <ResultsStrip />}

      {/* claw machine: full-width white band behind the dark machine card */}
      {showClaw && (
        <div className="-mx-5 -mb-20 mt-16 bg-white pb-20 pt-6 sm:-mx-8 sm:-mb-24 sm:pb-24 md:-mx-10 md:-mb-32 md:pb-32">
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

function Globe() {
  return (
    <>
      <circle cx="100" cy="90" r="62" />
      {[10, 26, 44].map((rx) => <ellipse key={rx} cx="100" cy="90" rx={rx} ry="62" opacity="0.6" />)}
      {[-40, -20, 0, 20, 40].map((dy) => {
        const w = Math.sqrt(62 * 62 - dy * dy)
        return <ellipse key={dy} cx="100" cy={90 + dy} rx={w} ry={w * 0.12} opacity="0.6" />
      })}
      <ellipse cx="100" cy="90" rx="92" ry="28" transform="rotate(-22 100 90)" />
      <ellipse cx="100" cy="90" rx="90" ry="24" transform="rotate(18 100 90)" />
      <circle cx="185" cy="56" r="4" fill="currentColor" />
      <circle cx="68" cy="124" r="4" fill="currentColor" />
    </>
  )
}

export default function PackageArt({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 200 180" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="0.8"
      className="mx-auto h-44 w-full text-accent drop-shadow-[0_0_10px_rgba(229,193,88,0.6)] md:h-52">
      {index === 0 && <Cube />}
      {index === 1 && (
        <>
          <Ring x={100} y={58} />
          <Ring x={70} y={112} />
          <Ring x={130} y={112} />
        </>
      )}
      {index === 2 && <Globe />}
    </svg>
  )
}
