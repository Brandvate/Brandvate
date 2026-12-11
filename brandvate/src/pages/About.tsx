import usePageTitle from '../lib/usePageTitle'
import AboutSection from '../components/sections/AboutSection'
import MarqueeSection from '../components/sections/MarqueeSection'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <AboutSection />
      <MarqueeSection />
    </>
  )
}
