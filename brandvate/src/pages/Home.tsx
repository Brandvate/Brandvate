import usePageTitle from '../js/usePageTitle'
import HeroSection from '../sections/HeroSection'
import MarqueeSection from '../sections/MarqueeSection'
import AboutSection from '../sections/AboutSection'
import ServicesSection from '../sections/ServicesSection'
import ProjectsSection from '../sections/ProjectsSection'
import BlogSection from '../sections/BlogSection'
import ContactSection from '../sections/ContactSection'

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
