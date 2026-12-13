/** Removes the `*accent*` markers used by <SplitText> from a translation. */
export function stripAccentMarkers(text: string): string {
  return text.replace(/\*/g, '')
}

/** Zero-padded index for "01 / 03" style counters. */
export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}
