/**
 * Convert a country (as returned by Cloudflare RUM `countryName`) into an
 * ISO-3166-1 alpha-2 code, a flag emoji and a localized name.
 *
 * Despite its name, RUM `countryName` holds ISO-2 codes (`BR`, `US`), plus
 * placeholders such as `XX` (unknown) and `T1` (Tor). English names are
 * accepted too. Unknown values get a globe glyph and no name.
 */

const NAME_TO_CODE: Record<string, string> = {
  'Brazil': 'BR',
  'United States': 'US',
  'United States of America': 'US',
  'Portugal': 'PT',
  'Spain': 'ES',
  'Mexico': 'MX',
  'Argentina': 'AR',
  'Chile': 'CL',
  'Colombia': 'CO',
  'Peru': 'PE',
  'Uruguay': 'UY',
  'Paraguay': 'PY',
  'Canada': 'CA',
  'United Kingdom': 'GB',
  'Germany': 'DE',
  'France': 'FR',
  'Italy': 'IT',
  'Netherlands': 'NL',
  'Belgium': 'BE',
  'Switzerland': 'CH',
  'Austria': 'AT',
  'Sweden': 'SE',
  'Norway': 'NO',
  'Denmark': 'DK',
  'Finland': 'FI',
  'Ireland': 'IE',
  'Poland': 'PL',
  'Czech Republic': 'CZ',
  'Russia': 'RU',
  'Ukraine': 'UA',
  'Turkey': 'TR',
  'India': 'IN',
  'China': 'CN',
  'Japan': 'JP',
  'South Korea': 'KR',
  'Taiwan': 'TW',
  'Hong Kong': 'HK',
  'Singapore': 'SG',
  'Indonesia': 'ID',
  'Philippines': 'PH',
  'Vietnam': 'VN',
  'Thailand': 'TH',
  'Malaysia': 'MY',
  'Australia': 'AU',
  'New Zealand': 'NZ',
  'South Africa': 'ZA',
  'Egypt': 'EG',
  'Nigeria': 'NG',
  'Morocco': 'MA',
  'Israel': 'IL',
  'United Arab Emirates': 'AE',
  'Saudi Arabia': 'SA',
  'Pakistan': 'PK',
  'Bangladesh': 'BD'
}

const regionNamesByLocale = new Map<string, Intl.DisplayNames>()

/** Name of an ISO-2 region in `locale`; undefined for codes that are no region, like `XX`. */
function regionName(code: string, locale: string): string | undefined {
  // Without Intl.DisplayNames (very old browsers), trust the code and show it as is.
  if (typeof Intl.DisplayNames !== 'function') return code
  let names = regionNamesByLocale.get(locale)
  if (!names) {
    names = new Intl.DisplayNames([locale], { type: 'region', fallback: 'none' })
    regionNamesByLocale.set(locale, names)
  }
  try {
    return names.of(code)
  } catch {
    return undefined
  }
}

export function countryNameToCode(input: string): string {
  if (!input) return ''
  // already an ISO-2 code, unless it is a placeholder such as `XX`
  if (/^[A-Z]{2}$/.test(input)) return regionName(input, 'en') ? input : ''
  return NAME_TO_CODE[input] ?? ''
}

/**
 * Country name in `locale` ("Brasil" in pt-BR, "Brazil" in en). A name this
 * file does not map comes back as is; an unknown location gives ''.
 */
export function countryName(input: string, locale: string): string {
  const code = countryNameToCode(input)
  if (code) return regionName(code, locale) ?? input
  return /^[A-Z0-9]{2}$/.test(input) ? '' : input
}

export function countryFlag(input: string): string {
  const code = countryNameToCode(input)
  if (!code) return '🌐'
  const A = 0x1f1e6 // Regional Indicator Symbol Letter A
  const codePoints = [...code.toUpperCase()].map(c => A + (c.charCodeAt(0) - 65))
  return String.fromCodePoint(...codePoints)
}
