import usePageTitle from '../hooks/usePageTitle'
import BlogSection from '../sections/BlogSection'

export default function Blog() {
  usePageTitle('Blog')

  return <BlogSection />
}
