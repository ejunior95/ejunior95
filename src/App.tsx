import { useEffect } from 'react'
import type { MouseEvent } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import About from './components/About'
import Skills from './components/Skills'
import Interlude from './components/Interlude'
import Projects from './components/Projects'
import GitHubProjects from './components/GitHubProjects'
import Experience from './components/Experience'
import type { ExperienceItem } from './components/Experience'
import Numbers from './components/Numbers'
import Education from './components/Education'
import type { EducationItem } from './components/Education'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useLanguage } from './contexts/useLanguage'
import { translations } from './i18n/translations'
import { ScrollTrigger } from './lib/gsap'
import './App.css'

function AppContent() {
  const { language } = useLanguage()
  const t = translations[language]

  // <html lang> follows the toggle; texts change length, so remeasure triggers.
  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [language])

  const handleNavClick = (e: MouseEvent<HTMLElement>, targetId: string) => {
    e.preventDefault()
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

    // Short delay so the mobile menu can close (and release the scroll) first.
    setTimeout(() => {
      const target = document.getElementById(targetId)
      if (!target) return
      target.scrollIntoView({ behavior })
      // Move keyboard focus too, so the next Tab continues from the section.
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }, 100)
  }

  const calculateDuration = (startMonth: number, startYear: number, endMonth?: number, endYear?: number) => {
    const start = new Date(startYear, startMonth)
    const end = endYear !== undefined && endMonth !== undefined ? new Date(endYear, endMonth) : new Date()

    let years = end.getFullYear() - start.getFullYear()
    let months = end.getMonth() - start.getMonth()
    if (months < 0) {
      years--
      months += 12
    }

    const parts: string[] = []
    if (years > 0) parts.push(`${years} ${years > 1 ? t.experience.years : t.experience.year}`)
    if (months > 0) parts.push(`${months} ${months > 1 ? t.experience.months : t.experience.month}`)
    return parts.join(' ')
  }

  const experiences: ExperienceItem[] = [
    {
      company: 'CAST',
      role: t.experience.castRole,
      period: t.experience.castPeriod,
      duration: calculateDuration(3, 2022),
      location: t.experience.castLocation,
      description: t.experience.castDescription,
      startMonth: 3,
      startYear: 2022
    },
    {
      company: 'Revelo',
      role: t.experience.revaloRole,
      period: t.experience.revaloPeriod,
      duration: calculateDuration(4, 2025, 5, 2025),
      location: t.experience.revaloLocation,
      description: t.experience.revaloDescription,
      startMonth: 4,
      startYear: 2025,
      endMonth: 5,
      endYear: 2025
    },
    {
      company: 'Infosys',
      role: t.experience.infosysRole,
      period: t.experience.infosysPeriod,
      duration: calculateDuration(4, 2021, 4, 2022),
      location: t.experience.infosysLocation,
      description: t.experience.infosysDescription,
      startMonth: 4,
      startYear: 2021,
      endMonth: 4,
      endYear: 2022
    },
    {
      company: 'Farma Ponte',
      role: t.experience.farmaPonteRole,
      period: t.experience.farmaPontePeriod,
      duration: calculateDuration(10, 2020, 4, 2021),
      location: t.experience.farmaPonteLocation,
      description: t.experience.farmaPonteDescription,
      startMonth: 10,
      startYear: 2020,
      endMonth: 4,
      endYear: 2021
    },
    {
      company: 'Grupo Soluções',
      role: t.experience.grupoSolucoesRole,
      period: t.experience.grupoSolucoesPeriod,
      duration: calculateDuration(4, 2020, 10, 2020),
      location: t.experience.grupoSolucoesLocation,
      description: t.experience.grupoSolucoesDescription,
      startMonth: 4,
      startYear: 2020,
      endMonth: 10,
      endYear: 2020
    },
    {
      company: 'Greenone Proximity Technology',
      role: t.experience.greenoneRole,
      period: t.experience.greenonePeriod,
      duration: calculateDuration(0, 2019, 3, 2020),
      location: t.experience.greenoneLocation,
      description: t.experience.greenoneDescription,
      startMonth: 0,
      startYear: 2019,
      endMonth: 3,
      endYear: 2020
    },
    {
      company: 'Capgemini',
      role: t.experience.capgeminiRole,
      period: t.experience.capgeminiPeriod,
      duration: calculateDuration(3, 2013, 0, 2015),
      location: t.experience.capgeminiLocation,
      description: t.experience.capgeminiDescription,
      startMonth: 3,
      startYear: 2013,
      endMonth: 0,
      endYear: 2015
    }
  ]

  const skills = [
    { id: 'frontend', category: t.skills.frontend, items: ['React', 'Angular', 'Next.js', 'TypeScript'] },
    { id: 'backend', category: t.skills.backend, items: ['Node.js', 'Nest.js', 'Express.js', 'REST APIs'] },
    { id: 'database', category: t.skills.database, items: ['PostgreSQL', 'MongoDB', 'MySQL', 'OracleDB', 'SQL Server'] },
    { id: 'devops', category: t.skills.devops, items: ['Docker', 'Kubernetes', 'AWS', 'OpenShift', 'Linux'] },
    { id: 'aiml', category: t.skills.aiml, items: ['LLM', 'MCP', 'Prompt Engineering'] },
    { id: 'microservices', category: t.skills.microservices, items: [t.skills.microservices, 'API Gateway', 'Message Queue'] }
  ]

  const education: EducationItem[] = [
    {
      id: 'unip',
      kind: 'degree',
      title: t.education.unipDegree,
      institution: t.education.unip,
      detail: t.education.unipPeriod,
      inProgress: new Date() < new Date(2028, 0)
    },
    {
      id: 'etec',
      kind: 'technical',
      title: t.education.etecDegree,
      institution: t.education.etec,
      detail: t.education.etecPeriod
    },
    {
      id: 'google',
      kind: 'certification',
      title: t.education.certGoogle,
      institution: t.education.certGoogleIssuer
    },
    {
      id: 'efset',
      kind: 'certification',
      title: t.education.certEfset,
      institution: t.education.certEfsetIssuer,
      detail: t.education.certEfsetScore
    }
  ]

  return (
    <div className="app">
      <a href="#main" className="skip-link">{t.header.skipToContent}</a>
      <Header onNavClick={handleNavClick} />

      <main id="main" className="main" tabIndex={-1}>
        <Hero onNavClick={handleNavClick} />
        <TechMarquee />
        <About />
        <Skills skills={skills} />
        <Interlude />
        <Projects />
        <GitHubProjects />
        <Experience experiences={experiences} />
        <Numbers companies={experiences.length} />
        <Education education={education} />
        <Achievements />
        <Contact />
      </main>

      <Footer onNavClick={handleNavClick} />
    </div>
  )
}

export default AppContent
