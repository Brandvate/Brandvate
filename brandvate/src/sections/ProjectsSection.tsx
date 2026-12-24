import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import { projects } from '../data/projects'
import StarburstGraph from '../components/projects/StarburstGraph'
const BURST_COLORS = ['#E5C158', '#E5C158', '#E5C158', '#3B82F6']

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] })
const isMobile = window.matchMedia('(max-width: 639px)').matches
  return (
    <section className="bg-bg px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8 md:px-10 md:pb-24 md:pt-10">
      <div className="mx-auto max-w-6xl">
        <FadeIn as="p" className="mb-3 text-center font-head text-xs uppercase tracking-[0.25em] text-body">
          Verified Client Work
        </FadeIn>
        <SectionHeading className="mb-4">Real Projects. Measurable Pipeline.</SectionHeading>
        <FadeIn as="p" delay={0.1} className="mx-auto mb-14 max-w-2xl text-center text-sm font-light text-body sm:text-base">
          Explore how we combine web development, local &amp; AI search, creatives and Meta lead generation for real businesses.
        </FadeIn>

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
      </div>
    </section>
  )
}
