import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { BrainCircuit, Container, Database, Layers, Monitor, Network, Server } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'
import './Skills.css'

interface SkillGroup {
  id: string
  category: string
  items: string[]
}

interface SkillsProps {
  skills: SkillGroup[]
}

const ICONS: Record<string, LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  devops: Container,
  aiml: BrainCircuit,
  microservices: Network
}

/** Same query as the fan layout in Skills.css (needs a real pointer to hover). */
const FAN_MEDIA = '(min-width: 1025px) and (hover: hover)'

function Skills({ skills }: SkillsProps) {
  const { language } = useLanguage()
  const t = translations[language].skills
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      if (!root) return
      const fan = root.querySelector('.skills__fan')
      const cards = root.querySelectorAll('.skills__card')

      gsap.matchMedia().add({ fanned: FAN_MEDIA, motion: MOTION_OK }, context => {
        const { fanned, motion } = context.conditions ?? {}
        if (!motion) return

        if (fanned) {
          // The deck starts stacked in the centre and opens into a fan.
          gsap.fromTo(
            cards,
            { '--fan': 0, opacity: 0 },
            {
              '--fan': 1,
              opacity: 1,
              duration: 1.2,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: { trigger: fan, start: 'top 75%', once: true }
            }
          )
          return
        }

        // Grid (small or touch screens): a simple blur-in is enough.
        gsap.from(cards, {
          opacity: 0,
          y: 32,
          filter: 'blur(8px)',
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'opacity,transform,filter',
          scrollTrigger: { trigger: fan, start: 'top 85%', once: true }
        })
      })
    },
    { scope: ref }
  )

  const fanStyle = { '--count': skills.length } as CSSProperties

  return (
    <section id="skills" className="section skills" ref={ref} aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} titleId="skills-title" align="center" />

        <ul className="skills__fan" style={fanStyle}>
          {skills.map((group, i) => {
            const Icon = ICONS[group.id] ?? Layers
            // Position in the fan: negative on the left, 0 in the middle.
            const cardStyle = { '--offset': i - (skills.length - 1) / 2, '--z': i + 1 } as CSSProperties

            return (
              <li key={group.id} className="skills__card" style={cardStyle} tabIndex={0}>
                <Card interactive contentClassName="skills__content">
                  <span className="skills__icon">
                    <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="skills__name">{group.category}</h3>
                  <p className="skills__count">
                    {group.items.length} {t.technologies}
                  </p>
                  <ul className="skills__items card__reveal">
                    {group.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              </li>
            )
          })}
        </ul>

        <p className="skills__hint">{t.hint}</p>
      </div>
    </section>
  )
}

export default Skills
