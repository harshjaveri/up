'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { lockScroll, setLenis } from '@/lib/scroll'

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // A route change always releases any scroll lock left by the menu or viewer
  useEffect(() => { lockScroll(false) }, [pathname])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cancelled = false
    let cleanup = () => {}

    const init = async () => {
      try {
        const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
          import('lenis'), import('gsap'), import('gsap/ScrollTrigger'),
        ])
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)
        const lenis = new Lenis({ lerp: 0.12, smoothWheel: true })
        const tick = (time: number) => lenis.raf(time * 1000)
        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add(tick)
        setLenis(lenis)
        cleanup = () => {
          gsap.ticker.remove(tick)
          setLenis(null)
          lenis.destroy()
        }
      } catch (error) {
        // Native scrolling still works
        console.warn('[LenisProvider] Failed to load smooth scroll library:', error)
      }
    }
    init()

    return () => { cancelled = true; cleanup() }
  }, [])

  return <>{children}</>
}
