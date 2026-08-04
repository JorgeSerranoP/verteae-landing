import { getImage } from 'astro:assets';
import { SCREENSHOT_DISPLAY, screenshots } from '../data/screenshots';

export type OptimizedScreenshot = {
  id: string;
  alt: string;
  label: string;
  caption: string;
  src: string;
  srcset: string;
};

export async function getOptimizedScreenshots(): Promise<OptimizedScreenshot[]> {
  return Promise.all(
    screenshots.map(async (shot) => {
      const optimized = await getImage({
        src: shot.image,
        width: SCREENSHOT_DISPLAY.width,
        height: SCREENSHOT_DISPLAY.height,
        densities: [...SCREENSHOT_DISPLAY.densities],
        format: 'webp',
      });

      return {
        id: shot.id,
        alt: shot.alt,
        label: shot.label,
        caption: shot.caption,
        src: optimized.src,
        srcset: optimized.srcSet.attribute,
      };
    }),
  );
}

export { SCREENSHOT_DISPLAY };
