import { chapters, type ChapterId } from '@/data/chapters';
import { gsap } from '@/scripts/gsap';
import { prefersReducedMotion } from '@/scripts/motion';

export function getChapterElement(chapter: ChapterId): HTMLElement | null {
  const target = chapters.find((item) => item.id === chapter);
  if (!target) return null;

  const element = document.getElementById(target.elementId);
  return element instanceof HTMLElement ? element : null;
}

export function scrollToChapter(chapter: ChapterId): boolean {
  const target = chapters.find((item) => item.id === chapter);
  const element = getChapterElement(chapter);
  if (!target || !element) return false;

  if (!element.hasAttribute('tabindex')) element.tabIndex = -1;

  const hash = `#${target.elementId}`;

  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : 1.05,
    ease: 'power2.inOut',
    overwrite: true,
    scrollTo: { y: hash, autoKill: true },
    onComplete: () => {
      history.replaceState(null, '', hash);
      element.focus({ preventScroll: true });
    },
  });

  return true;
}
