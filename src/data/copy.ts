export const brand = {
  name: 'Verteae',
  tagline: 'Una app de rutinas breves para cuidar tu\u00A0postura y movilidad en el día a día.',
  h1Extra: 'app de postura y movilidad con rutinas breves',
} as const;

export const hero = {
  nextStep: 'Entras a los primeros pasos en el navegador. Sin descarga.',
  reassurances: [
    'Sin cuenta obligatoria',
    'Instalable',
    'También sin conexión',
    'Minutos, no horas',
  ],
  scrollCue: 'Continuar',
} as const;

export const spineBeats = [
  {
    id: 'compress',
    headline: 'El día te comprime.',
    support:
      'Horas delante de la pantalla. Hombros adelante. La espalda se encoge sin pedirlo. No es falta de\u00A0fuerza: es el ritmo del día acumulándose, poco a poco, en el cuerpo.',
  },
  {
    id: 'enough',
    headline: 'Unos minutos bastan.',
    support:
      'No hace falta vaciar la agenda ni montar un\u00A0ritual largo. Una pausa breve —en el escritorio, entre reuniones, donde ya estás— basta para\u00A0devolver espacio a la espalda y aflojar lo que el\u00A0día aprieta.',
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
    'Verteae encaja en tres momentos del día —mañana, mediodía y noche— donde una pausa corta puede caber sin pedir otro estilo de vida. No es un programa que cumplir: son huecos posibles, las\u00A0veces que quieras.',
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
        'Cuando empiezas lo de siempre, el\u00A0cuerpo ya está tomando forma. Unos minutos aquí no son un ritual perfecto: son empezar un poco más alineado, sin\u00A0pedirte una\u00A0mañana ideal.',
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
      title: 'Al cerrar lo que el\u00A0día pidió.',
      support:
        'Apagar la pantalla, llegar a casa, sentarte por fin. Es el momento de soltar lo\u00A0acumulado —no con prisa ni con marca personal, solo con un cierre que el\u00A0cuerpo entienda.',
    },
    {
      id: 'evening-rest',
      moment: 'evening',
      title: 'Descargar sin\u00A0pedirte más.',
      support:
        'La noche no tiene que ser otro entrenamiento. Unos minutos calmados para dejar la jornada en el cuerpo y entrar en el descanso un poco más suelto.',
    },
  ],
} as const;

export const cta = {
  label: 'Empezar en la app',
} as const;

export const product = {
  headline: 'Así te acompaña en la app.',
  expandHint: 'Pulsa para ampliar',
} as const;

export const pause = {
  headline: 'Cómo es una\u00A0pausa.',
  support:
    'No es un programa que montar. Es un\u00A0gesto breve: abres la app, sigues unos minutos y\u00A0vuelves al día.',
  stepsHeadline: 'El gesto',
  steps: [
    {
      id: 'open',
      title: 'Abres donde ya estás.',
      support:
        'En el móvil, en un hueco real del día. Sin\u00A0prepararte un escenario: la pausa empieza donde te encuentras.',
    },
    {
      id: 'move',
      title: 'Unos minutos, paso a paso.',
      support:
        'Una rutina corta te guía el gesto. Minutos, no una sesión larga: lo justo para\u00A0devolver espacio a la espalda y aflojar lo acumulado.',
    },
    {
      id: 'return',
      title: 'Sigues con lo tuyo.',
      support:
        'Cierras con calma y el día continúa. El\u00A0cuidado no te pide otro proyecto: solo un\u00A0momento y volver.',
    },
  ],
} as const;

export const capabilities = {
  headline: 'Hecha para el día\u00A0real.',
  support:
    'Alrededor de esa pausa, Verteae te acompaña sin fricción: avisos, opciones y\u00A0acceso cuando los necesitas.',
  tags: [
    'Recordatorios a tu medida',
    'Rutinas por grupo',
    'Minutos, no horas',
    'Sin cuenta obligatoria',
    'Instalable en el móvil',
    'También sin conexión',
    'Un vistazo a tu semana',
  ],
  weave:
    'Sin otro proyecto que cumplir. Solo lo que cabe cuando el cuerpo pide un\u00A0hueco —y sin culpa si un día no.',
} as const;

export const close = {
  headline: 'Empieza donde estás.',
} as const;

export const footer = {
  privacy: 'Privacidad',
  terms: 'Términos',
  faq: 'FAQ',
} as const;

export const themeToggle = {
  toDark: 'Activar modo oscuro',
  toLight: 'Activar modo claro',
} as const;

export const chapterNav = {
  open: 'Ir a una sección',
  close: 'Cerrar menú de secciones',
  ariaLabel: 'Secciones',
} as const;

export const documentChrome = {
  home: 'Volver a Verteae',
} as const;

export const cookieConsent = {
  ariaLabel: 'Preferencias de cookies',
  message:
    'Usamos una herramienta de analítica para entender cómo se usa esta web y mejorarla. No la usamos con fines publicitarios ni la compartimos con terceros.',
  moreInfo: 'Cómo usamos la analítica',
  reject: 'Rechazar',
  accept: 'Aceptar',
} as const;
