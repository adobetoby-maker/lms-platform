// Default brand config for the generic LMS Platform demo
// White-label clients get their own lib/brand.ts in their dedicated repo

import type { ThemeId } from './themes'

export interface Brand {
  name: string
  tagline: string
  company: string
  logoPath: string
  logoAlt: string
  defaultTheme: ThemeId
  accentColor: string
  contactEmail: string
  website: string
  industry: string
}

const brand: Brand = {
  name:         'LMS Portal',
  tagline:      'Learning Management System',
  company:      'LMS Platform',
  logoPath:     '',               // empty = show default icon
  logoAlt:      'LMS Portal',
  defaultTheme: 'midnight',
  accentColor:  '#4f46e5',
  contactEmail: '',
  website:      '',
  industry:     'general',
}

export default brand
