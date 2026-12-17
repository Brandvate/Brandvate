import { ArrowLeft, BarChart3, CheckCircle2, Film, Globe2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { projects } from '../data/projects'
import ProjectMockup from '../components/projects/ProjectMockup'
import GradientButton from '../components/common/GradientButton'
import NotFound from './NotFound'

export default function CaseStudyDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  usePageTitle(project ? `${project.name} Case Study` : 'Case Study')

  if (!project) return <NotFound />

  return (
    <div className="bg-bg px-5 pb-24 pt-10 text-fg sm:px-8 md:px-10">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Back + Header */}
        <section>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-body transition-colors hover:text-accent"
          >
            <ArrowLeft size={14} />
            All Projects
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">{project.category}</p>
              <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-fg/80 md:text-lg">
                {project.description}
              </p>
            </div>

            {/* Client Information */}
            <div className="crystal rounded-3xl p-5 lg:col-span-5">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Client Information</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 font-sans text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-body">Location</dt>
                  <dd className="mt-0.5 text-fg">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-body">Web Presence</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-fg">
                    <Globe2 size={14} className="text-accent" />
                    {project.website}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-body">Services Provided</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.servicesProvided.map((svc) => (
                  <li key={svc} className="rounded-full border border-line bg-bg/60 px-3 py-1 font-sans text-[11px] text-fg">
                    {svc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Results Achieved KPI Grid */}
        <section>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">Results Achieved</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.metrics.map(({ label, value, delta }) => (
              <div key={label} className="crystal rounded-3xl p-5">
                <p className="font-sans text-3xl font-bold tracking-tight text-metric">{value}</p>
                <p className="mt-1 font-sans text-sm font-semibold text-fg">{label}</p>
                {delta && <p className="mt-1 font-sans text-xs text-body">{delta}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* Website Mockup + Challenge & Solution */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">Website Mockup</p>
            <ProjectMockup project={project} />
          </div>
          <div className="space-y-6 lg:col-span-5">
            <div className="crystal rounded-3xl p-6">
              <h2 className="font-sans text-lg font-semibold text-fg">The Challenge</h2>
              <p className="mt-2 text-sm font-light leading-relaxed text-fg/80">{project.challenge}</p>
            </div>
            <div className="crystal rounded-3xl p-6">
              <h2 className="font-sans text-lg font-semibold text-fg">BrandVate Execution</h2>
              <p className="mt-2 text-sm font-light leading-relaxed text-fg/80">{project.solution}</p>
            </div>
          </div>
        </section>

        {/* Instagram Reels & Ad Creatives */}
        <section>
          <div className="flex items-center gap-2 text-accent">
            <Film size={16} />
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em]">Instagram Reels &amp; Creatives</p>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {project.creatives.map((creative, idx) => (
              <div key={creative.title} className="crystal flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                      Creative 0{idx + 1}
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 font-sans text-[10px] text-body">
                      {creative.format}
                    </span>
                  </div>
                  <h3 className="mt-3 font-sans text-lg font-semibold text-fg">{creative.title}</h3>
                  <p className="mt-2 font-sans text-sm italic text-fg/80">{creative.hook}</p>
                </div>
                <div className="mt-5 flex items-center gap-2 border-t border-line pt-3 font-sans text-xs text-metric">
                  <CheckCircle2 size={14} />
                  <span>{creative.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Performance Evidence / Analytics Snapshots */}
        <section>
          <div className="flex items-center gap-2 text-accent">
            <BarChart3 size={16} />
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em]">Performance Breakdown &amp; Evidence</p>
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {project.evidence.map((panel) => (
              <div key={panel.title} className="crystal rounded-3xl p-6">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-body">{panel.source}</p>
                <h3 className="mt-1 font-sans text-xl font-semibold text-fg">{panel.title}</h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {panel.items.map(({ label, value }) => (
                    <div key={label} className="rounded-2xl border border-line/70 bg-bg/60 p-3">
                      <p className="font-sans text-base font-bold text-metric">{value}</p>
                      <p className="mt-0.5 font-sans text-[11px] text-body">{label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 font-sans text-xs text-body">{panel.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="crystal flex flex-col items-center rounded-[36px] p-8 text-center sm:p-12">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Want results like {project.name}?
          </h2>
          <p className="mt-3 max-w-xl text-sm font-light text-body sm:text-base">
            Book a 15-minute discovery call or request a custom growth audit tailored to your market.
          </p>
          <div className="mt-6">
            <GradientButton to="/contact?focus=full-growth">Get a Free Growth Audit</GradientButton>
          </div>
        </section>
      </div>
    </div>
  )
}
