import { useRef } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import ScrollRevealText from './motion/ScrollRevealText'
import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'
import portrait from '../assets/portrait.webp'
import './About.css'

type Token = [kind: 'comment' | 'keyword' | 'var' | 'prop' | 'string' | 'punct' | 'plain', text: string]

function About() {
  const { language } = useLanguage()
  const t = translations[language].about
  const sectionRef = useRef<HTMLElement>(null)
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()
  const { copied, copy } = useCopyToClipboard()

  // Gentle parallax: the photo drifts inside its frame while the card scrolls past.
  // It is scaled up just enough that the drift never uncovers an edge.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '.about__photo',
          { yPercent: -4, scale: 1.1 },
          {
            yPercent: 4,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: { trigger: '.about__portrait', start: 'top bottom', end: 'bottom top', scrub: true }
          }
        )
      })
    },
    { scope: sectionRef }
  )

  const prop = (name: string, value: Token[]): Token[] => [['plain', '  '], ['prop', name], ['punct', ': '], ...value, ['punct', ',']]
  const str = (value: string): Token => ['string', `"${value}"`]

  const code: Token[][] = [
    [['comment', `// ${t.codeFile}`]],
    [['keyword', 'const'], ['plain', ' '], ['var', 'developer'], ['punct', ' = {']],
    prop('name', [str(t.codeName)]),
    prop('location', [str(t.codeLocation)]),
    prop('experience', [str(t.codeExperience)]),
    prop('stack', [['punct', '['], str('TypeScript'), ['punct', ', '], str('Angular'), ['punct', ', '], str('React'), ['punct', ', '], str('Node.js'), ['punct', ']']]),
    prop('status', [str(t.codeStatus)]),
    [['punct', '};']]
  ]
  const plainCode = code.map(line => line.map(([, text]) => text).join('')).join('\n')

  return (
    <section id="about" ref={sectionRef} className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          eyebrow={t.eyebrow}
          titleId="about-title"
          className="about__heading"
          title={<ScrollRevealText text={t.statement} />}
        />

        <div ref={ref} className={`about__grid ${isVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
          <Card className="about__portrait" contentClassName="about__portrait-content">
            <figure className="about__figure">
              <img
                className="about__photo"
                src={portrait}
                alt={t.photoAlt}
                width={920}
                height={1150}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="about__caption">
                <span className="about__name">{t.photoName}</span>
                <span className="about__role">{t.photoRole}</span>
              </figcaption>
            </figure>
          </Card>

          <div className="about__details">
            <p className="about__bio">{t.bio}</p>

            <Card className="code-card" contentClassName="code-card__content">
              <div className="code-card__bar">
                <span className="code-card__file">{t.codeFile}</span>
                <button type="button" className="code-card__copy" onClick={() => copy(plainCode)}>
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? t.copied : t.copy}</span>
                </button>
              </div>
              <pre className="code-card__pre">
                <code>
                  {code.map((line, i) => (
                    <span key={i} className="code-line">
                      <span className="code-line__number" aria-hidden="true">{i + 1}</span>
                      <span>
                        {line.map(([kind, text], j) => (
                          <span key={j} className={`tok-${kind}`}>{text}</span>
                        ))}
                      </span>
                    </span>
                  ))}
                </code>
              </pre>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
