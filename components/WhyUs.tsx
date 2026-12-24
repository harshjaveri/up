import Photo from '@/components/ui/Photo'
import { reasons } from '@/lib/data'
import { images } from '@/lib/images'

export default function WhyUs() {
  return (
    <section className="section wrap grid-12 gap-y-14" aria-labelledby="why">
      <div className="col-span-12 md:col-span-5">
        <h2 id="why" className="t-h2" data-reveal>Why people bring us the job</h2>
        <Photo picture={images.shelter} sizes="(min-width: 768px) 40vw, 100vw" drift clip className="mt-12 aspect-[10/7] md:mt-24" />
      </div>
      <dl className="col-span-12 md:col-span-6 md:col-start-7">
        {reasons.map((r) => (
          <div key={r.title} className="rule py-8 last:border-b last:border-[var(--line)] md:py-11" data-reveal>
            <dt className="t-lead !text-[clamp(1.5rem,2.3vw,2.4rem)]">{r.title}</dt>
            <dd className="mt-4 max-w-[46ch] text-mute">{r.desc}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
