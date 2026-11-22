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
      'El saludo del día, el icono redondo y la pastilla «Guardado localmente». Tu hueco de hoy, sin cuenta ni nube.',
  },
  {
    id: 'routine',
    image: routineLight,
    imageDark: routineDark,
    alt: 'Sesión de rutina a medias en Verteae, con un ejercicio a pantalla completa',
    label: 'Rutina',
    caption:
      'Una sesión a medias a pantalla completa: el ejercicio activo, el paso y el gesto. Sin lista de «Ver cómo» ni «Completado».',
  },
  {
    id: 'library',
    image: libraryLight,
    imageDark: libraryDark,
    alt: 'Biblioteca de rutinas de Verteae con grupos Activación, Movilidad, Fortalecimiento y Cadera',
    label: 'Biblioteca',
    caption:
      'Rutinas agrupadas en Activación, Movilidad, Fortalecimiento y Cadera. Aquí se lee el título y se ve «En la silla».',
  },
  {
    id: 'done',
    image: doneLight,
    imageDark: doneDark,
    alt: 'Cierre de sesión en Verteae con Sesión completada, tiempo, ejercicios y Volver al inicio',
    label: 'Cierre',
    caption:
      '«Sesión completada», con el tiempo, los ejercicios hechos y el botón «Volver al inicio». Sin contador de días ni culpa.',
  },
];
