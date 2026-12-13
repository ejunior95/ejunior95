import { useRef } from 'react'
import { BadgeCheck, GraduationCap, School } from 'lucide-react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { useBatchReveal } from '../hooks/useBatchReveal'
import Card from './ui/Card'
import type { CardVariant } from './ui/Card'
import SectionHeading from './ui/SectionHeading'
import './Education.css'

export type EducationKind = 'degree' | 'technical' | 'certification'

export interface EducationItem {
  id: string
  kind: EducationKind
  title: string
  institution: string
  detail?: string
  inProgress?: boolean
}

interface EducationProps {
  education: EducationItem[]
}

const VARIANTS: Record<EducationKind, CardVariant> = {
  degree: 'glow-green',
  technical: 'glow-mint',
  certification: 'glow-gray'
}

const ICONS = {
  degree: GraduationCap,
  technical: School,
  certification: BadgeCheck
} as const

/** Degrees and certifications as "glow" cards lit from the top-right corner. */
function Education({ education }: EducationProps) {
  const { language } = useLanguage()
  const t = translations[language].education
  const ref = useRef<HTMLElement>(null)

  useBatchReveal(ref, '.education__item')

  return (
    <section id="education" className="section education" ref={ref} aria-labelledby="education-title">
      <div className="container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} titleId="education-title" />

        <ul className="education__grid">
          {education.map(item => {
            const Icon = ICONS[item.kind]

            return (
              <li key={item.id} className="education__item">
                <Card variant={VARIANTS[item.kind]} contentClassName="education__content">
                  <div className="education__top">
                    <span className="education__kind">{t[item.kind]}</span>
                    <Icon className="education__icon" size={26} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <div className="education__body">
                    {item.inProgress && <span className="education__badge">{t.inProgress}</span>}
                    <h3 className="education__title">{item.title}</h3>
                    <p className="education__institution">{item.institution}</p>
                    {item.detail && <p className="education__detail">{item.detail}</p>}
                  </div>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Education
