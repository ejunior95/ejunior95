import { Bot, Container, GraduationCap, Languages, Package, ShieldCheck, Star, Trophy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import Marquee from './motion/Marquee'
import './Achievements.css'

/** One icon per entry of `translations.*.achievements.items`, same order. */
const ICONS: LucideIcon[] = [Trophy, Star, Languages, Container, Bot, GraduationCap, Package, ShieldCheck]

/** Badges looping right-to-left, the reverse of the tech strip. */
function Achievements() {
  const { language } = useLanguage()
  const t = translations[language].achievements

  return (
    <section className="achievements" aria-labelledby="achievements-title">
      <div className="container">
        <h2 id="achievements-title" className="achievements__title">{t.title}</h2>
      </div>

      <Marquee reverse duration={55}>
        {t.items.map((item, i) => {
          const Icon = ICONS[i % ICONS.length]

          return (
            <li key={item.title} className="achievement">
              <span className="achievement__icon">
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="achievement__text">
                <span className="achievement__name">{item.title}</span>
                <span className="achievement__description">{item.description}</span>
              </span>
            </li>
          )
        })}
      </Marquee>
    </section>
  )
}

export default Achievements
