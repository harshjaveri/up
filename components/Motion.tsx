'use client'
import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector)

/**
 * All scroll and entrance animation, driven by data attributes so that pages
 * can stay server components:
 *   data-lines   headline words, revealed line by line on load
 *   data-reveal  fade and rise when scrolled to
 *   data-clip    image wipe when scrolled to (data-clip="load" plays at once)
 *   data-drift   slow parallax inside a .frame
 *   data-draw    a rule drawn left to right with the scroll
 */
export default function Motion() {
  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      all('[data-lines]').forEach((el) => {
        const lines = new Map<number, HTMLElement[]>()
        el.querySelectorAll<HTMLElement>('.word').forEach((word) => {
          const line = lines.get(word.offsetTop) ?? []
          line.push(word.firstElementChild as HTMLElement)
          lines.set(word.offsetTop, line)
        })
        let i = 0
        lines.forEach((words) => {
          gsap.fromTo(words, { yPercent: 115, visibility: 'visible' }, { yPercent: 0, duration: 1.25, ease: 'expo.out', delay: 0.12 + i++ * 0.13 })
        })
      })

      const wipe = (el: HTMLElement, delay = 0) => {
        gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)', visibility: 'visible' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'expo.inOut', delay })
        const img = el.querySelector('img')
        // Clear the inline transform afterwards so the CSS hover zoom can take over
        if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.7, ease: 'expo.out', delay: delay + 0.25, clearProps: 'transform' })
      }

      const reveals = all('[data-reveal]')
      gsap.set(reveals, { autoAlpha: 0, y: 36 })

      // One-off entrances use an observer, not ScrollTrigger's `once`, which
      // throws when the page loads already scrolled past the trigger. The tall
      // top margin counts everything above the fold line as seen, so jumping
      // down the page never leaves a gap behind.
      const observer = new IntersectionObserver((entries) => {
        const seen = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement)
        seen.forEach((el) => observer.unobserve(el))
        const rising = seen.filter((el) => 'reveal' in el.dataset)
        if (rising.length) gsap.to(rising, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09 })
        seen.filter((el) => 'clip' in el.dataset).forEach((el) => wipe(el))
      }, { rootMargin: '100000px 0px -10% 0px' })

      reveals.forEach((el) => observer.observe(el))
      all('[data-clip]').forEach((el) => (el.dataset.clip === 'load' ? wipe(el, 0.25) : observer.observe(el)))

      all('[data-drift]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -5 }, {
          yPercent: 5, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      all('[data-draw]').forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 35%', scrub: 0.6 },
        })
      })

      return () => observer.disconnect()
    })

    window.__motionReady = true
    // Late font swaps and the page-in transform both shift trigger positions
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    const settled = window.setTimeout(refresh, 700)

    return () => {
      window.clearTimeout(settled)
      mm.revert()
    }
  }, [])

  return null
}
