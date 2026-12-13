import { useRef } from 'react'
import { MapPin } from 'lucide-react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { useBatchReveal } from '../hooks/useBatchReveal'
import SectionHeading from './ui/SectionHeading'
import './Experience.css'

export interface ExperienceItem {
  company: string
  role: string
  period: string
  duration: string
  location: string
  description: string
  startMonth: number
  startYear: number
  endMonth?: number
  endYear?: number
}

interface ExperienceProps {
  experiences: ExperienceItem[]
}

/** Career as large bordered rows, most recent first. */
function Experience({ experiences }: ExperienceProps) {
  const { language } = useLanguage()
  const t = translations[language].experience
  const ref = useRef<HTMLElement>(null)

  useBatchReveal(ref, '.experience__row')

  return (
    <section id="experience" className="section experience" ref={ref} aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} titleId="experience-title" />

        <ol className="experience__list">
          {experiences.map(exp => {
            const current = exp.endYear === undefined

            return (
              <li key={exp.company} className="experience__row">
                <div className="experience__when">
                  <p className="experience__period">{exp.period}</p>
                  <p className="experience__duration">{exp.duration}</p>
                </div>

                <div className="experience__who">
                  <h3 className="experience__company">
                    {exp.company}
                    {current && <span className="experience__badge">{t.current}</span>}
                  </h3>
                  <p className="experience__role">{exp.role}</p>
                </div>

                <p className="experience__description">{exp.description}</p>

                <p className="experience__location">
                  <MapPin size={14} aria-hidden="true" />
                  {exp.location}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experience
