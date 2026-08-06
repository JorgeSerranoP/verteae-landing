export function ensureDeferredImage(img: HTMLImageElement | undefined | null) {
  if (!img) return;

  const src = img.dataset.src;
  if (!src) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.remove('opacity-0');
      img.classList.add('opacity-100');
    }
    return;
  }

  const reveal = () => {
    img.classList.remove('opacity-0');
    img.classList.add('opacity-100');
  };

  if (img.dataset.revealBound !== 'true') {
    img.dataset.revealBound = 'true';
    img.addEventListener('load', reveal, { once: true });
    img.addEventListener(
      'error',
      () => {
        img.remove();
      },
      { once: true },
    );
  }

  if (img.getAttribute('src') === src) {
    if (img.complete && img.naturalWidth > 0) reveal();
    return;
  }

  const srcset = img.dataset.srcset;
  if (srcset) img.srcset = srcset;
  img.src = src;
}
