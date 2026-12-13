import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Media query used by every scroll effect: no motion → final state only. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

// Web fonts change text metrics (and so every trigger position) after load.
if (typeof document !== 'undefined' && 'fonts' in document) {
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}

export { gsap, ScrollTrigger, useGSAP }
