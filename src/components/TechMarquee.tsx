import type { IconType } from 'react-icons'
import {
  SiTypescript,
  SiJavascript,
  SiReact,
  SiAngular,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiKubernetes,
  SiAmazonwebservices,
  SiOpenai
} from 'react-icons/si'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import Marquee from './motion/Marquee'
import './TechMarquee.css'

const TECHNOLOGIES: { name: string; Icon: IconType }[] = [
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'React', Icon: SiReact },
  { name: 'Angular', Icon: SiAngular },
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'NestJS', Icon: SiNestjs },
  { name: 'PostgreSQL', Icon: SiPostgresql },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Docker', Icon: SiDocker },
  { name: 'Kubernetes', Icon: SiKubernetes },
  { name: 'AWS', Icon: SiAmazonwebservices },
  { name: 'OpenAI', Icon: SiOpenai }
]

/** Infinite strip of the main technologies, right below the hero. */
function TechMarquee() {
  const { language } = useLanguage()
  const t = translations[language].techMarquee

  return (
    <section className="tech-marquee" aria-label={t.title}>
      <p className="tech-marquee__title">{t.title}</p>
      <Marquee duration={45}>
        {TECHNOLOGIES.map(({ name, Icon }) => (
          <li key={name} className="tech-marquee__item">
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </li>
        ))}
      </Marquee>
    </section>
  )
}

export default TechMarquee
