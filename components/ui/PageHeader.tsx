import type { ReactNode } from 'react'
import Lines from '@/components/ui/Lines'

export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="wrap grid-12 pb-14 pt-[calc(var(--header)+clamp(56px,10vw,150px))] md:pb-24">
      <h1 className="t-page col-span-12"><Lines text={title} /></h1>
      {children && (
        <div className="t-lead col-span-12 mt-8 md:col-span-6 md:col-start-7 md:mt-14" data-reveal>{children}</div>
      )}
    </header>
  )
}
