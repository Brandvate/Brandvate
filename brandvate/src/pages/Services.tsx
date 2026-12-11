import usePageTitle from '../lib/usePageTitle'
import ServicesSection from '../components/sections/ServicesSection'

export default function Services() {
  usePageTitle('Services')

  return <ServicesSection />
}
