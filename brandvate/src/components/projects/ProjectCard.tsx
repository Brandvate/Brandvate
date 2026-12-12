import { motion, useTransform, type MotionValue } from 'framer-motion'
import type { Project } from '../../types'
import BigNumber from '../common/BigNumber'
import GradientButton from '../common/GradientButton'
import GradientTile from '../common/GradientTile'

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
  const { number, category, name, description, tags, hue } = project

  return (
    <div className="h-[95vh]">
      <div className="sticky top-24 md:top-32">
        <motion.div
          className={`relative border-2 border-fg bg-bg p-4 text-fg sm:p-6 md:p-8 ${radius}`}
          style={{ scale, top: index * 28, transformOrigin: 'top' }}
        >
          <div className="mb-4 flex items-center gap-4 sm:mb-6 sm:gap-8">
            <BigNumber>{number}</BigNumber>
            <div>
              <p className="text-xs font-light uppercase tracking-widest opacity-60 sm:text-sm">{category}</p>
              <h3 className="font-medium uppercase [font-size:clamp(1rem,2.2vw,2.1rem)]">{name}</h3>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-5 md:gap-6">
            <div className="flex flex-col justify-between gap-5 md:col-span-2">
              <p className="font-light leading-relaxed opacity-70 [font-size:clamp(0.9rem,1.5vw,1.2rem)]">{description}</p>
              <ul className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-fg/30 px-4 py-1 text-xs uppercase tracking-widest">
                    {tag}
                  </li>
                ))}
              </ul>
              <div>
                <GradientButton to="/contact">Start Yours</GradientButton>
              </div>
            </div>

            <div className="grid h-[clamp(200px,34vw,400px)] grid-cols-3 grid-rows-2 gap-3 md:col-span-3">
              <GradientTile hue={hue} label={tags[0]} className={`col-span-2 row-span-2 ${tile}`} />
              <GradientTile hue={hue + 30} className={tile} />
              <GradientTile hue={hue - 30} className={tile} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
