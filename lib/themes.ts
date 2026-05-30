export type ThemeId = 'midnight' | 'slate' | 'parchment' | 'arctic'
export type ColorMode = 'dark' | 'light'

export interface Theme {
  id: ThemeId
  name: string
  mode: ColorMode
  preview: string        // CSS color for the preview dot
  vars: Record<string, string>
}

export const THEMES: Theme[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    mode: 'dark',
    preview: '#4f46e5',
    vars: {
      '--bg':        '#0a0a18',
      '--bg2':       '#1a1a2e',
      '--bg3':       '#252545',
      '--border':    'rgba(255,255,255,0.08)',
      '--text':      '#f2f2f7',
      '--text2':     'rgba(235,235,245,0.6)',
      '--text3':     'rgba(235,235,245,0.3)',
      '--accent':    '#4f46e5',
      '--accent-h':  '#4338ca',
      '--accent-fg': '#ffffff',
      '--card':      'rgba(26,26,46,0.8)',
      '--input-bg':  '#0a0a18',
    },
  },
  {
    id: 'slate',
    name: 'Slate',
    mode: 'dark',
    preview: '#3b82f6',
    vars: {
      '--bg':        '#0d1117',
      '--bg2':       '#161b22',
      '--bg3':       '#21262d',
      '--border':    'rgba(255,255,255,0.1)',
      '--text':      '#e6edf3',
      '--text2':     'rgba(230,237,243,0.6)',
      '--text3':     'rgba(230,237,243,0.3)',
      '--accent':    '#3b82f6',
      '--accent-h':  '#2563eb',
      '--accent-fg': '#ffffff',
      '--card':      'rgba(22,27,34,0.9)',
      '--input-bg':  '#0d1117',
    },
  },
  {
    id: 'parchment',
    name: 'Parchment',
    mode: 'light',
    preview: '#4f46e5',
    vars: {
      '--bg':        '#f5f3ef',
      '--bg2':       '#ffffff',
      '--bg3':       '#f0ede8',
      '--border':    'rgba(0,0,0,0.1)',
      '--text':      '#1c1917',
      '--text2':     'rgba(28,25,23,0.6)',
      '--text3':     'rgba(28,25,23,0.4)',
      '--accent':    '#4f46e5',
      '--accent-h':  '#4338ca',
      '--accent-fg': '#ffffff',
      '--card':      'rgba(255,255,255,0.9)',
      '--input-bg':  '#ffffff',
    },
  },
  {
    id: 'arctic',
    name: 'Arctic',
    mode: 'light',
    preview: '#0891b2',
    vars: {
      '--bg':        '#f0f7ff',
      '--bg2':       '#ffffff',
      '--bg3':       '#e0f2fe',
      '--border':    'rgba(0,0,0,0.1)',
      '--text':      '#0c1a2e',
      '--text2':     'rgba(12,26,46,0.6)',
      '--text3':     'rgba(12,26,46,0.4)',
      '--accent':    '#0891b2',
      '--accent-h':  '#0e7490',
      '--accent-fg': '#ffffff',
      '--card':      'rgba(255,255,255,0.95)',
      '--input-bg':  '#ffffff',
    },
  },
]

export function getTheme(id: ThemeId): Theme {
  return THEMES.find(t => t.id === id) ?? THEMES[0]
}

export function applyTheme(theme: Theme, el: HTMLElement = document.documentElement) {
  for (const [k, v] of Object.entries(theme.vars)) {
    el.style.setProperty(k, v)
  }
  el.setAttribute('data-theme', theme.id)
  el.setAttribute('data-mode', theme.mode)
}
