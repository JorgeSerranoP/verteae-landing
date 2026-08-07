import { createRailChrome } from '@/scripts/day/rail-chrome';
import { SUN, arcSegmentSteps } from '@/scripts/day/sun-arc';
import { DAY_TIMING, buildDaySchedule, type MomentId } from '@/scripts/day/timeline-schedule';
import { $, $$ } from '@/scripts/dom';
import { gsap } from '@/scripts/gsap';
import { prefersReducedMotion } from '@/scripts/motion';

function isMomentId(value: string | undefined): value is MomentId {
  return value === 'morning' || value === 'midday' || value === 'evening';
}

export function initDayChapter() {
  const section = $('[data-day-chapter]');
  if (!section) return;

  const stage = $('[data-day-stage]', section);
  const title = $('[data-day-title]', section);
  const intro = $('[data-day-intro]', section);
  const bridge = $('[data-day-bridge]', section);
  const rail = $('[data-day-rail]', section);
  const sun = $('[data-day-sun]', section);
  const scenes = $$('[data-day-scene]', section);
  const labels = $$('[data-day-moment-label]', section);

  if (!stage || !title || !intro || !bridge || !rail || !sun || !scenes.length || !labels.length) {
    return;
  }

  const labelByMoment = Object.fromEntries(
    labels.map((label) => [label.dataset.dayMomentLabel, label]),
  ) as Record<string, HTMLElement>;

  const { setRail, applyChrome } = createRailChrome({
    rail,
    labelByMoment,
    gsap,
  });

  if (prefersReducedMotion()) {
    gsap.set(sun, {
      left: SUN.midday.left,
      top: SUN.midday.top,
      autoAlpha: 1,
    });
    setRail('morning', true);
    gsap.set(intro, { autoAlpha: 1, position: 'relative' });
    gsap.set(scenes, { autoAlpha: 1, position: 'relative', inset: 'auto' });
    gsap.set(bridge, { autoAlpha: 1, position: 'relative', inset: 'auto' });
    const copy = $('[data-day-copy]', section);
    copy?.classList.add('flex', 'flex-col', 'gap-12');
    copy?.classList.remove('min-h-[14rem]', 'md:min-h-[16rem]');
    scenes.forEach((scene) => scene.removeAttribute('aria-hidden'));
    bridge.removeAttribute('aria-hidden');
    return;
  }

  gsap.set(scenes, { autoAlpha: 0, y: 22 });
  gsap.set(bridge, { autoAlpha: 0, scale: 0.94 });
  gsap.set(sun, {
    left: SUN.morning.left,
    top: SUN.morning.top,
    autoAlpha: 0,
    transformOrigin: '50% 50%',
  });
  setRail(null, false);

  const { fade, introHold, sunEdgeHold, sunFadeDur, bridgeDur, momentJump } = DAY_TIMING;

  const sceneMoments = scenes.map((scene) => scene.dataset.daySceneMoment);
  if (!sceneMoments.every(isMomentId)) return;

  const schedule = buildDaySchedule(sceneMoments);
  if (!schedule) return;

  const { sceneWindows, bridgeAt, morning, midday, evening } = schedule;
  const pinDistance = section.dataset.dayPinEnd || '270%';

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: `+=${pinDistance}`,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
    },
  });

  const followArc = (fromTheta: number, toTheta: number, duration: number, at: number) => {
    for (const step of arcSegmentSteps(fromTheta, toTheta, duration)) {
      tl.to(sun, { ...step.pose, duration: step.duration }, at + step.atOffset);
    }
  };

  tl.call(() => applyChrome(null, 'intro'), undefined, 0);

  // Espera a que el viewport quede asentado; luego el sol aparece (sin cambiar de tamaño).
  tl.to(
    sun,
    {
      left: SUN.morning.left,
      top: SUN.morning.top,
      autoAlpha: 1,
      duration: sunFadeDur,
    },
    sunEdgeHold,
  );

  tl.to(
    intro,
    {
      autoAlpha: 0,
      duration: fade,
      onReverseComplete: () => {
        gsap.set(intro, { autoAlpha: 1 });
        applyChrome(null, 'intro');
      },
    },
    sunEdgeHold + sunFadeDur + introHold - fade,
  );

  // Mañana: micro-movimiento sobre el arco.
  followArc(Math.PI, Math.PI - 0.1, morning.last.end - morning.first.start, morning.first.start);

  // Salto real mañana → mediodía (por el semicírculo).
  followArc(Math.PI - 0.1, Math.PI / 2, momentJump, midday.first.start);

  // Mediodía: micro-movimiento en el cenit.
  followArc(
    Math.PI / 2,
    Math.PI / 2 - 0.08,
    Math.max(midday.last.end - midday.first.start - momentJump, 0.35),
    midday.first.start + momentJump,
  );

  // Salto real mediodía → noche (baja por el arco hacia el horizonte).
  followArc(Math.PI / 2 - 0.08, 0.12, momentJump, evening.first.start);

  // Noche: micro-movimiento siguiendo hacia abajo, no hacia el cenit.
  followArc(
    0.12,
    0,
    Math.max(evening.last.end - evening.first.start - momentJump, 0.35),
    evening.first.start + momentJump,
  );

  // Cierre: mismo ritmo que la entrada — fade y luego pausa simétrica.
  tl.to(
    sun,
    {
      left: SUN.eveningDrift.left,
      top: SUN.eveningDrift.top,
      autoAlpha: 0,
      duration: sunFadeDur,
    },
    bridgeAt,
  );
  tl.to({}, { duration: sunEdgeHold }, bridgeAt + sunFadeDur);

  sceneWindows.forEach((window, index) => {
    const el = scenes[window.sceneIndex];
    if (!el) return;

    tl.fromTo(
      el,
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: fade,
        onStart: () => {
          el.removeAttribute('aria-hidden');
          applyChrome(window.moment, 'scene');
        },
        onReverseComplete: () => {
          el.setAttribute('aria-hidden', 'true');
          const prev = sceneWindows[index - 1];
          if (prev) applyChrome(prev.moment, 'scene');
          else applyChrome(null, 'intro');
        },
      },
      window.start,
    );

    tl.to(
      el,
      {
        autoAlpha: 0,
        y: -12,
        duration: fade,
        onComplete: () => el.setAttribute('aria-hidden', 'true'),
        onReverseComplete: () => {
          el.removeAttribute('aria-hidden');
          applyChrome(window.moment, 'scene');
        },
      },
      window.end - fade,
    );
  });

  tl.fromTo(
    bridge,
    { autoAlpha: 0, scale: 0.92 },
    {
      autoAlpha: 1,
      scale: 1,
      duration: fade,
      onStart: () => bridge.removeAttribute('aria-hidden'),
      onComplete: () => applyChrome(null, 'bridge'),
      onReverseComplete: () => {
        bridge.setAttribute('aria-hidden', 'true');
        applyChrome(evening.last.moment, 'scene');
      },
    },
    bridgeAt,
  );
  tl.to({}, { duration: Math.max(bridgeDur - fade, 0) }, bridgeAt + fade);
}
