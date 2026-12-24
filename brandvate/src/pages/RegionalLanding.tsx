import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import FadeIn from '../components/motion/FadeIn'
import FinalCta from '../sections/FinalCta'
import { projects } from '../data/projects'
import { services } from '../data/services'
import type { Region } from '../data/regions'
import { eyebrow, h1Detail } from '../lib/styles'

const more = 'inline-flex items-center gap-1.5 font-head text-xs font-semibold uppercase tracking-[0.16em] text-fg transition-colors hover:text-accent'

export default function RegionalLanding({ region }: { region: Region }) {
  usePageTitle(region.title, region.description)
  const offered = services.filter((s) => region.services.includes(s.slug))
  const work = region.projects.map((slug) => projects.find((p) => p.slug === slug)!)

  return (
    <>
      <section className="bg-bg px-5 pb-16 pt-10 text-center text-fg sm:px-8 md:px-10">
        <FadeIn className="mx-auto max-w-4xl">
          <p className={eyebrow}>Hyderabad, India</p>
          <h1 className={h1Detail}>{region.title}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-base font-light leading-relaxed text-fg/80 md:text-lg">{region.intro}</p>
        </FadeIn>
      </section>

      <section className="bg-bg px-5 pb-16 sm:px-8 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {offered.map(({ slug, name, description, includes }, i) => (
            <FadeIn key={slug} delay={(i % 2) * 0.1} className="crystal flex flex-col gap-4 rounded-3xl p-6 sm:p-8">
              <h2 className="font-head text-xl font-semibold text-fg">{name}</h2>
              <p className="text-sm font-light leading-relaxed text-fg/80 sm:text-base">{description}</p>
              <ul className="space-y-2">
                {includes.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-3 font-sans text-sm text-fg/90">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to={`/services/${slug}`} className={`${more} mt-auto`}>
                Explore {name}
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-bg px-5 pb-20 sm:px-8 md:px-10">
        <div className="mx-auto max-w-6xl">
          <FadeIn as="h2" className="mb-8 text-center font-head text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
            Verified results in Hyderabad
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-2">
            {work.map(({ slug, name, category, description, metrics }, i) => (
              <FadeIn key={slug} delay={i * 0.1} className="crystal flex flex-col gap-4 rounded-3xl p-6 sm:p-8">
                <div>
                  <p className="font-head text-[11px] font-semibold uppercase tracking-[0.2em] text-body">{category}</p>
                  <h3 className="mt-1 font-head text-2xl font-semibold text-fg">{name}</h3>
                </div>
                <p className="text-sm font-light leading-relaxed text-fg/80">{description}</p>
                <div className="grid grid-cols-3 gap-3">
                  {metrics.slice(0, 3).map(({ label, value }) => (
                    <div key={label} className="rounded-2xl border border-line/70 bg-bg/60 p-3">
                      <p className="font-sans text-base font-bold text-metric sm:text-lg">{value}</p>
                      <p className="mt-0.5 font-sans text-[10px] uppercase tracking-wider text-body">{label}</p>
                    </div>
                  ))}
                </div>
                <Link to={`/projects/${slug}`} className={`${more} mt-auto`}>
                  View full case study
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
