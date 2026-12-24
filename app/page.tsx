import Hero from '@/components/home/Hero'
import About from '@/components/home/About'
import ServicesIndex from '@/components/home/ServicesIndex'
import Brands from '@/components/home/Brands'
import SelectedProjects from '@/components/home/SelectedProjects'
import ContactSection from '@/components/home/ContactSection'
import Process from '@/components/Process'
import WhyUs from '@/components/WhyUs'
import Action from '@/components/ui/Action'
import { images } from '@/lib/images'
import { ADDRESS, COMPANY_NAME, EMAIL, FOUNDED, PHONE_NUMBER, SITE_URL } from '@/lib/constants'
import { servicesDetailed, whyPoints } from '@/lib/data'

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
  makesOffer: servicesDetailed.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.desc } })),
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
      <WhyUs
        title="60 Years of Making Brands Visible"
        intro="We started in 1965 with a single hoarding. Today we command premium locations across all 18 districts of Maharashtra."
        items={whyPoints.map((title) => ({ title }))}
        picture={images.shelter}
      >
        <Action href="/about" look="text">Our Story</Action>
      </WhyUs>
      <Brands />
      <ContactSection />
    </>
  )
}
