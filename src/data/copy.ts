export const brand = {
  name: 'Verteae',
  tagline: 'Bienestar para tu columna, calma para tu día.',
} as const;

export const spineBeats = [
  {
    id: 'compress',
    headline: 'El día te comprime.',
    support: 'Horas encorvadas sin darte cuenta.',
  },
  {
    id: 'enough',
    headline: 'Unos minutos bastan.',
    support: 'Pequeñas pausas que devuelven espacio al cuerpo.',
  },
  {
    id: 'promise',
    headline: 'Postura en el día. Rutinas cortas. Sin prisa.',
    support: 'Sin metas imposibles. Solo gestos que sostienen.',
  },
] as const;

export const dayRhythm = {
  headline: 'En tu día.',
  support: 'Tres pausas breves. Donde ya estás.',
  moments: [
    {
      id: 'morning',
      time: 'Mañana',
      title: 'Despertar la espalda',
      support: 'Soltar la noche antes de empezar.',
    },
    {
      id: 'midday',
      time: 'Mediodía',
      title: 'Aflojar la jornada',
      support: 'Deshacer la curva del escritorio.',
    },
    {
      id: 'evening',
      time: 'Noche',
      title: 'Descargar el día',
      support: 'Cerrar con calma, sin prisa.',
    },
  ],
} as const;

export const product = {
  headline: 'Cuida el cuerpo donde ya estás.',
} as const;

export const close = {
  headline: 'Empieza donde estás.',
  ctaLabel: 'Empezar en la app',
  note: 'Sin cuenta obligatoria',
} as const;

export const footer = {
  privacy: 'Privacidad',
  terms: 'Términos',
  faq: 'FAQ',
} as const;
