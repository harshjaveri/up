import Hero from '@/components/home/Hero'
import About from '@/components/home/About'
import ServicesIndex from '@/components/home/ServicesIndex'
import SelectedProjects from '@/components/home/SelectedProjects'
import ContactSection from '@/components/home/ContactSection'
import Process from '@/components/Process'
import WhyUs from '@/components/WhyUs'
import { ADDRESS, COMPANY_NAME, EMAIL, FOUNDED, PHONE_NUMBER, SITE_URL } from '@/lib/constants'
import { services } from '@/lib/data'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: COMPANY_NAME,
  url: SITE_URL,
  email: EMAIL,
  ...(PHONE_NUMBER && { telephone: PHONE_NUMBER }),
  foundingDate: FOUNDED,
  address: { '@type': 'PostalAddress', streetAddress: ADDRESS, addressLocality: 'Chhatrapati Sambhajinagar', addressRegion: 'Maharashtra', postalCode: '431001', addressCountry: 'IN' },
  openingHours: 'Mo-Sa 09:30-18:30',
  makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.desc } })),
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <About />
      <ServicesIndex />
      <SelectedProjects />
      <Process />
      <WhyUs />
      <ContactSection />
    </>
  )
}
