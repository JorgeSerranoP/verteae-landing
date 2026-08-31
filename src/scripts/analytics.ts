import type { ChapterId } from '@/data/chapters';

export type AppCtaPlacement = 'hero' | 'product' | 'close';

const APP_CTA_PLACEMENTS = new Set<AppCtaPlacement>(['hero', 'product', 'close']);

function isAppCtaPlacement(value: string | null): value is AppCtaPlacement {
  return value !== null && APP_CTA_PLACEMENTS.has(value as AppCtaPlacement);
}

export function trackAppCtaClick(placement: AppCtaPlacement) {
  window.posthog?.capture('app_cta_clicked', { placement });
}

export function trackLightboxOpened(screenshotIndex: number) {
  window.posthog?.capture('lightbox_opened', { screenshot_index: screenshotIndex });
}

export function trackChapterNavClicked(chapter: ChapterId) {
  window.posthog?.capture('chapter_nav_clicked', { chapter });
}

function trackChapterViewed(chapter: string) {
  window.posthog?.capture('chapter_viewed', { chapter });
}

export function initAppCtaTracking() {
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const cta = target.closest('[data-app-cta]');
    if (!cta) return;

    const placement = cta.getAttribute('data-app-cta');
    if (isAppCtaPlacement(placement)) trackAppCtaClick(placement);
  });
}

export function initChapterViewTracking() {
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
  if (!chapters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        const chapter = entry.target.getAttribute('data-chapter');
        observer.unobserve(entry.target);
        if (chapter) trackChapterViewed(chapter);
      }
    },
    { threshold: 0.5 },
  );

  chapters.forEach((chapter) => observer.observe(chapter));
}
