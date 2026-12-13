import { useRef } from 'react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import SplitText from './motion/SplitText'
import './Interlude.css'

/**
 * 300vh section with a 100vh sticky stage: while it is pinned, each
 * character of the giant statement lights up (20% → 100% opacity) with the
 * scroll, then the caption blurs in.
 */
function Interlude() {
  const { language } = useLanguage()
  const t = translations[language].interlude
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      if (!root) return
      const chars = root.querySelectorAll('.split-char')
      const caption = root.querySelector('.interlude__caption')

      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true }
          })
          .fromTo(chars, { opacity: 0.2 }, { opacity: 1, ease: 'none', duration: 0.4, stagger: 0.05 })
          .fromTo(
            caption,
            { opacity: 0, y: 24, filter: 'blur(24px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', ease: 'none', duration: 1 },
            '+=0.2'
          )
          // Hold the finished frame for a moment before the section unpins.
          .to({}, { duration: 0.8 })
      })
    },
    { scope: ref, dependencies: [language], revertOnUpdate: true }
  )

  return (
    <section className="interlude" ref={ref} aria-labelledby="interlude-title">
      <div className="interlude__sticky">
        <div className="interlude__glow" aria-hidden="true" />
        <div className="container interlude__inner">
          <h2 id="interlude-title" className="interlude__title">
            <span className="interlude__line"><SplitText text={t.line1} mode="chars" /></span>
            <span className="interlude__line"><SplitText text={t.line2} mode="chars" /></span>
          </h2>
          <p className="interlude__caption">{t.caption}</p>
        </div>
      </div>
    </section>
  )
}

export default Interlude
