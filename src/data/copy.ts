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
  headline: 'En tu día real.',
  support:
    'Verteae encaja en tres momentos del día —mañana, mediodía y noche— donde una pausa corta puede caber sin pedir otro estilo de vida. No es un programa que cumplir: son huecos posibles, las veces que quieras.',
  bridge: 'Y la app te acompaña en esos huecos.',
  momentLabels: [
    { id: 'morning', label: 'Mañana' },
    { id: 'midday', label: 'Mediodía' },
    { id: 'evening', label: 'Noche' },
  ],
  scenes: [
    {
      id: 'morning-open',
      moment: 'morning',
      title: 'Antes de que el día te lleve.',
      support:
        'Todavía hay un margen —en casa, al levantarte, en los primeros minutos—. Un gesto breve para despertar la espalda y no arrastrar la noche entera al resto del día.',
    },
    {
      id: 'morning-enter',
      moment: 'morning',
      title: 'Entrar sin acumular desde el principio.',
      support:
        'Cuando empiezas lo de siempre, el cuerpo ya está tomando forma. Unos minutos aquí no son un ritual perfecto: son empezar un poco más alineado, sin pedirte una mañana ideal.',
    },
    {
      id: 'midday-hold',
      moment: 'midday',
      title: 'Cuando llevas rato en la misma postura.',
      support:
        'Pantalla, mesa, sofá o el trayecto de siempre. No hace falta un tipo de trabajo concreto: basta con notar que el día ya pesa en cuello, hombros o espalda.',
    },
    {
      id: 'midday-pause',
      moment: 'midday',
      title: 'Una pausa entre lo que viene y lo que sigue.',
      support:
        'No es parar el día. Es un hueco breve —entre tareas, mensajes o lo que tengas delante— para aflojar la curva que se ha ido formando sin que te dieras cuenta.',
    },
    {
      id: 'midday-enough',
      moment: 'midday',
      title: 'Bastan unos minutos.',
      support:
        'No necesitas cambiar de ropa ni vaciar la agenda. Donde ya estás, una rutina corta puede devolver espacio al cuerpo y seguir con lo tuyo sin convertir el cuidado en otro proyecto.',
    },
    {
      id: 'evening-close',
      moment: 'evening',
      title: 'Al cerrar lo que el día pidió.',
      support:
        'Apagar la pantalla, llegar a casa, sentarte por fin. Es el momento de soltar lo acumulado —no con prisa ni con marca personal, solo con un cierre que el cuerpo entienda.',
    },
    {
      id: 'evening-rest',
      moment: 'evening',
      title: 'Descargar sin pedirte más.',
      support:
        'La noche no tiene que ser otro entrenamiento. Unos minutos calmados para dejar la jornada en el cuerpo y entrar en el descanso un poco más suelto.',
    },
  ],
} as const;

export const product = {
  headline: 'Así te acompaña en la app.',
  ctaLabel: 'Empezar en la app',
  expandHint: 'Pulsa para ampliar',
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
