// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Placeholder marketing domain — may change when production DNS is finalized.
  site: 'https://verteae.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
