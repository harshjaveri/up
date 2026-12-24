import type { Metadata } from 'next'
import CallToAction from '@/components/CallToAction'
import Process from '@/components/Process'
import Action from '@/components/ui/Action'
import PageHeader from '@/components/ui/PageHeader'
import Photo from '@/components/ui/Photo'
import WhatsAppAction from '@/components/ui/WhatsAppAction'
import { servicesDetailed } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Services',
  description: 'End-to-end outdoor advertising services — from concept and printing to installation and campaign analytics. One partner for all your outdoor needs.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Services">
        End-to-end outdoor advertising services — from concept and printing to installation and campaign analytics. One partner for all your outdoor needs.
      </PageHeader>

      {servicesDetailed.map((s, i) => {
        const flip = i % 2 === 1
        const landscape = typeof s.image.src === 'string' || s.image.src.width > s.image.src.height
        return (
          <section key={s.slug} id={s.slug} className="wrap" aria-labelledby={`${s.slug}-title`}>
            <div className="rule grid-12 gap-y-10 py-14 md:py-24">
              <Photo
                picture={s.image}
                sizes="(min-width: 768px) 55vw, 100vw"
                clip
                drift
                className={`col-span-12 self-start ${landscape ? 'aspect-[10/7] md:col-span-7' : 'aspect-[4/5] md:col-span-5'} ${flip ? 'md:order-2 md:col-end-13' : ''}`}
              />
              <div className={`col-span-12 flex flex-col md:col-span-5 ${flip ? 'md:col-start-1' : landscape ? 'md:col-start-8 md:pl-8' : 'md:col-start-7'}`}>
                <h2 id={`${s.slug}-title`} className="t-h2 !text-[clamp(2.2rem,3.9vw,4.2rem)]" data-reveal>{s.title}</h2>
                <p className="mt-6 max-w-[42ch] text-[1.1875rem]" data-reveal>{s.desc}</p>
                <ul className="mt-10 grid gap-x-6 sm:grid-cols-2 md:mt-12" data-reveal>
                  {s.features.map((f) => <li key={f} className="rule py-3">{f}</li>)}
                </ul>
                <p className="rule pt-3 text-moss" data-reveal>{s.locations}{s.tag && ` · ${s.tag}`}</p>
                <div className="mt-10 flex flex-wrap gap-3" data-reveal>
                  <Action href={`/contact?service=${encodeURIComponent(s.option)}`}>Get a Free Quote</Action>
                  <WhatsAppAction message={`Hello, I'm interested in ${s.title} with Upendra Publicity.`} />
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <Process />
      <CallToAction
        title="Ready to Launch Your Campaign?"
        text="Get a customised proposal with site recommendations, footfall data, and transparent pricing in 24 hours."
        action="Request a Proposal"
      />
    </>
  )
}
