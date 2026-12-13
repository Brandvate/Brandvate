import usePageTitle from '../hooks/usePageTitle'
import ContactSection from '../sections/ContactSection'

export default function Contact() {
  usePageTitle('Contact')

  return <ContactSection />
}
