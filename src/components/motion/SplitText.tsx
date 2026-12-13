import { Fragment } from 'react'
import { stripAccentMarkers } from '../../utils/text'

interface SplitTextProps {
  text: string
  /** `words` wraps each word; `chars` wraps each character inside unbreakable words. */
  mode?: 'words' | 'chars'
}

interface Token {
  value: string
  accent: boolean
  space: boolean
}

/** "Code becomes *product.*" → plain / accent tokens, whitespace preserved. */
function tokenize(text: string): Token[] {
  const tokens: Token[] = []
  text.split(/(\*[^*]+\*)/).forEach(segment => {
    if (!segment) return
    const accent = segment.length > 2 && segment.startsWith('*') && segment.endsWith('*')
    const body = accent ? segment.slice(1, -1) : segment
    body.split(/(\s+)/).forEach(part => {
      if (!part) return
      tokens.push({ value: part, accent, space: /^\s+$/.test(part) })
    })
  })
  return tokens
}

/**
 * Splits text into `.split-word` / `.split-char` spans in JSX (instead of
 * mutating the DOM like GSAP's SplitText plugin), so React stays in control
 * when the language changes. Screen readers get the plain sentence once.
 */
function SplitText({ text, mode = 'words' }: SplitTextProps) {
  const tokens = tokenize(text)

  return (
    <>
      <span className="sr-only">{stripAccentMarkers(text)}</span>
      <span aria-hidden="true">
        {tokens.map((token, i) => {
          if (token.space) return <Fragment key={i}>{' '}</Fragment>
          return (
            <span key={i} className={`split-word${token.accent ? ' split-accent' : ''}`}>
              {mode === 'chars'
                ? Array.from(token.value).map((char, j) => (
                    <span key={j} className="split-char">{char}</span>
                  ))
                : token.value}
            </span>
          )
        })}
      </span>
    </>
  )
}

export default SplitText
