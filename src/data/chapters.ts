export const chapters = [
  {
    id: 'hero',
    elementId: 'inicio',
    label: 'Inicio',
    agentLabel: 'Hero and brand introduction',
  },
  {
    id: 'spine',
    elementId: 'spine',
    label: 'Postura',
    agentLabel: 'Spine narrative beats',
  },
  {
    id: 'day',
    elementId: 'dia',
    label: 'Tu día',
    agentLabel: 'Day rhythm moments',
  },
  {
    id: 'product',
    elementId: 'producto',
    label: 'La app',
    agentLabel: 'Product screenshots and CTA',
  },
  {
    id: 'pause',
    elementId: 'pausa',
    label: 'Una pausa',
    agentLabel: 'Pause chapter',
  },
  {
    id: 'capabilities',
    elementId: 'capacidades',
    label: 'Capacidades',
    agentLabel: 'Capabilities',
  },
  {
    id: 'close',
    elementId: 'cerrar',
    label: 'Empezar',
    agentLabel: 'Closing CTA',
  },
] as const;

export type ChapterId = (typeof chapters)[number]['id'];

export function isChapterId(value: unknown): value is ChapterId {
  return typeof value === 'string' && chapters.some((chapter) => chapter.id === value);
}
