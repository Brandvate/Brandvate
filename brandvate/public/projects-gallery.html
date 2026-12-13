import { useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'

type GalleryWindow = Window & { setScroll?: (value: number) => void }

export default function ProjectGallery() {
  const section = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  // 0 at the top of the page, 1 after one screen of scrolling
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })

  const send = (value: number) => (frame.current?.contentWindow as GalleryWindow | null)?.setScroll?.(value)
  useMotionValueEvent(scrollYProgress, 'change', send)

  return (
    // 200vh: one screen to zoom in, one more to bring up the projects
    <div ref={section} className="-mt-16 h-[200vh] bg-black md:-mt-20">
      <iframe
        ref={frame}
        src="/projects-gallery.html"
        title="Projects gallery"
        onLoad={() => send(scrollYProgress.get())}
        className="sticky top-0 block h-screen w-full border-0"
      />
    </div>
  )
}
