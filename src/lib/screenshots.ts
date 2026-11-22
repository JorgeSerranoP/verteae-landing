import { getImage } from 'astro:assets';
import { SCREENSHOT_DISPLAY, screenshots } from '@/data/screenshots';

export type OptimizedScreenshot = {
  id: string;
  alt: string;
  label: string;
  caption: string;
  src: string;
  srcset: string;
  srcDark: string;
  srcsetDark: string;
};

async function optimizeShot(image: (typeof screenshots)[number]['image']) {
  return getImage({
    src: image,
    width: SCREENSHOT_DISPLAY.width,
    height: SCREENSHOT_DISPLAY.height,
    densities: [...SCREENSHOT_DISPLAY.densities],
    format: 'webp',
  });
}

export async function getOptimizedScreenshots(): Promise<OptimizedScreenshot[]> {
  return Promise.all(
    screenshots.map(async (shot) => {
      const [light, dark] = await Promise.all([
        optimizeShot(shot.image),
        optimizeShot(shot.imageDark),
      ]);

      return {
        id: shot.id,
        alt: shot.alt,
        label: shot.label,
        caption: shot.caption,
        src: light.src,
        srcset: light.srcSet.attribute,
        srcDark: dark.src,
        srcsetDark: dark.srcSet.attribute,
      };
    }),
  );
}
