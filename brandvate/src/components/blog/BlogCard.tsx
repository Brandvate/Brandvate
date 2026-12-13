import { Link } from 'react-router-dom'
import type { BlogPost } from '../../types'
import FadeIn from '../motion/FadeIn'
import GradientTile from '../common/GradientTile'

export default function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <FadeIn delay={index * 0.1}>
      <Link to={`/blog/${post.slug}`} className="group flex flex-col gap-5 text-fg">
        <GradientTile
          hue={post.hue}
          label={post.category}
          className="aspect-[4/3] w-full rounded-[30px] transition-opacity group-hover:opacity-80 sm:rounded-[40px]"
        />
        <p className="text-xs uppercase tracking-widest opacity-60 sm:text-sm">
          {post.category} • {post.date}
        </p>
        <h3 className="font-medium uppercase [font-size:clamp(1.1rem,2vw,1.75rem)]">{post.title}</h3>
        <p className="font-light leading-relaxed opacity-60">{post.excerpt}</p>
      </Link>
    </FadeIn>
  )
}
