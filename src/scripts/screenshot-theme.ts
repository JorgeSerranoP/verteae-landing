import { ensureDeferredImage } from '@/scripts/deferred-image';
import { resolveTheme, type Theme } from '@/scripts/theme';

export function syncScreenshotTheme(root: ParentNode = document, theme: Theme = resolveTheme()) {
  root.querySelectorAll<HTMLImageElement>('[data-theme-shot]').forEach((img) => {
    const active = img.dataset.themeShot === theme;
    img.toggleAttribute('hidden', !active);
    if (!active) {
      img.classList.remove('opacity-100');
      img.classList.add('opacity-0');
      return;
    }
    ensureDeferredImage(img);
    if (img.getAttribute('src') && img.complete && img.naturalWidth > 0) {
      img.classList.remove('opacity-0');
      img.classList.add('opacity-100');
    }
  });
}

export function ensureThemeShotPair(images: HTMLImageElement[]) {
  images.forEach((img) => ensureDeferredImage(img));
}

export function initScreenshotTheme() {
  syncScreenshotTheme();
  document.addEventListener('verteae:theme', ((event: CustomEvent<{ theme: Theme }>) => {
    syncScreenshotTheme(document, event.detail.theme);
  }) as EventListener);
}
