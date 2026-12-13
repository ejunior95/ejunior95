import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap'

interface CountUpProps {
  value: number
  prefix?: string
  /** Seconds. */
  duration?: number
}

/** Counts from 0 to `value` the first time it scrolls into view. */
function CountUp({ value, prefix = '', duration = 1.6 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const final = `${prefix}${value}`

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      gsap.matchMedia().add(MOTION_OK, () => {
        const counter = { val: 0 }
        el.textContent = `${prefix}0`
        gsap.to(counter, {
          val: value,
          duration,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.val)}`
          }
        })
        return () => {
          el.textContent = final
        }
      })
    },
    { scope: ref, dependencies: [final], revertOnUpdate: true }
  )

  return (
    <span className="count-up">
      <span className="sr-only">{final}</span>
      {/* key: a new value remounts the node GSAP writes into */}
      <span ref={ref} key={final} aria-hidden="true">{final}</span>
    </span>
  )
}

export default CountUp
