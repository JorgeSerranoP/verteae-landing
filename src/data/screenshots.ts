import type { ImageMetadata } from 'astro';
import doneDark from '@/assets/screenshots/done-dark.webp';
import doneLight from '@/assets/screenshots/done-light.webp';
import homeDark from '@/assets/screenshots/home-dark.webp';
import homeLight from '@/assets/screenshots/home-light.webp';
import libraryDark from '@/assets/screenshots/library-dark.webp';
import libraryLight from '@/assets/screenshots/library-light.webp';
import routineDark from '@/assets/screenshots/routine-dark.webp';
import routineLight from '@/assets/screenshots/routine-light.webp';

export const SCREENSHOT_DISPLAY = {
  width: 390,
  height: 844,
  densities: [1, 2] as const,
} as const;

export interface Screenshot {
  id: string;
  image: ImageMetadata;
  imageDark: ImageMetadata;
  alt: string;
  label: string;
  caption: string;
}

export const screenshots: Screenshot[] = [
  {
    id: 'home',
    image: homeLight,
    imageDark: homeDark,
    alt: 'Pantalla de inicio de Verteae en modo anónimo, con saludo, icono redondo y pastilla Guardado localmente',
    label: 'Inicio',
    caption:
      'Al abrir encuentras la rutina de hoy, lista para el hueco que tengas. Puedes empezar sin cuenta, y lo que haces se queda en el móvil.',
  },
  {
    id: 'routine',
    image: routineLight,
    imageDark: routineDark,
    alt: 'Sesión de rutina a medias en Verteae, con un ejercicio a pantalla completa',
    label: 'Rutina',
    caption:
      'La pausa avanza de uno en uno. Te marca el gesto y el paso en el que vas, hasta que terminas.',
  },
  {
    id: 'library',
    image: libraryLight,
    imageDark: libraryDark,
    alt: 'Biblioteca de rutinas de Verteae con grupos Activación, Movilidad, Fortalecimiento y Cadera',
    label: 'Biblioteca',
    caption:
      'Si la de hoy no te encaja, aquí cambias de rutina. Hay opciones cortas según el momento, también para hacerlas sentado.',
  },
  {
    id: 'done',
    image: doneLight,
    imageDark: doneDark,
    alt: 'Cierre de sesión en Verteae con Sesión completada, tiempo, ejercicios y Volver al inicio',
    label: 'Cierre',
    caption:
      'Al acabar ves que la rutina ya está hecha. Vuelves al día, y la pausa se queda en ese rato.',
  },
];
