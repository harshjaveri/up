import type { Metadata } from 'next'
import ContactDetails from '@/components/ContactDetails'
import EnquiryForm from '@/components/EnquiryForm'
import PageHeader from '@/components/ui/PageHeader'
import WhatsAppAction from '@/components/ui/WhatsAppAction'
import { CITY, MAPS_EMBED_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Share your brief and get a tailored outdoor advertising proposal within 24 hours, including site recommendations and transparent pricing.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams

  return (
    <>
      <PageHeader title="Let's Build Your Campaign">
        Share your brief and we&apos;ll respond with a tailored outdoor advertising proposal — including site recommendations and transparent pricing — within 24 hours.
      </PageHeader>
      <section className="wrap grid-12 gap-y-20 pb-[clamp(88px,11vw,176px)]" aria-label="Enquiry">
        <div className="col-span-12 lg:col-span-7" data-reveal>
          <EnquiryForm switchable defaultService={typeof service === 'string' ? service : ''} />
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9" data-reveal>
          <h2 className="t-h3 mb-6">Contact Information</h2>
          <ContactDetails />
          <WhatsAppAction className="mt-8" />
        </div>
      </section>
      <iframe
        src={MAPS_EMBED_URL}
        title={`Map of ${CITY}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[clamp(320px,52vh,560px)] w-full border-0 bg-shade grayscale"
      />
    </>
  )
}
