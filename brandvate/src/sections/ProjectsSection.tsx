import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import { projects } from '../data/projects'

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] })

  return (
    <section className="bg-bg px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <SectionHeading className="hero-heading mb-16 sm:mb-20 md:mb-28">Projects</SectionHeading>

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
