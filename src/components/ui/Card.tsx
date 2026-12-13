import type { ReactNode } from 'react'
import './Card.css'

export type CardVariant = 'default' | 'glow-green' | 'glow-mint' | 'glow-gray'

interface CardProps {
  children: ReactNode
  variant?: CardVariant
  /** Lighter top gradient on hover + pointer cursor. */
  interactive?: boolean
  /** Renders the card as an external link. */
  href?: string
  className?: string
  contentClassName?: string
}

/**
 * Card in the nestjs.com style: 1px gradient border, dark vertical gradient,
 * film grain and a faint grid that fades out from the top-right corner.
 * Put `.card__reveal` on any child that should only appear on hover/focus.
 */
function Card({
  children,
  variant = 'default',
  interactive = false,
  href,
  className = '',
  contentClassName = ''
}: CardProps) {
  const classes = `card card--${variant}${interactive || href ? ' card--interactive' : ''} ${className}`.trim()
  const inner = (
    <div className="card__border">
      <div className="card__container">
        <div className={`card__content ${contentClassName}`.trim()}>{children}</div>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    )
  }

  return <div className={classes}>{inner}</div>
}

export default Card
