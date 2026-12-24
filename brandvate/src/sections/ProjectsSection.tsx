import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import StarburstGraph from '../components/StarburstGraph'
import { projects } from '../data/projects'

const BURST_COLORS = ['#E5C158', '#E5C158', '#E5C158', '#3B82F6']

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] })
  const isMobile = window.matchMedia('(max-width: 639px)').matches

  return (
    <section className="bg-bg px-5 pb-16 pt-2 sm:px-8 sm:pb-20 md:px-10 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="relative pb-24 pt-10 sm:pb-44 sm:pt-20">
          <div className="relative">
            {/* big burst centred on the text; it takes no space in the layout */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-screen -translate-x-1/2 -translate-y-1/2 opacity-60 sm:h-[640px] sm:opacity-80">
              <StarburstGraph
                background="transparent"
                dotColor="#E5C158"
                lineColors={BURST_COLORS}
                density={isMobile ? 190 : 340}
                dotSize={4}
                spread={50}
                lineWidth={1}
                cursor={{ hover: isMobile ? 0 : 100 }}
                style={{ position: 'absolute', inset: 0, minWidth: 0, minHeight: 0 }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,11,20,0.7),transparent_45%)]" />
            </div>

            <div className="relative">
              <FadeIn as="p" className="mb-3 text-center font-head text-xs uppercase tracking-[0.25em] text-accent">
                Verified Client Work
              </FadeIn>
              <SectionHeading className="mb-4">Real Projects. Measurable Pipeline.</SectionHeading>
              <FadeIn as="p" delay={0.1} className="mx-auto max-w-2xl text-center text-sm font-light text-fg sm:text-base">
                Explore how we combine web development, local &amp; AI search, content and Meta lead generation for real businesses.
              </FadeIn>
            </div>
          </div>
        </div>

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
