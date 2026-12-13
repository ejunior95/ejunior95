import type { MouseEvent } from 'react'
import { SiGithub, SiLinkedin } from 'react-icons/si'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { NAV_ITEMS, SITE, whatsappUrl } from '../data/site'
import { stripAccentMarkers } from '../utils/text'
import './Footer.css'

interface FooterProps {
  onNavClick: (e: MouseEvent<HTMLElement>, targetId: string) => void
}

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const

function Footer({ onNavClick }: FooterProps) {
  const { language } = useLanguage()
  const tr = translations[language]
  const t = tr.footer
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#top" className="site-footer__logo" onClick={e => onNavClick(e, 'top')} aria-label={tr.header.home}>
              ejunior<span className="accent">95</span>
            </a>
            <p className="site-footer__tagline">{t.tagline}</p>
          </div>

          <nav className="site-footer__col" aria-labelledby="footer-nav-title">
            <h2 id="footer-nav-title" className="site-footer__heading">{t.navTitle}</h2>
            <ul className="site-footer__list">
              {NAV_ITEMS.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={e => onNavClick(e, item.id)}>
                    {tr.header[item.labelKey]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">{t.contactTitle}</h2>
            <ul className="site-footer__list">
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={whatsappUrl(tr.contact.whatsappMessage)} {...EXTERNAL}>{SITE.phoneDisplay}</a></li>
              <li><span>{tr.contact.locationValue}</span></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">{t.socialTitle}</h2>
            <ul className="site-footer__list">
              <li>
                <a href={SITE.linkedin} {...EXTERNAL}>
                  <SiLinkedin aria-hidden="true" />
                  {tr.contact.linkedin}
                </a>
              </li>
              <li>
                <a href={SITE.github} {...EXTERNAL}>
                  <SiGithub aria-hidden="true" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} {stripAccentMarkers(tr.hero.name)}. {t.rights}</p>
          <p>{t.builtWith}</p>
        </div>
      </div>

      <p className="site-footer__wordmark" aria-hidden="true">ejunior95</p>
    </footer>
  )
}

export default Footer
