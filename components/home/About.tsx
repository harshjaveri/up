import Action from '@/components/ui/Action'
import Photo from '@/components/ui/Photo'
import Stats from '@/components/Stats'
import { images } from '@/lib/images'

export default function About() {
  return (
    <section className="section wrap" aria-labelledby="about">
      <div className="grid-12 items-end gap-y-12">
        <Photo picture={images.structure} sizes="(min-width: 768px) 34vw, 80vw" drift clip className="col-span-9 aspect-[4/5] md:col-span-4" />
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <h2 id="about" className="t-h2" data-reveal>Maharashtra&apos;s Most Trusted Name in Outdoor Advertising</h2>
          <p className="mt-10 max-w-[58ch] text-[1.1875rem] md:mt-14" data-reveal>
            Upendra Publicity is a full-service outdoor advertising company headquartered in Chhatrapati Sambhajinagar, Maharashtra. We specialise in end-to-end campaign delivery — from site selection and creative production to installation, monitoring, and reporting.
          </p>
          <div className="mt-8" data-reveal><Action href="/about" look="text">Our Story</Action></div>
        </div>
      </div>
      <Stats />
    </section>
  )
}
