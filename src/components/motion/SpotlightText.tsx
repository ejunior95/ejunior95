import { useRef } from 'react'
import type { PointerEvent } from 'react'
import './SpotlightText.css'

interface SpotlightTextProps {
  text: string
  ariaLabel: string
  onActivate: () => void
}

/**
 * Huge text drawn at ~7% opacity; a flashlight that follows the pointer
 * reveals it at full brightness. Keyboard focus and touch show it fully.
 */
function SpotlightText({ text, ariaLabel, onActivate }: SpotlightTextProps) {
  const frame = useRef(0)

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--spot-x', `${x}px`)
      el.style.setProperty('--spot-y', `${y}px`)
    })
  }

  return (
    <button
      type="button"
      className="spotlight"
      onPointerMove={handlePointerMove}
      onClick={onActivate}
      aria-label={ariaLabel}
    >
      <span className="spotlight__base" aria-hidden="true">{text}</span>
      <span className="spotlight__reveal" aria-hidden="true">{text}</span>
    </button>
  )
}

export default SpotlightText
