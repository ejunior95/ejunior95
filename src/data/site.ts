/** Public contact points and links shared by Header, Hero, Contact and Footer. */
export const SITE = {
  email: 'e.junior95@gmail.com',
  phoneDisplay: '+55 (15) 98830-9658',
  whatsappNumber: '5515988309658',
  linkedin: 'https://www.linkedin.com/in/deved-jr100',
  linkedinDisplay: 'linkedin.com/in/deved-jr100',
  github: 'https://github.com/ejunior95',
  githubUser: 'ejunior95',
  maps: 'https://www.google.com/maps/place/Sorocaba,+SP'
} as const

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** Navigable sections, in page order. Labels live in `translations.*.header`. */
export const NAV_ITEMS = [
  { id: 'about', labelKey: 'aboutMe' },
  { id: 'skills', labelKey: 'skills' },
  { id: 'projects', labelKey: 'projects' },
  { id: 'experience', labelKey: 'experience' },
  { id: 'education', labelKey: 'education' },
  { id: 'contact', labelKey: 'contact' }
] as const
