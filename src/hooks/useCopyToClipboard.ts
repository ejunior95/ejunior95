import { useCallback, useEffect, useState } from 'react'

/** Copies text to the clipboard; `copied` flips back to false after `resetAfter` ms. */
export function useCopyToClipboard(resetAfter = 2000) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), resetAfter)
    return () => window.clearTimeout(timer)
  }, [copied, resetAfter])

  const copy = useCallback(async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      return true
    } catch {
      return false
    }
  }, [])

  return { copied, copy }
}
