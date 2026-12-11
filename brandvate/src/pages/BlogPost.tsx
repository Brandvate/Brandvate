import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import usePageTitle from '../lib/usePageTitle'
import { posts } from '../data/blog'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)

  usePageTitle(post?.title)

  if (!post) return <NotFound />

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 text-fg sm:px-8 md:py-24">
      <Link
        to="/blog"
        className="mb-10 inline-flex items-center gap-2 text-sm uppercase tracking-widest opacity-60 transition-opacity hover:opacity-100"
      >
        <ArrowLeft size={16} /> Back to blog
      </Link>
      <p className="mb-4 text-sm uppercase tracking-widest opacity-60">
        {post.category} • {post.date}
      </p>
      <h1 className="hero-heading mb-10 font-black uppercase leading-tight tracking-tight [font-size:clamp(2rem,6vw,4rem)]">
        {post.title}
      </h1>
      <img src={post.image} alt="" className="mb-10 aspect-[4/3] w-full rounded-[30px] object-cover sm:rounded-[40px]" />
      {post.content.map((paragraph, i) => (
        <p key={i} className="mb-6 text-lg font-light leading-relaxed opacity-80">
          {paragraph}
        </p>
      ))}
    </article>
  )
}
