import usePageTitle from '../hooks/usePageTitle'
import PackagesSection from '../sections/PackagesSection'

export default function Packages() {
  usePageTitle('Packages')

  return <PackagesSection />
}
