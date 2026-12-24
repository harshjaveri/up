import { processSteps } from '@/lib/data'

export default function Process() {
  return (
    <section className="on-dark section bg-ink text-paper" aria-labelledby="process">
      <div className="wrap">
        <h2 id="process" className="t-h2 max-w-[14ch]" data-reveal>From brief to building in five steps</h2>
        <div className="mt-14 hidden h-px bg-olive md:mt-28 lg:block" data-draw />
        <ol className="grid gap-x-7 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <li key={s.title} className="rule mt-10 pt-5 lg:mt-0 lg:border-0 lg:pt-7" data-reveal>
              <span className="text-olive">{i + 1}</span>
              <h3 className="t-h3 mt-6 lg:mt-20">{s.title}</h3>
              <p className="mt-3 max-w-[32ch] text-paper/75">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
