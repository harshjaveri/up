import type { ReactNode } from 'react'
import Photo from '@/components/ui/Photo'
import type { Picture } from '@/types'

interface Props {
  title: string
  intro?: string
  items: { title: string; desc?: string }[]
  picture: Picture
  children?: ReactNode
}

/** Heading and picture on the left, ruled list on the right */
export default function WhyUs({ title, intro, items, picture, children }: Props) {
  return (
    <section className="section wrap grid-12 gap-y-14" aria-labelledby="why">
      <div className="col-span-12 md:col-span-5">
        <h2 id="why" className="t-h2" data-reveal>{title}</h2>
        {intro && <p className="mt-7 max-w-[44ch]" data-reveal>{intro}</p>}
        <Photo picture={picture} sizes="(min-width: 768px) 40vw, 100vw" drift clip className="mt-12 aspect-[10/7] md:mt-20" />
      </div>
      <div className="col-span-12 md:col-span-6 md:col-start-7">
        <ul>
          {items.map((r) => (
            <li key={r.title} className="rule py-8 last:border-b last:border-[var(--line)] md:py-11" data-reveal>
              <h3 className="t-lead !text-[clamp(1.5rem,2.3vw,2.4rem)]">{r.title}</h3>
              {r.desc && <p className="mt-4 max-w-[46ch] text-mute">{r.desc}</p>}
            </li>
          ))}
        </ul>
        {children && <div className="mt-10" data-reveal>{children}</div>}
      </div>
    </section>
  )
}
