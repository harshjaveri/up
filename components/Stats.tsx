import { stats } from '@/lib/data'

export default function Stats() {
  return (
    <dl className="mt-20 grid grid-cols-2 gap-x-7 gap-y-10 md:mt-36 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rule flex flex-col-reverse justify-end gap-2 pt-5" data-reveal>
          <dt className="text-mute">{s.label}</dt>
          <dd className="t-h2 !text-[clamp(3rem,6.6vw,7rem)]">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}
