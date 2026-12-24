import type { Metadata } from 'next'
import CallToAction from '@/components/CallToAction'
import ProjectGallery from '@/components/ProjectGallery'
import PageHeader from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Browse campaign photos by category: hoardings, railway, mall, airport, highway and city advertising across Maharashtra.',
  alternates: { canonical: '/media' },
}

export default function MediaPage() {
  return (
    <>
      <PageHeader title="Our Work">Browse real campaign photos by category. Each location listed with its exact address.</PageHeader>
      <section className="wrap pb-[clamp(88px,13vw,208px)]" aria-label="Gallery">
        <ProjectGallery />
      </section>
      <CallToAction
        title="Let's Put Your Brand On the Map"
        text="Customised proposal with verified locations, footfall data, and transparent pricing — in 24 hours."
        action="Get a Free Quote"
      />
    </>
  )
}
