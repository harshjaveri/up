import { brands, showCompanyRecord, stats, timeline } from '@/lib/data'

/** Figures, history and clients. Off until checked: see showCompanyRecord in lib/data.ts */
export default function CompanyRecord() {
  if (!showCompanyRecord) return null

  return (
    <section className="wrap pb-[clamp(88px,13vw,208px)]" aria-label="Company record">
      <dl className="grid grid-cols-2 gap-x-7 gap-y-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rule flex flex-col-reverse justify-end pt-4" data-reveal>
            <dt className="text-mute">{s.label}</dt>
            <dd className="t-h2">{s.value}</dd>
          </div>
        ))}
      </dl>
      <ol className="mt-24">
        {timeline.map((e) => (
          <li key={e.year} className="rule grid-12 gap-y-2 py-7" data-reveal>
            <span className="t-h3 col-span-12 md:col-span-3">{e.year}</span>
            <h3 className="t-h3 col-span-12 md:col-span-4">{e.title}</h3>
            <p className="col-span-12 text-mute md:col-span-5">{e.desc}</p>
          </li>
        ))}
      </ol>
      <p className="t-lead mt-24" data-reveal>{brands.join(', ')}</p>
    </section>
  )
}
