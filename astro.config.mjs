// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import markdownNegotiation from './integrations/markdown-negotiation.ts';

// https://astro.build/config
export default defineConfig({
  // Placeholder marketing domain — may change when production DNS is finalized.
  site: 'https://verteae.com',
  integrations: [sitemap(), markdownNegotiation()],
  vite: {
    plugins: [tailwindcss()],
  },
});
