'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { services } from '@/lib/data'
import { lockScroll } from '@/lib/scroll'
import type { Project } from '@/types'
import Action from '@/components/ui/Action'
import Photo from '@/components/ui/Photo'
import WhatsAppAction from '@/components/ui/WhatsAppAction'

const serviceTitle = (slug: string) => services.find((s) => s.slug === slug)?.title ?? ''

// Column span, start and offset for each tile, repeated down the page.
// Portrait and landscape ratios match the source pictures.
const layouts = [
  'md:col-span-8',
  'md:col-span-4 lg:mt-40',
  'md:col-span-5 lg:mt-6',
  'md:col-span-4 md:col-start-9 lg:-mt-10',
  'md:col-span-7 md:col-start-1 lg:-mt-28',
  'md:col-span-5 lg:mt-24',
  'md:col-span-4 md:col-start-2 lg:mt-6',
  'md:col-span-6 md:col-start-7 lg:mt-24',
  'md:col-span-5 md:col-start-1 lg:mt-6',
]

interface Props {
  projects: Project[]
  filterable?: boolean
}

export default function ProjectGallery({ projects, filterable = false }: Props) {
  const [filter, setFilter] = useState('')
  const [touched, setTouched] = useState(false)
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  const shown = filter ? projects.filter((p) => p.service === filter) : projects
  const current = index === null ? null : shown[index]
  const step = useCallback(
    (by: number) => setIndex((i) => (i === null ? i : (i + by + shown.length) % shown.length)),
    [shown.length],
  )

  const isOpen = index !== null
  useEffect(() => {
    if (!isOpen) return
    const el = dialog.current
    el?.showModal()
    lockScroll(true)
    return () => { el?.close(); lockScroll(false) }
  }, [isOpen])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <>
      {filterable && (
        <div className="mb-14 flex flex-wrap gap-x-8 gap-y-2" role="group" aria-label="Filter projects by service" data-reveal>
          {[{ slug: '', title: 'All' }, ...services].map((s) => (
            <button
              key={s.slug}
              type="button"
              aria-pressed={filter === s.slug}
              onClick={() => { setFilter(s.slug); setTouched(true) }}
              className={`link link--quiet min-h-[44px] ${filter === s.slug ? '[--from:1]' : 'text-mute'}`}
            >
              {s.title}
            </button>
          ))}
        </div>
      )}

      <ul className="grid-12 gap-y-14 md:gap-y-20">
        {shown.map((p, i) => {
          const landscape = p.image.src.width > p.image.src.height
          // Filtered sets are short, so they use an even grid instead
          const place = filter ? (landscape ? 'md:col-span-7' : 'md:col-span-5') : layouts[i % layouts.length]
          return (
            <li key={`${filter}${p.slug}`} className={`col-span-12 ${place} ${touched ? 'tile-in' : ''}`}>
              <button type="button" onClick={() => setIndex(i)} className="group block w-full text-left" aria-haspopup="dialog">
                <div style={{ aspectRatio: `${p.image.src.width} / ${p.image.src.height}` }}>
                  <Photo picture={p.image} sizes="(min-width: 768px) 60vw, 100vw" zoom clip={!touched} className="h-full" />
                </div>
                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span className="t-h3 font-medium">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-studio group-hover:bg-[length:100%_1px]">{p.title}</span>
                  </span>
                  <span className="t-small shrink-0 text-mute">{serviceTitle(p.service)}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={current?.title}
        onKeyDown={onKeyDown}
        onClose={() => setIndex(null)}
        data-lenis-prevent
      >
        {current && (
          <div className="flex min-h-full flex-col lg:h-full lg:flex-row">
            <div className="flex min-h-0 flex-1 items-center justify-center bg-shade p-4 md:p-10">
              <div
                key={current.slug}
                className="viewer-slide relative w-full lg:max-h-full"
                style={{
                  aspectRatio: `${current.image.src.width} / ${current.image.src.height}`,
                  maxWidth: `calc((100dvh - 80px) * ${current.image.src.width / current.image.src.height})`,
                }}
              >
                <Photo picture={current.image} sizes="(min-width: 1024px) 70vw, 100vw" className="h-full" />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-10 p-6 md:p-10 lg:w-[400px] lg:overflow-y-auto">
              <div className="flex items-center justify-between">
                <p className="t-small text-mute" aria-live="polite">{(index ?? 0) + 1} of {shown.length}</p>
                <button type="button" autoFocus className="link min-h-[44px]" onClick={() => dialog.current?.close()}>Close</button>
              </div>
              <div>
                <h2 className="t-h2 !text-[clamp(2.2rem,3.2vw,3.2rem)]">{current.title}</h2>
                <p className="mt-5">{current.desc}</p>
                <dl className="t-small mt-8">
                  {[['Service', serviceTitle(current.service)], ['Client', current.client], ['Location', current.location], ['Year', current.year]].map(([k, v]) => (
                    <div key={k} className="rule grid grid-cols-[6rem_1fr] gap-4 py-2.5">
                      <dt className="text-mute">{k}</dt>
                      <dd className={v ? '' : 'text-moss'}>{v || 'To be added'}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-col gap-3">
                  <Action href={`/contact?service=${encodeURIComponent(serviceTitle(current.service))}`}>Quote for something similar</Action>
                  <WhatsAppAction message={`Hello, I saw "${current.title}" on your website and would like something similar.`} />
                </div>
              </div>
              <div className="rule flex justify-between pt-4">
                <button type="button" className="link link--quiet min-h-[44px]" onClick={() => step(-1)}>Previous</button>
                <button type="button" className="link link--quiet min-h-[44px]" onClick={() => step(1)}>Next</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
