import type { ReactNode } from 'react'
import './SectionHeading.css'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  /** id of the <h2>, for `aria-labelledby` on the section. */
  titleId?: string
  align?: 'left' | 'center'
  className?: string
  children?: ReactNode
}

/** Small mono eyebrow + big Manrope title, used by every section. */
function SectionHeading({ eyebrow, title, titleId, align = 'left', className = '', children }: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${align} ${className}`.trim()}>
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h2 id={titleId} className="section-heading__title">{title}</h2>
      {children}
    </header>
  )
}

export default SectionHeading
