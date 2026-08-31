import { chapterNav } from '@/data/copy';
import { isChapterId } from '@/data/chapters';
import { trackChapterNavClicked } from '@/scripts/analytics';
import { $, $$ } from '@/scripts/dom';
import { prefersReducedMotion } from '@/scripts/motion';
import { scrollToChapter } from '@/scripts/scroll-to-chapter';

const HIDE_MS = 150;

export function initChapterNav() {
  const root = $('[data-viewport-chrome-menu]');
  const button = $<HTMLButtonElement>('[data-chapter-nav-toggle]', root ?? document);
  const panel = $('[data-chapter-nav-panel]', root ?? document);
  if (!root || !button || !panel) return;

  bindChapterNav(root, button, panel);
}

function bindChapterNav(root: HTMLElement, button: HTMLButtonElement, panel: HTMLElement) {
  let open = false;
  let hideTimer = 0;

  function setCurrent(chapterId: string) {
    for (const link of $$<HTMLAnchorElement>('[data-chapter-nav-link]', panel)) {
      const isCurrent = link.getAttribute('data-chapter-nav-link') === chapterId;
      if (isCurrent) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function setOpen(next: boolean, options?: { restoreFocus?: boolean }) {
    if (next === open) return;

    open = next;
    window.clearTimeout(hideTimer);

    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? chapterNav.close : chapterNav.open);

    if (open) {
      panel.hidden = false;
      panel.classList.remove('pointer-events-none');
      void panel.offsetHeight;
      requestAnimationFrame(() => {
        panel.classList.remove('opacity-0', '-translate-y-1');
      });
      return;
    }

    panel.classList.add('opacity-0', '-translate-y-1', 'pointer-events-none');

    const hide = () => {
      panel.hidden = true;
    };

    if (prefersReducedMotion()) hide();
    else hideTimer = window.setTimeout(hide, HIDE_MS);

    if (options?.restoreFocus) button.focus();
  }

  button.addEventListener('click', () => {
    setOpen(!open, { restoreFocus: false });
  });

  panel.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest<HTMLAnchorElement>('[data-chapter-nav-link]');
    if (!link) return;

    const chapter = link.getAttribute('data-chapter-nav-link');
    if (!isChapterId(chapter)) return;

    event.preventDefault();
    trackChapterNavClicked(chapter);
    setCurrent(chapter);
    setOpen(false);
    scrollToChapter(chapter);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !open) return;
    setOpen(false, { restoreFocus: true });
  });

  document.addEventListener('pointerdown', (event) => {
    if (!open) return;
    const target = event.target;
    if (!(target instanceof Node) || root.contains(target)) return;
    setOpen(false);
  });

  const sections = $$<HTMLElement>('[data-chapter]');
  if (!sections.length) return;

  const ratios = new Map<string, number>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const chapter = entry.target.getAttribute('data-chapter');
        if (!chapter) continue;
        if (entry.isIntersecting) ratios.set(chapter, entry.intersectionRatio);
        else ratios.delete(chapter);
      }

      let best: string | undefined;
      let bestRatio = -1;
      for (const [chapter, ratio] of ratios) {
        if (ratio <= bestRatio) continue;
        best = chapter;
        bestRatio = ratio;
      }
      if (best) setCurrent(best);
    },
    { rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
  );

  sections.forEach((section) => observer.observe(section));
}
