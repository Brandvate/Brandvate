import usePageTitle from '../hooks/usePageTitle'
import ServicesSection from '../sections/ServicesSection'

export default function Services() {
  usePageTitle('Services')

  return <ServicesSection />
}
