import usePageTitle from '../hooks/usePageTitle'
import ContactSection from '../sections/ContactSection'
import ContactFaq from '../sections/ContactFaq'

export default function Contact() {
  usePageTitle('Contact')

  return (
    <>
      <ContactSection />
      <ContactFaq />
    </>
  )
}
