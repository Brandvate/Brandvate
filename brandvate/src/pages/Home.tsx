import usePageTitle from '../lib/usePageTitle'
import HeroSection from '../components/sections/HeroSection'
import MarqueeSection from '../components/sections/MarqueeSection'
import AboutSection from '../components/sections/AboutSection'
import ServicesSection from '../components/sections/ServicesSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import BlogSection from '../components/sections/BlogSection'
import ContactSection from '../components/sections/ContactSection'

export default function Home() {
  usePageTitle()

  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <BlogSection limit={3} />
      <ContactSection />
    </>
  )
}
