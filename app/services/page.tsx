import type { Metadata } from 'next'
import CallToAction from '@/components/CallToAction'
import Process from '@/components/Process'
import Action from '@/components/ui/Action'
import PageHeader from '@/components/ui/PageHeader'
import Photo from '@/components/ui/Photo'
import WhatsAppAction from '@/components/ui/WhatsAppAction'
import { services } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Outdoor advertising, large-format printing, posters, banners, and architectural and CAD drawing prints from Upendra Publicity.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Five ways to put ink in public.">
        Take one service or the whole chain. Every quote is based on size, material and where the work will go.
      </PageHeader>

      {services.map((s, i) => {
        const flip = i % 2 === 1
        const landscape = s.image.src.width > s.image.src.height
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
                <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-14" data-reveal>
                  {[['What is included', s.includes], ['Formats', s.formats]].map(([title, items]) => (
                    <div key={title as string}>
                      <h3 className="font-medium">{title}</h3>
                      <ul className="t-small mt-3 text-mute">
                        {(items as string[]).map((item) => <li key={item} className="rule py-2">{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-3" data-reveal>
                  <Action href={`/contact?service=${encodeURIComponent(s.title)}`}>Request a quote</Action>
                  <WhatsAppAction message={`Hello, I would like to ask about ${s.title.toLowerCase()}.`} />
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <Process />
      <CallToAction title="Have a file ready? Send us the size and we will price it." />
    </>
  )
}
