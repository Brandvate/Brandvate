import { motion, useTransform, type MotionValue } from 'framer-motion'
import type { Project } from '../../types'
import BigNumber from '../common/BigNumber'
import GradientButton from '../common/GradientButton'
import ProjectMockup from './ProjectMockup'

interface ProjectCardProps {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
}

const radius = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'
const tile = 'rounded-[20px] sm:rounded-[24px]'

export default function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])
  const { number, slug, category, name, description, tags, metrics } = project

  return (
    <div className="min-h-[92svh] pb-8">
      <div className="sticky top-24 md:top-28">
        <motion.div
          className={`relative crystal p-5 text-fg sm:p-7 md:p-9 ${radius}`}
          style={{ scale, top: index * 24, transformOrigin: 'top' }}
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-6">
              <BigNumber>{number}</BigNumber>
              <div>
                <p className="text-xs font-light uppercase tracking-widest text-body sm:text-sm">{category}</p>
                <h3 className="font-head text-xl font-semibold uppercase tracking-tight md:text-2xl">{name}</h3>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <p className="text-sm font-light leading-relaxed text-fg/80 md:text-base">{description}</p>
              <ul className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line bg-bg/60 px-3 py-1 text-[10px] uppercase tracking-widest text-body">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
                {metrics.slice(0, 4).map(({ label, value }) => (
                  <div key={label} className={`crystal px-3 py-2.5 ${tile}`}>
                    <p className="font-sans text-base font-bold text-metric sm:text-lg">{value}</p>
                    <p className="mt-0.5 font-sans text-[10px] uppercase tracking-wider text-body">{label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <GradientButton to={`/projects/${slug}`}>View Full Case Study</GradientButton>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3 lg:col-span-7">
              <ProjectMockup project={project} compact />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
