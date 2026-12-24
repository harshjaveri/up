import type { Metadata } from 'next'
import CallToAction from '@/components/CallToAction'
import Stats from '@/components/Stats'
import WhyUs from '@/components/WhyUs'
import PageHeader from '@/components/ui/PageHeader'
import Photo from '@/components/ui/Photo'
import { timeline, values } from '@/lib/data'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Since 1965, Upendra Publicity has been shaping the outdoor advertising landscape of Maharashtra.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Six Decades of Outdoor Mastery">
        Since 1965, Upendra Publicity has been shaping the outdoor advertising landscape of Maharashtra — from a single hoarding in Aurangabad to a 500+ display network spanning every corner of the state.
      </PageHeader>

      <section className="wrap" aria-labelledby="who">
        <div className="grid-12 items-end gap-y-12">
          <Photo picture={images.atrium} sizes="(min-width: 768px) 50vw, 100vw" priority drift clip className="col-span-12 aspect-[4/5] md:col-span-6 md:-ml-[var(--gutter)]" />
          <div className="col-span-12 space-y-6 md:col-span-5 md:col-start-8">
            <h2 id="who" className="t-h2 !text-[clamp(2.2rem,3.7vw,4rem)]" data-reveal>Maharashtra&apos;s Most Trusted Name in Outdoor Advertising</h2>
            <p className="!mt-10" data-reveal>Upendra Publicity is a full-service outdoor advertising company headquartered in Chhatrapati Sambhajinagar, Maharashtra. We specialise in end-to-end campaign delivery — from site selection and creative production to installation, monitoring, and reporting.</p>
            <p data-reveal>Our proprietary network of premium outdoor locations covers highways, city centres, transit hubs, malls, and airports across all 18 revenue districts of Maharashtra — giving your brand unmatched geographic reach.</p>
          </div>
        </div>
        <Stats />
      </section>

      <figure className="section wrap grid-12">
        <blockquote className="t-h2 col-span-12 !text-[clamp(1.9rem,4.1vw,4.4rem)] !leading-[1.06] lg:col-span-10 lg:col-start-3" data-reveal>
          <p>Our vision is to make every outdoor advertising investment in Maharashtra a measurable, premium experience — from the first impression to the final conversion.</p>
        </blockquote>
        <figcaption className="col-span-12 mt-8 text-mute lg:col-span-10 lg:col-start-3" data-reveal>Upendra Publicity, Leadership Vision</figcaption>
      </figure>

      <section className="on-dark section bg-ink text-paper" aria-labelledby="journey">
        <div className="wrap">
          <h2 id="journey" className="t-h2 mb-14 md:mb-24" data-reveal>60 Years in Six Moments</h2>
          <ol>
            {timeline.map((e) => (
              <li key={e.year} className="rule grid-12 gap-y-3 py-8 md:py-10" data-reveal>
                <span className="t-h2 col-span-12 text-olive md:col-span-4">{e.year}</span>
                <h3 className="t-h3 col-span-12 md:col-span-3">{e.title}</h3>
                <p className="col-span-12 text-paper/75 md:col-span-5">{e.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyUs title="What Drives Everything We Do" items={values} picture={images.posters} />
      <CallToAction
        title="Partner With Maharashtra's Best"
        text="Join 200+ brands who trust Upendra Publicity with their outdoor presence."
        action="Start a Conversation"
      />
    </>
  )
}
