'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { mediaCategories, servicesDetailed } from '@/lib/data'
import { lockScroll } from '@/lib/scroll'
import type { MediaCategory } from '@/types'
import Action from '@/components/ui/Action'
import Photo from '@/components/ui/Photo'
import WhatsAppAction from '@/components/ui/WhatsAppAction'

interface Item { key: string; src: string; location: string; category: MediaCategory }

const items: Item[] = mediaCategories.flatMap((category) =>
  category.photos.map((photo, i) => ({ ...photo, key: `${category.id}-${i}`, category })))

const quoteHref = (category: MediaCategory) => {
  const service = servicesDetailed.find((s) => s.slug === category.id)
  return `/contact?service=${encodeURIComponent(service?.option ?? '')}`
}

// Shape and place of each tile, repeated down the page
const layouts = [
  { ratio: '16 / 9', place: 'md:col-span-8' },
  { ratio: '4 / 5', place: 'md:col-span-4 lg:mt-40' },
  { ratio: '10 / 7', place: 'md:col-span-5 lg:mt-6' },
  { ratio: '4 / 5', place: 'md:col-span-4 md:col-start-9 lg:-mt-10' },
  { ratio: '10 / 7', place: 'md:col-span-7 md:col-start-1 lg:-mt-28' },
  { ratio: '4 / 5', place: 'md:col-span-4 md:col-start-9' },
]

interface Props {
  /** Show one photo from each of the first N categories, without filters */
  featured?: number
}

export default function ProjectGallery({ featured }: Props) {
  const pool = featured ? mediaCategories.slice(0, featured).map((c) => items.find((i) => i.category === c)!) : items
  const [filter, setFilter] = useState('')
  const [touched, setTouched] = useState(false)
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  const shown = filter ? pool.filter((p) => p.category.id === filter) : pool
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
      {!featured && (
        <div className="mb-6 flex flex-wrap gap-x-8 gap-y-2" role="group" aria-label="Filter by category" data-reveal>
          {[{ id: '', title: 'All' }, ...mediaCategories].map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={filter === s.id}
              onClick={() => { setFilter(s.id); setTouched(true) }}
              className={`link link--quiet min-h-[44px] ${filter === s.id ? '[--from:1]' : 'text-mute'}`}
            >
              {s.title}
            </button>
          ))}
        </div>
      )}

      {!featured && <p className="mb-14 min-h-[1.6em] text-mute" aria-live="polite">{filter && `${mediaCategories.find((c) => c.id === filter)?.count} Locations`}</p>}

      <ul className="grid-12 gap-y-14 md:gap-y-20">
        {shown.map((p, i) => {
          const layout = layouts[i % layouts.length]
          // Filtered sets are short, so they use an even grid instead
          const { ratio, place } = filter ? { ratio: '10 / 7', place: 'md:col-span-6' } : layout
          return (
            <li key={`${filter}${p.key}`} className={`col-span-12 ${place} ${touched ? 'tile-in' : ''}`}>
              <button type="button" onClick={() => setIndex(i)} className="group block w-full text-left" aria-haspopup="dialog">
                <div style={{ aspectRatio: ratio }}>
                  <Photo picture={{ src: p.src, alt: p.location }} sizes="(min-width: 768px) 60vw, 100vw" zoom clip={!touched} className="h-full" />
                </div>
                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span className="t-h3 font-medium">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-studio group-hover:bg-[length:100%_1px]">{p.location}</span>
                  </span>
                  <span className="t-small shrink-0 text-mute">{p.category.title}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={current?.location}
        onKeyDown={onKeyDown}
        onClose={() => setIndex(null)}
        data-lenis-prevent
      >
        {current && (
          <div className="flex min-h-full flex-col lg:h-full lg:flex-row">
            <div className="flex min-h-0 flex-1 items-center justify-center bg-shade p-4 md:p-10">
              <div
                key={current.key}
                className="viewer-slide relative w-full lg:max-h-full"
                style={{ aspectRatio: '3 / 2', maxWidth: 'calc((100dvh - 80px) * 1.5)' }}
              >
                <Photo picture={{ src: current.src.replace('w=800', 'w=1600'), alt: current.location }} sizes="(min-width: 1024px) 70vw, 100vw" className="h-full" />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-10 p-6 md:p-10 lg:w-[400px] lg:overflow-y-auto">
              <div className="flex items-center justify-between">
                <p className="t-small text-mute" aria-live="polite">{(index ?? 0) + 1} of {shown.length}</p>
                <button type="button" autoFocus className="link min-h-[44px]" onClick={() => dialog.current?.close()}>Close</button>
              </div>
              <div>
                <h2 className="t-h2 !text-[clamp(2rem,2.7vw,2.7rem)]">{current.location}</h2>
                <dl className="t-small mt-8">
                  {[['Category', current.category.title], ['Network', `${current.category.count} locations`]].map(([k, v]) => (
                    <div key={k} className="rule grid grid-cols-[6rem_1fr] gap-4 py-2.5">
                      <dt className="text-mute">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-col gap-3">
                  <Action href={quoteHref(current.category)}>Get a Free Quote</Action>
                  <WhatsAppAction message={`Hello, I'm interested in ${current.category.title} at ${current.location}.`} />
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
