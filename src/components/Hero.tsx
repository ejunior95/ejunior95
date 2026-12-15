import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import Aurora from './motion/Aurora'
import SplitText from './motion/SplitText'
import Button from './ui/Button'
import avatar from '../assets/avatar.webp'
import './Hero.css'

interface HeroProps {
  onNavClick: (e: React.MouseEvent<HTMLElement>, targetId: string) => void
}

function Hero({ onNavClick }: HeroProps) {
  const { language } = useLanguage()
  const t = translations[language].hero
  const ref = useRef<HTMLElement>(null)
  // The first name is set larger, spanning the same width as the surnames below.
  const [firstName, ...surnames] = t.name.split(' ')

  // Intro: eyebrow → name word by word (blur-in) → lead and buttons.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.hero__eyebrow', { opacity: 0, y: 12, filter: 'blur(8px)', duration: 0.6 })
          .from('.hero__title .split-word', { opacity: 0, filter: 'blur(10px)', duration: 0.85, stagger: 0.15 }, '-=0.3')
          .from(['.hero__lead', '.hero__actions'], { opacity: 0, y: 16, filter: 'blur(8px)', duration: 0.7, stagger: 0.12 }, '-=0.45')
      })
    },
    { scope: ref }
  )

  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero__bg" aria-hidden="true">
        <Aurora />
        <div className="hero__grain" />
      </div>

      <div className="container hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__avatar" aria-hidden="true">
            <img src={avatar} alt="" width={96} height={96} />
            <span className="hero__status" />
          </span>
          {t.eyebrow}
        </p>
        <h1 className="hero__title">
          <span className="hero__name-first">
            <SplitText text={firstName} />
          </span>{' '}
          <span className="hero__name-last">
            <SplitText text={surnames.join(' ')} />
          </span>
        </h1>
        <p className="hero__lead">{t.lead}</p>
        <div className="hero__actions">
          <Button href="#contact" onClick={(e) => onNavClick(e, 'contact')}>
            {t.ctaPrimary}
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Button href="#projects" variant="secondary" onClick={(e) => onNavClick(e, 'projects')}>
            {t.ctaSecondary}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
