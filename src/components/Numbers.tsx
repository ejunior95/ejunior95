import { useRef } from 'react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { useBatchReveal } from '../hooks/useBatchReveal'
import CountUp from './motion/CountUp'
import './Numbers.css'

interface NumbersProps {
  /** Number of companies, derived from the experience list. */
  companies: number
}

/** Two-line statement followed by big animated numbers. */
function Numbers({ companies }: NumbersProps) {
  const { language } = useLanguage()
  const t = translations[language].numbers
  const ref = useRef<HTMLElement>(null)

  useBatchReveal(ref, '.numbers__line, .numbers__item')

  const stats = [
    { id: 'years', value: 10, prefix: '+', label: t.yearsLabel },
    { id: 'projects', value: 10, prefix: '+', label: t.projectsLabel },
    { id: 'companies', value: companies, label: t.companiesLabel },
    { id: 'packages', value: 2, label: t.packagesLabel }
  ]

  return (
    <section className="section numbers" ref={ref} aria-labelledby="numbers-title">
      <div className="numbers__glow" aria-hidden="true" />
      <div className="container">
        <h2 id="numbers-title" className="numbers__title">
          <span className="numbers__line">{t.titleLine1}</span>
          <span className="numbers__line numbers__line--accent">{t.titleLine2}</span>
        </h2>

        <dl className="numbers__grid">
          {stats.map(stat => (
            <div key={stat.id} className="numbers__item">
              <dt className="numbers__label">{stat.label}</dt>
              <dd className="numbers__value">
                <CountUp value={stat.value} prefix={stat.prefix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Numbers
