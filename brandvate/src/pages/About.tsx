import usePageTitle from '../hooks/usePageTitle'
import AboutSection from '../sections/AboutSection'
import MarqueeSection from '../sections/MarqueeSection'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <AboutSection />
      <MarqueeSection />
    </>
  )
}
