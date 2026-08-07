export type MomentId = 'morning' | 'midday' | 'evening';

export const MOMENT_IDS = ['morning', 'midday', 'evening'] as const satisfies readonly MomentId[];

export type DayTiming = {
  fade: number;
  gap: number;
  introHold: number;
  sunEdgeHold: number;
  sunFadeDur: number;
  bridgeDur: number;
  momentJump: number;
  sceneDurByMoment: Record<MomentId, number>;
};

export const DAY_TIMING: DayTiming = {
  fade: 0.2,
  gap: 0.05,
  introHold: 0.4,
  // Misma envoltura en ambos extremos: pausa + fade (aparecer) / fade + pausa (desaparecer).
  sunEdgeHold: 0.35,
  sunFadeDur: 0.55,
  bridgeDur: 0.7,
  momentJump: 0.55,
  sceneDurByMoment: {
    morning: 1.4,
    midday: 1,
    evening: 1.4,
  },
};

export type SceneWindow = {
  sceneIndex: number;
  start: number;
  end: number;
  moment: MomentId;
};

export type MomentBounds = {
  first: SceneWindow;
  last: SceneWindow;
};

export type DaySchedule = {
  sceneWindows: SceneWindow[];
  bridgeAt: number;
  morning: MomentBounds;
  midday: MomentBounds;
  evening: MomentBounds;
};

function boundsFor(windows: SceneWindow[]): MomentBounds | null {
  const first = windows[0];
  const last = windows[windows.length - 1];
  if (!first || !last) return null;
  return { first, last };
}

export function buildDaySchedule(
  sceneMoments: MomentId[],
  timing: DayTiming = DAY_TIMING,
): DaySchedule | null {
  const byMoment: Record<MomentId, { sceneIndex: number; moment: MomentId }[]> = {
    morning: [],
    midday: [],
    evening: [],
  };

  sceneMoments.forEach((moment, sceneIndex) => {
    byMoment[moment].push({ sceneIndex, moment });
  });

  const sceneWindows: SceneWindow[] = [];
  let cursor = timing.sunEdgeHold + timing.sunFadeDur + timing.introHold;

  for (const moment of MOMENT_IDS) {
    for (const entry of byMoment[moment]) {
      const start = cursor;
      const end = start + timing.sceneDurByMoment[moment];
      sceneWindows.push({
        sceneIndex: entry.sceneIndex,
        start,
        end,
        moment,
      });
      cursor = end + timing.gap;
    }
  }

  const morning = boundsFor(sceneWindows.filter((window) => window.moment === 'morning'));
  const midday = boundsFor(sceneWindows.filter((window) => window.moment === 'midday'));
  const evening = boundsFor(sceneWindows.filter((window) => window.moment === 'evening'));

  if (!morning || !midday || !evening) return null;

  return {
    sceneWindows,
    bridgeAt: cursor - timing.gap - timing.fade,
    morning,
    midday,
    evening,
  };
}
