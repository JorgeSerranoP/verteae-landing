export type SunPose = {
  left: string;
  top: string;
};

// Semicírculo: θ=π amanecer → θ=π/2 cenit → θ=0 atardecer.
const SUN_ARC = { cx: 50, cy: 88, rx: 42, ry: 80 } as const;

export const arcPoint = (theta: number): SunPose => ({
  left: `${SUN_ARC.cx + SUN_ARC.rx * Math.cos(theta)}%`,
  top: `${SUN_ARC.cy - SUN_ARC.ry * Math.sin(theta)}%`,
});

export const SUN = {
  morning: arcPoint(Math.PI),
  morningDrift: arcPoint(Math.PI - 0.1),
  midday: arcPoint(Math.PI / 2),
  middayDrift: arcPoint(Math.PI / 2 - 0.08),
  evening: arcPoint(0.12),
  eveningDrift: arcPoint(0),
} as const;

export type ArcStep = {
  pose: SunPose;
  duration: number;
  atOffset: number;
};

export function arcSegmentSteps(
  fromTheta: number,
  toTheta: number,
  duration: number,
  steps = 3,
): ArcStep[] {
  const stepDur = duration / steps;
  const result: ArcStep[] = [];

  for (let i = 1; i <= steps; i++) {
    const theta = fromTheta + ((toTheta - fromTheta) * i) / steps;
    result.push({
      pose: arcPoint(theta),
      duration: stepDur,
      atOffset: stepDur * (i - 1),
    });
  }

  return result;
}
