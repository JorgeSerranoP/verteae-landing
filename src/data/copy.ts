export const brand = {
  name: 'Verteae',
  tagline: 'Bienestar para tu columna, calma para tu día.',
} as const;

export const spineBeats = [
  {
    id: 'compress',
    headline: 'El día te comprime.',
    support:
      'Horas delante de la pantalla. Hombros adelante. La espalda se encoge sin pedirlo. No es falta de fuerza: es el ritmo del día acumulándose, poco a poco, en el cuerpo.',
  },
  {
    id: 'enough',
    headline: 'Unos minutos bastan.',
    support:
      'No hace falta vaciar la agenda ni montar un ritual largo. Una pausa breve —en el escritorio, entre reuniones, donde ya estás— basta para devolver espacio a la espalda y aflojar lo que el día aprieta.',
  },
  {
    id: 'promise',
    headline: 'Postura en el día. Rutinas cortas. Sin prisa.',
    support:
      'Verteae acompaña con gestos pequeños que sostienen: sin metas imposibles, sin culpa si un día no, sin convertir el cuidado en otro proyecto. Solo alinear un poco más el día.',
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
