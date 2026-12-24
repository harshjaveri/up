'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { services } from '@/lib/data'
import Arrow from '@/components/ui/Arrow'
import Photo from '@/components/ui/Photo'

export default function ServicesIndex() {
  const [active, setActive] = useState(0)

  return (
    <section className="wrap" aria-labelledby="services">
      <h2 id="services" className="t-h2 mb-10 md:mb-20" data-reveal>What we print and place</h2>
      <div className="grid-12">
        <ul className="col-span-12 lg:col-span-7">
          {services.map((s, i) => (
            <li key={s.slug} className="rule last:border-b last:border-[var(--line)]" data-reveal>
              <Link
                href={`/services#${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="row group block py-6 md:py-8"
              >
                <Photo picture={s.image} sizes="100vw" className="mb-5 aspect-[3/2] lg:hidden" />
                <span className="flex items-start justify-between gap-6">
                  <span className={`text-[clamp(1.8rem,3.3vw,3.5rem)] font-medium leading-[1.02] tracking-[-.038em] transition-transform duration-700 ease-studio ${active === i ? 'lg:translate-x-4' : ''}`}>{s.title}</span>
                  <span className="mt-2 text-xl md:mt-3"><Arrow /></span>
                </span>
                <span className={`mt-3 block max-w-md text-mute transition-transform duration-700 ease-studio ${active === i ? 'lg:translate-x-4' : ''}`}>{s.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="col-span-4 col-start-9 hidden lg:block" aria-hidden="true">
          <div className="frame sticky top-28 aspect-[4/5]" data-clip>
            {services.map((s, i) => (
              <div key={s.slug} className={`preview ${active === i ? 'is-active' : ''}`}>
                <Image src={s.image.src} alt="" fill sizes="34vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
