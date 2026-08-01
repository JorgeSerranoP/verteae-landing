export const SITE_URL = 'https://verteae.com';

export const APP_URL = 'https://app.verteae.com';

export const LEGAL = {
  privacy: `${APP_URL}/settings/privacy`,
  terms: `${APP_URL}/settings/terms`,
  faq: `${APP_URL}/settings/faq`,
} as const;

export const SEO = {
  siteName: 'Verteae',
  title: 'Verteae — Postura y movilidad diaria, con calma',
  description:
    'Verteae alinea el día: postura cotidiana y rutinas cortas, sin prisa. Abre la app y cuida el cuerpo donde ya estás.',
  locale: 'es_ES',
  image: '/og-image.png',
  imageAlt: 'Verteae — bienestar para tu columna, calma para tu día',
  imageWidth: 1200,
  imageHeight: 630,
} as const;
