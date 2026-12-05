import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { arcPoint, arcSegmentSteps } from './sun-arc.ts';

const percent = (value: string) => Number(value.replace('%', ''));

describe('arcPoint', () => {
  it('places sunrise on the left and midday at the top of the arc', () => {
    const sunrise = arcPoint(Math.PI);
    const midday = arcPoint(Math.PI / 2);

    assert.ok(Math.abs(percent(sunrise.left) - 8) < 1e-9);
    assert.ok(Math.abs(percent(sunrise.top) - 88) < 1e-9);
    assert.ok(Math.abs(percent(midday.left) - 50) < 1e-9);
    assert.ok(Math.abs(percent(midday.top) - 8) < 1e-9);
  });
});

describe('arcSegmentSteps', () => {
  it('lands on the destination angle and splits the duration across the steps', () => {
    const duration = 3;
    const steps = arcSegmentSteps(Math.PI, Math.PI / 2, duration, 3);

    assert.equal(steps.length, 3);
    assert.equal(steps[0]?.atOffset, 0);
    assert.equal(steps[2]?.atOffset, 2);
    assert.deepEqual(steps[2]?.pose, arcPoint(Math.PI / 2));
    assert.equal(
      (steps[0]?.duration ?? 0) + (steps[1]?.duration ?? 0) + (steps[2]?.duration ?? 0),
      duration,
    );
  });
});
