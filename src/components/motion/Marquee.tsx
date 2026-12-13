import type { CSSProperties, ReactNode } from 'react'
import './Marquee.css'

interface MarqueeProps {
  /** `<li>` items. They are rendered twice for a seamless loop. */
  children: ReactNode
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  label?: string
  className?: string
}

/** Infinite horizontal loop with faded edges (pure CSS animation). */
function Marquee({ children, duration = 40, reverse = false, label, className = '' }: MarqueeProps) {
  const style = { '--marquee-duration': `${duration}s` } as CSSProperties

  return (
    <div
      className={`marquee${reverse ? ' marquee--reverse' : ''} ${className}`.trim()}
      style={style}
      role={label ? 'region' : undefined}
      aria-label={label}
    >
      <div className="marquee__track">
        <ul className="marquee__group">{children}</ul>
        <ul className="marquee__group" aria-hidden="true" inert>{children}</ul>
      </div>
    </div>
  )
}

export default Marquee
