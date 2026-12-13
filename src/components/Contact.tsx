import { useRef } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { SiLinkedin, SiWhatsapp } from 'react-icons/si'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { useBatchReveal } from '../hooks/useBatchReveal'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { SITE, whatsappUrl } from '../data/site'
import Button from './ui/Button'
import SectionHeading from './ui/SectionHeading'
import ScrollRevealText from './motion/ScrollRevealText'
import SpotlightText from './motion/SpotlightText'
import './Contact.css'

interface Channel {
  id: string
  label: string
  value: string
  href: string
  icon: ReactNode
  external: boolean
}

function Contact() {
  const { language } = useLanguage()
  const t = translations[language].contact
  const { copied, copy } = useCopyToClipboard()
  const ref = useRef<HTMLElement>(null)

  useBatchReveal(ref, '.contact__cell')

  const whatsapp = whatsappUrl(t.whatsappMessage)

  // Clipboard can be unavailable (insecure context, permissions): fall back to mailto.
  const handleCopy = async () => {
    const ok = await copy(SITE.email)
    if (!ok) window.location.href = `mailto:${SITE.email}`
  }

  const channels: Channel[] = [
    {
      id: 'email',
      label: t.email,
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      icon: <Mail size={20} aria-hidden="true" />,
      external: false
    },
    {
      id: 'whatsapp',
      label: t.phone,
      value: SITE.phoneDisplay,
      href: whatsapp,
      icon: <SiWhatsapp size={20} aria-hidden="true" />,
      external: true
    },
    {
      id: 'linkedin',
      label: t.linkedin,
      value: SITE.linkedinDisplay,
      href: SITE.linkedin,
      icon: <SiLinkedin size={20} aria-hidden="true" />,
      external: true
    },
    {
      id: 'location',
      label: t.location,
      value: t.locationValue,
      href: SITE.maps,
      icon: <MapPin size={20} aria-hidden="true" />,
      external: true
    }
  ]

  return (
    <section id="contact" className="section contact" ref={ref} aria-labelledby="contact-title">
      <div className="contact__glow" aria-hidden="true" />

      <div className="container contact__inner">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={<ScrollRevealText text={t.headline} />}
          titleId="contact-title"
          align="center"
          className="contact__heading"
        >
          <p className="contact__lead">{t.lead}</p>
          <div className="contact__actions">
            <Button href={`mailto:${SITE.email}`}>
              {t.emailCta}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button href={whatsapp} external variant="secondary">
              <SiWhatsapp size={18} aria-hidden="true" />
              {t.whatsappCta}
            </Button>
          </div>
        </SectionHeading>

        <div className="contact__spotlight">
          <SpotlightText text={SITE.email} ariaLabel={`${t.copyLabel}: ${SITE.email}`} onActivate={handleCopy} />
          <p className={`contact__hint${copied ? ' contact__hint--done' : ''}`} aria-hidden="true">
            {copied ? t.copied : t.copyHint}
          </p>
          <p className="sr-only" role="status">{copied ? t.copied : ''}</p>
        </div>

        <ul className="contact__grid">
          {channels.map(channel => (
            <li key={channel.id} className="contact__cell">
              <a
                href={channel.href}
                className="contact__link"
                {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="contact__icon">{channel.icon}</span>
                <span className="contact__label">{channel.label}</span>
                <span className="contact__value">{channel.value}</span>
                <ArrowUpRight className="contact__arrow" size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
