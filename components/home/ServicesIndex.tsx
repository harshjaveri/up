'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { services, servicesDetailed } from '@/lib/data'
import Arrow from '@/components/ui/Arrow'
import Photo from '@/components/ui/Photo'

const pictureOf = (slug: string) => servicesDetailed.find((s) => s.slug === slug)!.image

export default function ServicesIndex() {
  const [active, setActive] = useState(0)

  return (
    <section className="wrap" aria-labelledby="services">
      <div className="grid-12 mb-10 items-end gap-y-5 md:mb-20">
        <h2 id="services" className="t-h2 col-span-12 md:col-span-7" data-reveal>What We Do</h2>
        <p className="col-span-12 max-w-sm text-mute md:col-span-4 md:col-start-9" data-reveal>Seven powerful formats spanning Maharashtra&apos;s outdoor landscape.</p>
      </div>
      <div className="grid-12">
        <ul className="col-span-12 lg:col-span-7">
          {services.map((s, i) => (
            <li key={s.slug} className="rule last:border-b last:border-[var(--line)]" data-reveal>
              <Link
                href={`/services#${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="row group block py-6 md:py-7"
              >
                <Photo picture={pictureOf(s.slug)} sizes="100vw" className="mb-5 aspect-[3/2] lg:hidden" />
                <span className="flex items-start justify-between gap-6">
                  <span className={`text-[clamp(1.8rem,3.3vw,3.5rem)] font-medium leading-[1.02] tracking-[-.038em] transition-transform duration-700 ease-studio ${active === i ? 'lg:translate-x-4' : ''}`}>{s.title}</span>
                  <span className="mt-2 text-xl md:mt-3"><Arrow /></span>
                </span>
                <span className={`mt-3 block max-w-md text-mute transition-transform duration-700 ease-studio ${active === i ? 'lg:translate-x-4' : ''}`}>{s.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="col-span-4 col-start-9 hidden lg:block" aria-hidden="true">
          <div className="frame sticky top-28 aspect-[4/5]" data-clip>
            {services.map((s, i) => (
              <div key={s.slug} className={`preview ${active === i ? 'is-active' : ''}`}>
                <Image src={pictureOf(s.slug).src} alt="" fill sizes="34vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
