import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { NAV_ITEMS, SITE } from '../data/site'
import Button from './ui/Button'
import './Header.css'

interface HeaderProps {
  onNavClick: (e: React.MouseEvent<HTMLElement>, targetId: string) => void
}

/** Scrolled less than this (px), the pill rests inside the hero's framed panel. */
const DOCK_THRESHOLD = 8

function Header({ onNavClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [docked, setDocked] = useState(() => window.scrollY < DOCK_THRESHOLD)
  const { language, toggleLanguage } = useLanguage()
  const t = translations[language].header
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const links = NAV_ITEMS.map(item => ({ id: item.id, label: t[item.labelKey] }))

  const handleClick = (e: React.MouseEvent<HTMLElement>, targetId: string) => {
    setMenuOpen(false)
    onNavClick(e, targetId)
  }

  // While the mobile menu is open: lock scroll, make the page inert, Esc closes.
  useEffect(() => {
    if (!menuOpen) return

    const page = document.querySelectorAll<HTMLElement>('main, .site-footer')
    page.forEach(el => { el.inert = true })
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      page.forEach(el => { el.inert = false })
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY < DOCK_THRESHOLD)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Growing back to desktop closes the mobile menu.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1025px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  useGSAP(
    () => {
      if (!menuOpen) return
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '.mobile-menu__link',
          { rotation: 25, opacity: 0, transformOrigin: '0% 100%' },
          { rotation: 0, opacity: 1, duration: 0.5, stagger: 0.07, delay: 0.1, ease: 'power3.out' }
        )
      })
    },
    { scope: menuRef, dependencies: [menuOpen], revertOnUpdate: true }
  )

  return (
    <header className={`site-header${docked ? ' is-docked' : ''}${menuOpen ? ' is-menu-open' : ''}`}>
      <div className="site-header__panel">
        <a href="#top" className="site-header__logo" onClick={(e) => handleClick(e, 'top')} aria-label={t.home}>
          ejunior<span className="accent">95</span>
        </a>

        <nav className="site-header__nav" aria-label={t.navLabel}>
          {links.map(link => (
            <a key={link.id} href={`#${link.id}`} onClick={(e) => handleClick(e, link.id)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={toggleLanguage}
            aria-label={t.switchLanguage}
            title={t.switchLanguage}
          >
            {language === 'pt' ? 'EN' : 'PT'}
          </button>
          <Button href={SITE.linkedin} external size="sm" className="site-header__cta">
            {t.linkedin}
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMenuOpen(open => !open)}
          >
            <span className="menu-toggle__line" />
            <span className="menu-toggle__line" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={menuRef} className="mobile-menu" inert={!menuOpen}>
        <nav aria-label={t.navLabel}>
          <ul className="mobile-menu__list">
            {links.map(link => (
              <li key={link.id}>
                <a className="mobile-menu__link" href={`#${link.id}`} onClick={(e) => handleClick(e, link.id)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <Button href={SITE.linkedin} external>{t.linkedin}</Button>
        </div>
      </div>
    </header>
  )
}

export default Header
