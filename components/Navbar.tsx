'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { navLinks } from '@/lib/data'
import { ADDRESS, COMPANY_NAME, EMAIL, PHONE_HREF, PHONE_NUMBER } from '@/lib/constants'
import { lockScroll } from '@/lib/scroll'
import WhatsAppAction from '@/components/ui/WhatsAppAction'
import logo from '@/public/logo.png'

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => { setOpen(false); setHidden(false) }, [pathname])

  // Slide away going down the page, return going up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While open: page behind is inert, scroll is locked, Escape closes
  useEffect(() => {
    if (!open) return
    const shell = document.getElementById('shell')
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    lockScroll(true)
    shell?.setAttribute('inert', '')
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      shell?.removeAttribute('inert')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] h-[var(--header)] transition-[transform,background-color] duration-500 ease-studio focus-within:translate-y-0 ${hidden && !open ? '-translate-y-full' : ''} ${open ? 'bg-transparent' : 'bg-paper'}`}
      >
        <div className="wrap flex h-full items-center justify-between gap-4">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 text-[1.0625rem] font-medium leading-none tracking-[-.02em]">
            <Image src={logo} alt="" width={40} height={33} className="h-8 w-auto" priority />
            {COMPANY_NAME}
          </Link>
          <div className="flex items-center gap-7 md:gap-10">
            <Link href="/contact" onClick={() => setOpen(false)} className="link link--quiet !hidden sm:!inline-flex">Request a quote</Link>
            <button
              ref={toggle}
              type="button"
              className="flex h-11 items-center gap-3"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="grid text-right" aria-live="off">
                <span className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} aria-hidden={open}>Menu</span>
                <span className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? '' : 'opacity-0'}`} aria-hidden={!open}>Close</span>
              </span>
              <span className="relative block h-3 w-7" aria-hidden="true">
                <span className={`absolute left-0 top-[2px] h-[1.5px] w-full bg-current transition-transform duration-500 ease-studio ${open ? 'translate-y-[4px] rotate-[24deg]' : ''}`} />
                <span className={`absolute left-0 top-[10px] h-[1.5px] w-full bg-current transition-transform duration-500 ease-studio ${open ? '-translate-y-[4px] -rotate-[24deg]' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="menu" className={`menu fixed inset-0 z-50 overflow-y-auto bg-olive ${open ? 'is-open' : ''}`} data-lenis-prevent>
        <div className="wrap grid-12 min-h-full content-between gap-y-12 pb-10 pt-[calc(var(--header)+4vh)]">
          <nav aria-label="Main" className="col-span-12 lg:col-span-8">
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.href} data-item style={{ '--i': i } as React.CSSProperties}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className="link link--quiet !py-0 text-[clamp(3rem,min(13.5vw,14.2vh),8.5rem)] font-medium leading-[1.04] tracking-[-.05em]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-12 flex flex-col items-start gap-6 lg:col-span-4 lg:self-end" data-item style={{ '--i': navLinks.length } as React.CSSProperties}>
            <address className="not-italic leading-relaxed">
              {ADDRESS}<br />
              {PHONE_NUMBER && <><a className="link link--quiet !py-0" href={PHONE_HREF}>{PHONE_NUMBER}</a><br /></>}
              <a className="link link--quiet !py-0" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </address>
            <WhatsAppAction />
          </div>
        </div>
      </div>
    </>
  )
}
