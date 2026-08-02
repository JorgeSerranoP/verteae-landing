export interface Screenshot {
  id: string;
  src: string;
  alt: string;
  label: string;
}

export const screenshots: Screenshot[] = [
  {
    id: 'home',
    src: '/images/screenshots/home.webp',
    alt: 'Pantalla de inicio de Verteae con la rutina del día',
    label: 'Inicio',
  },
  {
    id: 'routine',
    src: '/images/screenshots/routine.webp',
    alt: 'Detalle de una rutina corta en Verteae',
    label: 'Rutina',
  },
  {
    id: 'routines',
    src: '/images/screenshots/routines.webp',
    alt: 'Listado de rutinas en Verteae',
    label: 'Rutinas',
  },
  {
    id: 'done',
    src: '/images/screenshots/done.webp',
    alt: 'Cierre de rutina en Verteae',
    label: 'Cierre',
  },
];
