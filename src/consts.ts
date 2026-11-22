export const APP_URL = 'https://app.verteae.com';

export const SITE_ORIGIN = 'https://verteae.com';

export const THEME_STORAGE_KEY = 'verteae-theme';

export const THEME_COLOR = {
  light: '#F8F5EE',
  dark: '#1A1F1A',
} as const;

export const LEGAL = {
  privacy: '/privacidad',
  terms: '/terminos',
  faq: '/faq',
} as const;

export const LEGAL_ABSOLUTE = {
  privacy: `${SITE_ORIGIN}${LEGAL.privacy}`,
  terms: `${SITE_ORIGIN}${LEGAL.terms}`,
  faq: `${SITE_ORIGIN}${LEGAL.faq}`,
} as const;

export const SEO = {
  siteName: 'Verteae',
  title: 'Verteae — Postura y movilidad diaria, con calma',
  description:
    'Verteae alinea el día: postura cotidiana y rutinas cortas, sin prisa. Abre la app en el navegador, sin descarga, y cuida el cuerpo justo donde ya estás.',
  locale: 'es_ES',
  image: '/og-image.png',
  imageAlt: 'Verteae — bienestar para tu columna, calma para tu día',
  imageWidth: 1200,
  imageHeight: 630,
} as const;
