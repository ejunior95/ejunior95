import { Globe } from 'lucide-react'
import { useLanguage } from '../contexts/useLanguage'
import { translations } from '../i18n/translations'
import type { SiteStats } from '../hooks/useSiteStats'
import { countryFlagUrl, countryName } from '../utils/countryFlag'
import './HeroStats.css'

interface HeroStatsProps {
  stats: SiteStats
}

/** The API sends up to 5 countries; CSS shows fewer on small screens. */
const MAX_COUNTRIES = 5

/** Pill in the hero's bottom-right corner: visitors and the countries they come from. */
function HeroStats({ stats }: HeroStatsProps) {
  const { language } = useLanguage()
  const t = translations[language].hero
  const locale = language === 'pt' ? 'pt-BR' : 'en'

  const total = new Intl.NumberFormat(locale, {
    notation: stats.visitors >= 10_000 ? 'compact' : 'standard',
    maximumFractionDigits: 1
  }).format(stats.visitors)
  const noun = stats.visitors === 1 ? t.statsVisitor : t.statsVisitors
  // A share that rounds to 0% says nothing about where visitors come from.
  const countries = stats.topCountries.filter(c => c.pct >= 1).slice(0, MAX_COUNTRIES)

  return (
    <aside className="hero-stats" aria-label={t.statsLabel}>
      <p className="hero-stats__total">
        <span className="sr-only">{`${total} ${noun} ${t.statsPeriodLong}`}</span>
        <span aria-hidden="true">
          <span className="hero-stats__value">{total}</span> {noun} · {t.statsPeriod}
        </span>
      </p>

      {countries.length > 0 && (
        <ul className="hero-stats__countries" aria-label={t.statsCountries}>
          {countries.map(country => {
            const name = countryName(country.name, locale) || t.statsUnknownCountry
            const flag = countryFlagUrl(country.name)
            return (
              <li key={country.name} className="hero-stats__country" title={`${name} · ${country.pct}%`}>
                {/* Decorative: the name is read from the sr-only text */}
                {flag ? (
                  <img className="hero-stats__flag" src={flag} alt="" width={18} height={12} decoding="async" />
                ) : (
                  <Globe className="hero-stats__flag hero-stats__flag--unknown" aria-hidden="true" />
                )}
                <span className="sr-only">{name}</span>
                <span className="hero-stats__pct">{country.pct}%</span>
              </li>
            )
          })}
        </ul>
      )}
    </aside>
  )
}

export default HeroStats
