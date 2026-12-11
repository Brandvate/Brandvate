import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'
import BlogCard from '../components/blog/BlogCard'
import { posts } from '../data/blog'

export default function BlogSection({ limit }: { limit?: number }) {
  return (
    <section className="bg-bg px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <SectionHeading className="mb-16 sm:mb-20 md:mb-28">Blog</SectionHeading>

      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        {posts.slice(0, limit).map((post, index) => (
          <BlogCard key={post.slug} post={post} index={index} />
        ))}
      </div>

      {limit !== undefined && (
        <div className="mt-16 flex justify-center">
          <GradientButton to="/blog">View All Posts</GradientButton>
        </div>
      )}
    </section>
  )
}
