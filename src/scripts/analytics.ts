export type AppCtaPlacement = 'hero' | 'product' | 'close';

export function trackAppCtaClick(placement: AppCtaPlacement) {
  window.posthog?.capture('app_cta_clicked', { placement });
}

export function trackLightboxOpened(screenshotIndex: number) {
  window.posthog?.capture('lightbox_opened', { screenshot_index: screenshotIndex });
}

function trackChapterViewed(chapter: string) {
  window.posthog?.capture('chapter_viewed', { chapter });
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
