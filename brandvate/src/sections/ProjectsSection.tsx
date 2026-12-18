import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import ResultsStrip from './ResultsStrip'
import { projects } from '../data/projects'

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] })

  return (
    <section className="bg-bg px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center font-sans text-xs uppercase tracking-[0.25em] text-body">Verified Client Work</p>
        <SectionHeading className="mb-4">Real Projects. Measurable Pipeline.</SectionHeading>
        <p className="mx-auto mb-14 max-w-2xl text-center text-sm font-light text-body sm:text-base">
          Explore how we combine web development, local &amp; AI search, creatives and Meta lead generation for real businesses.
        </p>

        <div ref={container}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              total={projects.length}
              progress={scrollYProgress}
            />
          ))}
                </div>

        <ResultsStrip />
      </div>
    </section>
  )
}
