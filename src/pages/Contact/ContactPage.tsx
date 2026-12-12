import { useEffect } from 'react'
import { ContactSection } from '../../sections/Contact/ContactSection'
import { FooterSection } from '../../sections/Footer/FooterSection'

export function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen bg-white pt-16">
      <main id="main-content">
        <ContactSection preselectedPackage={null} onClearPackage={() => {}} />
      </main>
      <FooterSection />
    </div>
  )
}
