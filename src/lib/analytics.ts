export type AppCtaPlacement = 'hero' | 'product' | 'close';

export function trackAppCtaClick(placement: AppCtaPlacement) {
  window.posthog?.capture('app_cta_clicked', { placement });
}

export function trackLightboxOpened(screenshotIndex: number) {
  window.posthog?.capture('lightbox_opened', { screenshot_index: screenshotIndex });
}
