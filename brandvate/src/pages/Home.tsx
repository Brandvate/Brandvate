import usePageTitle from '../hooks/usePageTitle'
import Gallery from '../sections/Gallery'

export default function Home() {
  usePageTitle()
  return <Gallery />
}
