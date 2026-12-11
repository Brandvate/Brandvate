import usePageTitle from '../lib/usePageTitle'
import BlogSection from '../components/sections/BlogSection'

export default function Blog() {
  usePageTitle('Blog')

  return <BlogSection />
}
