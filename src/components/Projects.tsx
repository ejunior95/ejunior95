import { Fragment, useRef } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SiGithub, SiNpm } from 'react-icons/si'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { pad2 } from '../utils/text'
import Button from './ui/Button'
import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'
import DiscordiaImg from '../assets/discordia-preview.png'
import EasyChatImg from '../assets/easychat-preview.png'
import EstudaiImg from '../assets/estudai-preview.jpg'
import './Projects.css'

type LinkKind = 'website' | 'github' | 'npm'

interface Project {
  id: string
  name: string
  descriptionKey: 'estudaiDescription' | 'easyChatDescription' | 'discordiaDescription' | 'formaiDescription'
  image?: string
  tags: string[]
  links: { kind: LinkKind; href: string }[]
}

const PROJECTS: Project[] = [
  {
    id: 'estudai',
    name: 'EstudAI',
    descriptionKey: 'estudaiDescription',
    image: EstudaiImg,
    tags: ['React', 'TypeScript', 'Deepseek', 'Security', 'NestJS'],
    links: [
      { kind: 'website', href: 'https://estudai.dev/' },
      { kind: 'github', href: 'https://github.com/ejunior95/estudai-front' },
    ]
  },
  {
    id: 'easychat',
    name: 'EasyChat',
    descriptionKey: 'easyChatDescription',
    image: EasyChatImg,
    tags: ['React', 'Angular', 'Vue', 'TypeScript', 'Deepseek', 'Security'],
    links: [
      { kind: 'website', href: 'https://easychat.ia.br/' },
      { kind: 'github', href: 'https://github.com/ejunior95/easychat-landing-page' },
      { kind: 'npm', href: 'https://www.npmjs.com/package/@ejunior95/easy-chat' }
    ]
  },
  {
    id: 'discordia',
    name: 'DiscordIA',
    descriptionKey: 'discordiaDescription',
    image: DiscordiaImg,
    tags: ['NestJS', 'OpenAI', 'Gemini', 'DeepSeek', 'Grok', 'AI'],
    links: [
      { kind: 'website', href: 'https://discordia.app.br/' },
      { kind: 'github', href: 'https://github.com/ejunior95/discordia' }
    ]
  },
  {
    id: 'formai',
    name: 'FormAI',
    descriptionKey: 'formaiDescription',
    tags: ['React', 'Vue', 'Angular', 'TypeScript', 'AI'],
    links: [
      { kind: 'github', href: 'https://github.com/ejunior95/formai' },
      { kind: 'npm', href: 'https://www.npmjs.com/package/@ejunior95/formai-core' }
    ]
  }
]

const LINK_ICONS = {
  website: ArrowUpRight,
  github: SiGithub,
  npm: SiNpm
} as const

/** Same breakpoint as the sticky layout in Projects.css. */
const STACK_MEDIA = '(min-width: 1025px) and (min-height: 700px)'

/**
 * Featured projects as a deck of sticky cards: each card pins a little lower
 * than the previous one, and the cards underneath shrink and darken as the
 * next one slides over them.
 */
function Projects() {
  const { language } = useLanguage()
  const t = translations[language].projects
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      if (!root) return

      gsap.matchMedia().add(`${STACK_MEDIA} and ${MOTION_OK}`, () => {
        const cards = gsap.utils.toArray<HTMLElement>('.project-card', root)
        // Sticky elements make unreliable triggers: zero-height, non-sticky
        // sentinels mark where each card sits in the normal flow.
        const sentinels = gsap.utils.toArray<HTMLElement>('.projects__sentinel', root)
        const last = cards[cards.length - 1]
        const lastSentinel = sentinels[sentinels.length - 1]

        cards.slice(0, -1).forEach((card, i) => {
          const depth = cards.length - 1 - i
          const scrollTrigger = {
            trigger: sentinels[i + 1],
            start: 'top bottom',
            endTrigger: lastSentinel,
            // ends when the last card reaches its pinned position
            end: () => `top ${parseFloat(getComputedStyle(last).top)}px`,
            scrub: true,
            invalidateOnRefresh: true
          }

          gsap.to(card, { scale: 1 - depth * 0.05, ease: 'none', scrollTrigger })
          gsap.to(card.querySelector('.project-card__shade'), {
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: { ...scrollTrigger }
          })
        })
      })
    },
    { scope: ref }
  )

  return (
    <section id="projects" className="section projects" ref={ref} aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} titleId="projects-title" />

        <div className="projects__stack">
          {PROJECTS.map((project, i) => {
            const titleId = `project-${project.id}-title`

            return (
              <Fragment key={project.id}>
                <div className="projects__sentinel" aria-hidden="true" />
                <article
                  className="project-card"
                  style={{ '--i': i } as CSSProperties}
                  aria-labelledby={titleId}
                >
                  <Card className="project-card__surface" contentClassName="project-card__content">
                    <div className="project-card__body">
                      <p className="project-card__index">
                        {pad2(i + 1)} <span aria-hidden="true">/</span> {pad2(PROJECTS.length)}
                      </p>
                      <h3 id={titleId} className="project-card__title">{project.name}</h3>
                      <p className="project-card__description">{t[project.descriptionKey]}</p>

                      <ul className="project-card__tags">
                        {project.tags.map(tag => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>

                      <div className="project-card__links">
                        {project.links.map(link => {
                          const Icon = LINK_ICONS[link.kind]
                          return (
                            <Button
                              key={link.kind}
                              href={link.href}
                              external
                              variant={link.kind === 'website' ? 'primary' : 'secondary'}
                              size="sm"
                              ariaLabel={`${project.name}: ${t[link.kind]}`}
                            >
                              {t[link.kind]}
                              <Icon size={16} aria-hidden="true" />
                            </Button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="project-card__media">
                      {project.image ? (
                        <img
                          className="project-card__image"
                          src={project.image}
                          alt={`${t.screenshotAlt} ${project.name}`}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="project-card__placeholder">
                          <span className="project-card__placeholder-name" aria-hidden="true">{project.name}</span>
                          <span className="project-card__placeholder-note">{t.comingSoon}</span>
                        </div>
                      )}
                    </div>
                  </Card>
                  <div className="project-card__shade" aria-hidden="true" />
                </article>
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
