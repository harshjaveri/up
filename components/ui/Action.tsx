import Link from 'next/link'
import type { ReactNode } from 'react'
import Arrow from '@/components/ui/Arrow'

interface Props {
  href: string
  children: ReactNode
  /** solid and line are buttons; text is an underlined link */
  look?: 'solid' | 'line' | 'text'
  className?: string
}

const looks = { solid: 'btn', line: 'btn btn--line', text: 'link' }

export default function Action({ href, children, look = 'solid', className = '' }: Props) {
  const cls = `${looks[look]} ${className}`
  const inner = <><span>{children}</span><Arrow /></>
  if (/^https?:/.test(href)) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  }
  return <Link href={href} className={cls}>{inner}</Link>
}
