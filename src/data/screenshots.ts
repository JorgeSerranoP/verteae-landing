export interface Screenshot {
  id: string;
  src: string;
  alt: string;
}

export const screenshots: Screenshot[] = [
  {
    id: 'home',
    src: '/images/screenshots/home.webp',
    alt: 'Pantalla de inicio de Verteae con la rutina del día',
  },
  {
    id: 'routine',
    src: '/images/screenshots/routine.webp',
    alt: 'Detalle de una rutina corta en Verteae',
  },
  {
    id: 'exercise',
    src: '/images/screenshots/exercise.webp',
    alt: 'Ejercicio guiado dentro de una rutina',
  },
  {
    id: 'done',
    src: '/images/screenshots/done.webp',
    alt: 'Cierre de rutina en Verteae',
  },
];
