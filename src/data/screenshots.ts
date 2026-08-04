import type { ImageMetadata } from 'astro';
import done from '../assets/screenshots/done.webp';
import home from '../assets/screenshots/home.webp';
import library from '../assets/screenshots/library.webp';
import routine from '../assets/screenshots/routine.webp';

export const SCREENSHOT_DISPLAY = {
  width: 390,
  height: 844,
  densities: [1, 2] as const,
} as const;

export interface Screenshot {
  id: string;
  image: ImageMetadata;
  alt: string;
  label: string;
  caption: string;
}

export const screenshots: Screenshot[] = [
  {
    id: 'home',
    image: home,
    alt: 'Pantalla de inicio de Verteae con la rutina del día',
    label: 'Inicio',
    caption:
      'Tu día, de un vistazo: el hueco de hoy y por dónde empezar. Sin ruido, sin lista interminable — solo lo que necesitas para cuidar la espalda donde ya estás.',
  },
  {
    id: 'routine',
    image: routine,
    alt: 'Detalle de una rutina corta en Verteae',
    label: 'Rutina',
    caption:
      'Una pausa corta, paso a paso. Minutos, no una sesión larga: sigues el gesto, aflojas lo que el día aprieta y vuelves a lo tuyo sin montar un ritual.',
  },
  {
    id: 'library',
    image: library,
    alt: 'Biblioteca de rutinas de Verteae agrupadas para elegir',
    label: 'Biblioteca',
    caption:
      'Explora las rutinas por agrupación —según cómo te sientes o qué necesitas hoy— y elige la que encaja. No hay un camino único: hay opciones claras para el momento.',
  },
  {
    id: 'done',
    image: done,
    alt: 'Cierre de rutina en Verteae',
    label: 'Cierre',
    caption:
      'Terminas con calma. Sin rachas que romper ni culpa si un día no: el cierre es un alivio, no una puntuación.',
  },
];
