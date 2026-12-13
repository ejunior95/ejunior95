import { useEffect, useRef } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { useBatchReveal } from '../hooks/useBatchReveal'
import { ScrollTrigger } from '../lib/gsap'
import { SITE } from '../data/site'
import Button from './ui/Button'
import Card from './ui/Card'
import SectionHeading from './ui/SectionHeading'
import './GitHubProjects.css'

/** Public repositories tagged `portfolio`, fetched from the GitHub API. */
function GitHubProjects() {
  const { language } = useLanguage()
  const t = translations[language].githubProjects
  const { repos, loading, error } = useGitHubRepos(SITE.githubUser)
  const ref = useRef<HTMLElement>(null)

  useBatchReveal(ref, '.repo-card', [repos.length])

  // The grid changes the page height: every trigger below must be remeasured.
  useEffect(() => {
    if (loading) return
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [loading])

  if (!loading && !error && repos.length === 0) return null

  return (
    <section className="section github-projects" ref={ref} aria-labelledby="github-projects-title">
      <div className="container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} titleId="github-projects-title" />

        {loading && (
          <p className="github-projects__status" role="status">
            <span className="github-projects__spinner" aria-hidden="true" />
            {t.loading}
          </p>
        )}

        {error && <p className="github-projects__status">{t.error}</p>}

        {!loading && !error && (
          <ul className="github-projects__grid">
            {repos.map(repo => {
              const topics = repo.topics.filter(topic => topic !== 'portfolio').slice(0, 3)

              return (
                <li key={repo.name} className="repo-card">
                  <Card href={repo.html_url} contentClassName="repo-card__content">
                    <div className="repo-card__top">
                      <SiGithub className="repo-card__logo" aria-hidden="true" />
                      <ArrowUpRight className="repo-card__arrow" size={20} aria-hidden="true" />
                    </div>

                    <h3 className="repo-card__name">{repo.name}</h3>
                    {repo.description && <p className="repo-card__description">{repo.description}</p>}

                    <div className="repo-card__footer">
                      {repo.language && (
                        <span className="repo-card__language">
                          <span className="repo-card__dot" aria-hidden="true" />
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count > 0 && (
                        <span className="repo-card__stars">
                          <Star size={14} aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {topics.length > 0 && (
                        <ul className="repo-card__topics">
                          {topics.map(topic => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>
        )}

        <div className="github-projects__more">
          <Button href={SITE.github} external variant="secondary" size="sm">
            <SiGithub aria-hidden="true" />
            {t.viewAll}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default GitHubProjects
