import { ArrowLeft, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { services } from '../data/services'
import GradientButton from '../components/common/GradientButton'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)

  usePageTitle(service ? service.name : 'Service')

  if (!service) return <NotFound />

  return (
    <div className="bg-bg px-5 pb-24 pt-10 text-fg sm:px-8 md:px-10">
      <div className="mx-auto max-w-5xl space-y-12">
        <section>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-body transition-colors hover:text-accent"
          >
            <ArrowLeft size={14} />
            All Services
          </Link>

          <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Service {service.number} · {service.shortSummary}
          </p>
          <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {service.name}
          </h1>
          <p className="mt-4 font-sans text-xl font-medium text-accent sm:text-2xl">{service.headline}</p>
          <p className="mt-5 max-w-3xl text-base font-light leading-relaxed text-fg/80 md:text-lg">
            {service.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <GradientButton to={`/contact?focus=${service.focusKey}`}>{service.cta}</GradientButton>
            <GradientButton to="/projects">See Verified Results</GradientButton>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="crystal rounded-3xl p-6 sm:p-8">
            <h2 className="font-sans text-xl font-semibold text-fg">What’s Included</h2>
            <ul className="mt-5 space-y-3">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 font-sans text-sm text-fg/90 sm:text-base">
                  <Check size={17} className="mt-0.5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="crystal rounded-3xl p-6 sm:p-8">
            <h2 className="font-sans text-xl font-semibold text-fg">Growth Outcomes</h2>
            <ul className="mt-5 space-y-4">
              {service.outcomes.map((outcome, idx) => (
                <li key={outcome} className="rounded-2xl border border-line/70 bg-bg/60 p-4">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    0{idx + 1}
                  </span>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-fg/90">{outcome}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
