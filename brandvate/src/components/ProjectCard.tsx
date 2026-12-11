import { motion, useTransform, type MotionValue } from 'framer-motion'
import type { Project } from '../data/projects'
import BigNumber from './BigNumber'
import LiveProjectButton from './LiveProjectButton'

interface ProjectCardProps {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
}

const radius = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'

function Photo({ src, className }: { src: string; className: string }) {
  return <img src={src} alt="" loading="lazy" className={`w-full object-cover ${radius} ${className}`} />
}

export default function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])
  const [topImage, bottomImage, tallImage] = project.images

  return (
    <div className="h-[85vh]">
      <div className="sticky top-24 md:top-32">
        <motion.div
          className={`relative border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 ${radius}`}
          style={{ scale, top: index * 28, transformOrigin: 'top' }}
        >
          <div className="mb-4 flex items-center justify-between gap-4 text-[#D7E2EA] sm:mb-6">
            <div className="flex items-center gap-4 sm:gap-8">
              <BigNumber>{project.number}</BigNumber>
              <div>
                <p className="text-xs font-light uppercase tracking-widest opacity-60 sm:text-sm">{project.category}</p>
                <h3 className="font-medium uppercase [font-size:clamp(1rem,2.2vw,2.1rem)]">{project.name}</h3>
              </div>
            </div>
            <LiveProjectButton />
          </div>

          <div className="flex gap-3 sm:gap-4">
            <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
              <Photo src={topImage} className="h-[clamp(130px,16vw,230px)]" />
              <Photo src={bottomImage} className="h-[clamp(160px,22vw,340px)]" />
            </div>
            <div className="w-[60%]">
              <Photo src={tallImage} className="h-full" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
