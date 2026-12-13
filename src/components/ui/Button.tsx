import type { MouseEvent, PointerEvent, ReactNode } from 'react'
import './Button.css'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'md' | 'sm'
  href?: string
  external?: boolean
  onClick?: (e: MouseEvent<HTMLElement>) => void
  className?: string
  ariaLabel?: string
}

/** Moves the blurred accent blob under the cursor (CSS vars, no re-render). */
function trackPointer(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--blob-x', `${e.clientX - rect.left}px`)
  el.style.setProperty('--blob-y', `${e.clientY - rect.top}px`)
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  onClick,
  className = '',
  ariaLabel
}: ButtonProps) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim()
  const content = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__blob" aria-hidden="true" />
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        onPointerMove={trackPointer}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick} onPointerMove={trackPointer} aria-label={ariaLabel}>
      {content}
    </button>
  )
}

export default Button
