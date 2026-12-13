import type { RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../lib/gsap'

/**
 * Staggered blur-in for repeated items (cards, rows) as they enter the
 * viewport, in batches. With reduced motion nothing is ever hidden.
 */
export function useBatchReveal(
  scope: RefObject<HTMLElement | null>,
  selector: string,
  dependencies: unknown[] = []
) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      const items = Array.from(root.querySelectorAll<HTMLElement>(selector))
      if (items.length === 0) return

      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.set(items, { opacity: 0, y: 32, filter: 'blur(8px)' })
        ScrollTrigger.batch(items, {
          start: 'top 92%',
          once: true,
          onEnter: batch =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.8,
              stagger: 0.08,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'filter,transform'
            })
        })
      })
    },
    { scope, dependencies, revertOnUpdate: true }
  )
}
