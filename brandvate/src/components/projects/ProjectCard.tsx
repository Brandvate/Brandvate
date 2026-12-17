import { motion, useTransform, type MotionValue } from 'framer-motion'
import type { Project } from '../../types'
import BigNumber from '../common/BigNumber'
import GradientButton from '../common/GradientButton'

interface ProjectCardProps {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
}

const radius = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'
const tile = 'rounded-[28px] sm:rounded-[36px]'

export default function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])
  const { number, category, name, description, tags, results } = project

  return (
    <div className="h-[95svh]">
      <div className="sticky top-24 md:top-32">
        <motion.div
          className={`relative border-2 border-fg bg-bg p-4 text-fg sm:p-6 md:p-8 ${radius}`}
          style={{ scale, top: index * 28, transformOrigin: 'top' }}
        >
          <div className="mb-4 flex items-center gap-4 sm:mb-6 sm:gap-8">
            <BigNumber>{number}</BigNumber>
            <div>
              <p className="text-xs font-light uppercase tracking-widest opacity-60 sm:text-sm">{category}</p>
              <h3 className="font-medium uppercase text-xl md:text-2xl">{name}</h3>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-4 max-md:gap-2 md:gap-6">
            <div className="flex flex-col justify-between gap-5 max-md:gap-3 min-w-0 col-span-2">
              <p className="font-light leading-relaxed opacity-70 text-base max-md:text-[clamp(10px,2.8vw,15px)] md:text-lg">{description}</p>
              <ul className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-fg/30 px-4 max-md:px-2 py-1 text-xs max-md:text-[8px] uppercase tracking-widest">
                    {tag}
                  </li>
                ))}
              </ul>
              <div>
                <GradientButton to="/contact">View Full Case Study</GradientButton>
              </div>
            </div>

            <ul className="col-span-3 flex flex-col justify-center gap-2 text-sm max-md:text-[10px] md:text-lg">
              {results.map((result) => (
                <li key={result} className={`border border-fg/20 px-4 max-md:px-2 py-1 md:py-2 ${tile}`}>{result}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
