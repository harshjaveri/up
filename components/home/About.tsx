import Action from '@/components/ui/Action'
import Photo from '@/components/ui/Photo'
import { images } from '@/lib/images'
import { CITY, COMPANY_NAME, FOUNDED } from '@/lib/constants'

export default function About() {
  return (
    <section className="section wrap grid-12 items-end gap-y-12" aria-labelledby="about">
      <Photo picture={images.structure} sizes="(min-width: 768px) 34vw, 80vw" drift clip className="col-span-9 aspect-[4/5] md:col-span-4" />
      <div className="col-span-12 md:col-span-7 md:col-start-6">
        <h2 id="about" className="t-lead" data-reveal>
          {COMPANY_NAME} has worked in outdoor advertising since {FOUNDED}. We look after the whole job: the site, the structure, the print and the people who put it up.
        </h2>
        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-2" data-reveal>
          <p>We are based in {CITY} and work with businesses that need to be seen, and with architects and engineers who need drawings they can trust.</p>
          <div className="md:justify-self-end md:self-end"><Action href="/about" look="text">About the company</Action></div>
        </div>
      </div>
    </section>
  )
}
