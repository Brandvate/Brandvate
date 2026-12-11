import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/portfolio/ProjectCard'
import { projects } from '../data/projects'

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] })

  return (
    <section className="relative z-10 -mt-10 rounded-t-[40px] bg-bg px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32">
      <SectionHeading className="hero-heading mb-16 sm:mb-20 md:mb-28">Project</SectionHeading>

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
    </section>
  )
}
