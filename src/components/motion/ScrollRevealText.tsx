import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap'
import SplitText from './SplitText'
import './ScrollRevealText.css'

interface ScrollRevealTextProps {
  text: string
  className?: string
}

/**
 * Word-by-word reveal tied to scroll: each word goes from 10% opacity and
 * blurred to fully visible while the block straightens from a 3° tilt.
 */
function ScrollRevealText({ text, className = '' }: ScrollRevealTextProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const words = el.querySelectorAll('.split-word')

      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          el,
          { rotate: 3, transformOrigin: '0% 50%' },
          {
            rotate: 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom 60%', scrub: true, once: true }
          }
        )
        gsap.fromTo(
          words,
          { opacity: 0.1, filter: 'blur(4px)' },
          {
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'none',
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 60%', scrub: true, once: true }
          }
        )
      })
    },
    { scope: ref, dependencies: [text], revertOnUpdate: true }
  )

  return (
    <span ref={ref} className={`scroll-reveal-text ${className}`.trim()}>
      <SplitText text={text} />
    </span>
  )
}

export default ScrollRevealText
