import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DAY_TIMING, buildDaySchedule } from './timeline-schedule.ts';

const intro = DAY_TIMING.sunEdgeHold + DAY_TIMING.sunFadeDur + DAY_TIMING.introHold;

describe('buildDaySchedule', () => {
  it('plays morning, midday, and evening in that order, keeping the original scene index', () => {
    const schedule = buildDaySchedule(['evening', 'morning', 'midday']);

    assert.ok(schedule);
    assert.deepEqual(
      schedule.sceneWindows.map((window) => window.moment),
      ['morning', 'midday', 'evening'],
    );
    assert.deepEqual(
      schedule.sceneWindows.map((window) => window.sceneIndex),
      [1, 2, 0],
    );

    for (let index = 1; index < schedule.sceneWindows.length; index++) {
      const previous = schedule.sceneWindows[index - 1];
      const current = schedule.sceneWindows[index];
      assert.ok(previous && current);
      assert.ok(current.start >= previous.end);
    }
  });

  it('starts the first scene after the sun intro and gives it the morning duration', () => {
    const schedule = buildDaySchedule(['morning', 'midday', 'evening']);

    assert.ok(schedule);
    assert.ok(Math.abs(schedule.morning.first.start - intro) < 1e-9);
    assert.ok(
      Math.abs(
        schedule.morning.first.end -
          schedule.morning.first.start -
          DAY_TIMING.sceneDurByMoment.morning,
      ) < 1e-9,
    );
  });

  it('returns null when one moment has no scene', () => {
    assert.equal(buildDaySchedule(['morning', 'midday']), null);
  });
});
