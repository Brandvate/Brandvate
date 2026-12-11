import usePageTitle from '../hooks/usePageTitle'
import ServicesSection from '../sections/ServicesSection'
import PackagesSection from '../sections/PackagesSection'

export default function Services() {
  usePageTitle('Services')

  return (
    <>
      <ServicesSection />
      <PackagesSection />
    </>
  )
}
