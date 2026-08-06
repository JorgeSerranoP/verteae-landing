import { MOMENT_IDS, type MomentId } from '@/scripts/day/timeline-schedule';

export type ChromePhase = 'intro' | 'scene' | 'bridge';

type GsapLike = {
  set: (target: object, vars: object) => unknown;
};

export function createRailChrome({
  rail,
  labelByMoment,
  gsap: gsapApi,
}: {
  rail: HTMLElement;
  labelByMoment: Record<string, HTMLElement>;
  gsap: GsapLike;
}) {
  let chromeKey = '';

  const setRail = (momentId: MomentId | null, visible: boolean) => {
    gsapApi.set(rail, { autoAlpha: visible ? 1 : 0 });

    MOMENT_IDS.forEach((id) => {
      const label = labelByMoment[id];
      if (!label) return;
      const active = visible && momentId === id;
      gsapApi.set(label, {
        color: active ? 'var(--color-primary)' : 'var(--color-muted-fg)',
        autoAlpha: visible ? (active ? 1 : 0.4) : 0,
      });
    });
  };

  const applyChrome = (moment: MomentId | null, phase: ChromePhase) => {
    const nextKey = `${phase}:${moment ?? ''}`;
    if (nextKey === chromeKey) return;
    chromeKey = nextKey;
    setRail(moment, phase === 'scene');
  };

  return { setRail, applyChrome };
}
