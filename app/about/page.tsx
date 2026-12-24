import type { Metadata } from 'next'
import CallToAction from '@/components/CallToAction'
import CompanyRecord from '@/components/CompanyRecord'
import WhyUs from '@/components/WhyUs'
import PageHeader from '@/components/ui/PageHeader'
import Photo from '@/components/ui/Photo'
import { ADDRESS, CITY, COMPANY_NAME, FOUNDED, OFFICE_HOURS } from '@/lib/constants'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'About',
  description: `${COMPANY_NAME} has worked in outdoor advertising since ${FOUNDED}, with large-format and architectural printing in ${CITY}.`,
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`Outdoors since ${FOUNDED}.`}>
        {COMPANY_NAME} is an outdoor advertising and large-format printing company in {CITY}.
      </PageHeader>

      <section className="wrap grid-12 items-end gap-y-12 pb-[clamp(88px,13vw,208px)]" aria-label="What we do">
        <Photo picture={images.atrium} sizes="(min-width: 768px) 58vw, 100vw" priority drift clip className="col-span-12 aspect-[4/5] md:col-span-7 md:-ml-[var(--gutter)] md:aspect-[7/8]" />
        <div className="col-span-12 space-y-5 md:col-span-4 md:col-start-9">
          <p className="t-h3" data-reveal>Our work starts with a place: a road, a platform, a building front. The size, material and artwork follow from it.</p>
          <p data-reveal>Printing is part of the same job. That includes work that never goes near a road, such as posters, shop banners and full sets of architectural drawings.</p>
          <dl className="t-small !mt-12" data-reveal>
            {[['Established', FOUNDED], ['Address', ADDRESS], ['Hours', OFFICE_HOURS]].map(([k, v]) => (
              <div key={k} className="rule grid grid-cols-[6rem_1fr] gap-4 py-3"><dt className="text-mute">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <CompanyRecord />
      <div className="wrap"><div className="rule" /></div>
      <WhyUs />
      <CallToAction title="Come in with a file, or just an idea of the place." />
    </>
  )
}
