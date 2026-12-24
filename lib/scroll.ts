import type Lenis from 'lenis'

let lenis: Lenis | null = null
export const setLenis = (instance: Lenis | null) => { lenis = instance }

/** Freeze page scrolling while the menu or project viewer is open. */
export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle('is-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}
